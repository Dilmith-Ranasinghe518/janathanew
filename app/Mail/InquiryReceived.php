<?php

namespace App\Mail;

use App\Models\Inquiry;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Support\Str;

class InquiryReceived extends Mailable
{
    public function __construct(public Inquiry $inquiry) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: Str::squish("New Part Inquiry: {$this->inquiry->part_required} — {$this->vehicle()}"));
    }

    public function content(): Content
    {
        $digits = preg_replace('/\D/', '', $this->inquiry->phone);
        if (strlen($digits) === 10 && $digits[0] === '0') {
            $digits = '94'.substr($digits, 1);
        }
        $reply = "Hi {$this->inquiry->name}, thank you for contacting Janatha Motors regarding {$this->inquiry->part_required} for your {$this->vehicle()}.";

        return new Content(view: 'mail.inquiry', text: 'mail.inquiry-text', with: [
            'vehicle' => $this->vehicle(),
            'received' => $this->inquiry->created_at->timezone('Asia/Colombo')->format('j M Y, g:i A'),
            'whatsapp' => $digits ? "https://wa.me/{$digits}?text=".rawurlencode($reply) : null,
            'portal' => config('janatha.site_url').'/jms-inter-portal',
        ]);
    }

    private function vehicle(): string
    {
        $year = $this->inquiry->year ? " ({$this->inquiry->year})" : '';

        return Str::squish("{$this->inquiry->vehicle_make} {$this->inquiry->vehicle_model}{$year}");
    }
}
