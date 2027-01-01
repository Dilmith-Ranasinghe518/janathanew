<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\InquiryReceived;
use App\Models\Inquiry;
use App\Services\Recaptcha;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\Rule;
use Throwable;

class InquiryController extends Controller
{
    private const RULES = [
        'name' => ['required', 'string', 'max:80'],
        'phone' => ['required', 'string', 'max:20', 'regex:/^[0-9+\-()\s]{7,20}$/'],
        'vehicleMake' => ['required', 'string', 'max:40'],
        'vehicleModel' => ['required', 'string', 'max:60'],
        'year' => ['nullable', 'string', 'max:10'],
        'partRequired' => ['required', 'string', 'max:200'],
        'chassisNumber' => ['nullable', 'string', 'max:40'],
        'message' => ['nullable', 'string', 'max:1500'],
    ];

    public function index(): JsonResponse
    {
        $inquiries = Inquiry::query()->orderByDesc('created_at')->limit(100)->get();

        return response()->json(['success' => true, 'data' => $inquiries->map->toApi()]);
    }

    public function store(Request $request, Recaptcha $recaptcha): JsonResponse
    {
        // 5 inquiries per visitor every 10 minutes
        $key = 'inquiry:'.$request->ip();
        if (! RateLimiter::attempt($key, 5, fn () => true, 10 * 60)) {
            return $this->fail('Too many inquiries sent. Please wait a few minutes or contact us on WhatsApp.', 429)
                ->header('Retry-After', (string) RateLimiter::availableIn($key));
        }
        if (! $recaptcha->passes($request, 'inquiry')) {
            return $this->fail(Recaptcha::FAILED_MESSAGE, 403);
        }

        $data = $request->validate(self::RULES, [
            'required' => 'Please fill in all required inquiry fields.',
            'phone.regex' => 'Please enter a valid phone number.',
        ]);
        $columns = [];
        foreach ($data as $field => $value) {
            $columns[Inquiry::FIELDS[$field]] = $value === '' ? null : $value;
        }
        $inquiry = Inquiry::create($columns);

        if (config('janatha.inquiry_email.enabled')) {
            // Sent after the response, so a slow mail server never delays the customer
            app()->terminating(function () use ($inquiry) {
                try {
                    $to = array_filter(array_map('trim', explode(',', config('janatha.inquiry_email.to'))));
                    retry([1000, 3000], fn () => Mail::to($to)->send(new InquiryReceived($inquiry)));
                } catch (Throwable $e) {
                    report($e);
                }
            });
        }

        return response()->json([
            'success' => true,
            'message' => 'Inquiry received. Our technical team will reach out shortly.',
        ], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $inquiry = Inquiry::find($id);
        if (! $inquiry) {
            return $this->fail('Inquiry not found', 404);
        }
        $inquiry->update($request->validate(['status' => ['required', Rule::in(Inquiry::STATUSES)]]));

        return response()->json(['success' => true, 'data' => $inquiry->toApi()]);
    }

    public function destroy(string $id): JsonResponse
    {
        if (! Inquiry::whereKey($id)->delete()) {
            return $this->fail('Inquiry not found', 404);
        }

        return response()->json(['success' => true, 'message' => 'Inquiry deleted successfully']);
    }
}
