<?php

namespace Tests\Feature;

use App\Mail\InquiryReceived;
use App\Models\Inquiry;
use App\Models\Part;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ApiTest extends TestCase
{
    private const INQUIRY = [
        'name' => 'Nimal', 'phone' => '0771234567', 'vehicleMake' => 'Perodua', 'vehicleModel' => 'Viva', 'partRequired' => 'Bumper',
    ];

    public static function adminRoutes(): array
    {
        return array_map(fn ($route) => [$route], [
            'POST /api/parts', 'PUT /api/parts/x', 'DELETE /api/parts/x',
            'POST /api/models', 'PUT /api/models/x', 'DELETE /api/models/x',
            'GET /api/inquiries', 'PUT /api/inquiries/x', 'DELETE /api/inquiries/x', 'POST /api/upload',
        ]);
    }

    #[DataProvider('adminRoutes')]
    public function test_admin_routes_need_a_login(string $route): void
    {
        [$method, $url] = explode(' ', $route);
        $this->json($method, $url)->assertStatus(401)->assertJson(['success' => false]);
    }

    public function test_a_forged_or_expired_login_cookie_is_rejected(): void
    {
        $encode = fn ($value) => rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
        $sign = fn ($payload, $secret) => $payload.'.'.$encode(hash_hmac('sha256', $payload, $secret, true));
        $forged = $sign($encode(json_encode(['u' => 'boss', 'exp' => time() + 999])), 'wrong secret');
        $expired = $sign($encode(json_encode(['u' => 'boss', 'exp' => time() - 1])), str_repeat('s', 40));

        foreach ([$forged, $expired, 'a.b', ''] as $cookie) {
            $this->withCredentials()->withUnencryptedCookie('jms_portal_session', $cookie)
                ->getJson('/api/inquiries')->assertStatus(401);
        }
    }

    public function test_login_is_limited_to_five_attempts(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/auth/portal-login', ['username' => 'boss', 'password' => 'no'])->assertStatus(401);
        }
        $this->postJson('/api/auth/portal-login', ['username' => 'boss', 'password' => 'correct horse'])->assertStatus(429);
    }

    public function test_hidden_parts_are_only_shown_to_the_admin(): void
    {
        $hidden = $this->part(['name' => 'Secret', 'is_visible' => false]);
        $this->part();

        $this->getJson('/api/parts?includeHidden=true')->assertJsonCount(1, 'data')->assertJsonMissing(['name' => 'Secret']);
        $this->getJson("/api/parts/{$hidden->id}?portal=true")->assertNotFound();
        $this->get("/parts/{$hidden->id}")->assertNotFound();
        $this->loginAsAdmin()->getJson('/api/parts?includeHidden=true')->assertJsonCount(2, 'data');
    }

    public function test_parts_can_be_filtered_searched_and_sorted(): void
    {
        $this->part(['name' => 'B pad', 'brand' => 'Proton', 'vehicle_models' => ['Saga / Persona'], 'category' => 'Braking', 'price_lkr' => 5]);
        $this->part(['name' => 'A 100% filter', 'part_number' => 'X-1', 'price_lkr' => 9]);

        $names = fn (string $query) => $this->getJson("/api/parts?{$query}")->assertOk()->json('data.*.name');
        $this->assertSame(['B pad'], $names('brand=Proton'));
        $this->assertSame(['B pad'], $names('model=persona'));
        $this->assertSame(['B pad'], $names('category=Braking'));
        $this->assertSame(['A 100% filter'], $names('q=x-1'));
        $this->assertSame(['A 100% filter'], $names('q=100%25'));
        $this->assertSame([], $names('q=1_0'));
        $this->assertSame(['A 100% filter', 'B pad'], $names('sort=name_asc'));
        $this->assertSame(['B pad', 'A 100% filter'], $names('sort=price_asc'));
    }

    public function test_admin_can_create_edit_and_delete_a_part(): void
    {
        $this->loginAsAdmin();
        $form = [
            'name' => 'Lamp', 'partNumber' => '', 'brand' => 'Perodua', 'vehicleModels' => ['Viva', 'Axia'], 'category' => 'Body & Lighting',
            'stock' => 3, 'image' => '/uploads/l.png', 'description' => '', 'warranty' => '', 'isGenuine' => true, 'isFeatured' => false, 'isVisible' => true,
        ];
        $id = $this->postJson('/api/parts', $form)->assertCreated()->json('data._id');
        $this->assertMatchesRegularExpression('/^[0-9a-f]{24}$/', $id);

        $this->putJson("/api/parts/{$id}", ['stock' => 9])->assertOk()
            ->assertJsonPath('data.stock', 9)->assertJsonPath('data.vehicleModels', ['Viva', 'Axia']);
        $this->putJson("/api/parts/{$id}", ['brand' => 'Nope'])->assertStatus(400);
        $this->putJson("/api/parts/{$id}", ['image' => 'javascript:alert(1)'])->assertStatus(400);
        $this->deleteJson("/api/parts/{$id}")->assertOk();
        $this->assertSame(0, Part::count());
    }

    public function test_an_embedded_image_is_served_by_url_and_survives_an_edit(): void
    {
        $data = 'data:image/png;base64,'.self::PNG;
        $part = $this->part(['image' => $data]);

        $url = $this->getJson('/api/parts')->assertDontSee('base64')->json('data.0.image');
        $this->assertStringStartsWith("/media/parts/{$part->id}/0?v=", $url);
        $response = $this->get($url)->assertOk()->assertHeader('Content-Type', 'image/png');
        $this->assertSame(base64_decode(self::PNG), $response->getContent());

        $this->loginAsAdmin()->putJson("/api/parts/{$part->id}", ['name' => 'New name', 'image' => $url])->assertOk();
        $this->assertSame($data, $part->fresh()->image);
        $this->assertSame('New name', $part->fresh()->name);

        $part->fresh()->update(['is_visible' => false]);
        $this->app['request']->cookies->replace();
        $this->unencryptedCookies = [];
        $this->get($url)->assertNotFound();
    }

    public function test_admin_can_manage_vehicle_models(): void
    {
        $this->loginAsAdmin();
        $form = ['name' => 'Gen 2', 'brand' => 'Proton', 'slug' => '', 'generationYears' => '2004 - 2012', 'description' => '', 'image' => ''];
        $id = $this->postJson('/api/models', $form)->assertCreated()->assertJsonPath('data.slug', 'gen-2')->json('data._id');
        $this->postJson('/api/models', $form)->assertStatus(400);
        $this->putJson("/api/models/{$id}", $form + ['isVisible' => false])->assertStatus(400);
        $this->putJson("/api/models/{$id}", ['isVisible' => false] + ['slug' => 'gen-2'] + $form)->assertOk();
        $this->getJson('/api/models')->assertJsonCount(0, 'data');
        $this->getJson('/api/models?includeHidden=true')->assertJsonCount(1, 'data');
        $this->deleteJson("/api/models/{$id}")->assertOk();
    }

    public function test_models_count_only_visible_matching_parts(): void
    {
        $this->vehicle();
        $this->part(['vehicle_models' => ['Viva Elite']]);
        $this->part(['is_visible' => false]);
        $this->part(['vehicle_models' => ['Axia']]);
        $this->getJson('/api/models')->assertJsonPath('data.0.actualPartsCount', 1);
    }

    public function test_an_inquiry_is_saved_and_managed(): void
    {
        $this->postJson('/api/inquiries', self::INQUIRY + ['year' => '', 'message' => 'Hi', 'status' => 'resolved'])->assertCreated();
        $inquiry = Inquiry::sole();
        $this->assertSame(['new', null, 'Hi'], [$inquiry->status, $inquiry->year, $inquiry->message]);

        $this->loginAsAdmin();
        $this->putJson("/api/inquiries/{$inquiry->id}", ['status' => 'contacted'])->assertJsonPath('data.status', 'contacted');
        $this->putJson("/api/inquiries/{$inquiry->id}", ['status' => 'x'])->assertStatus(400);
        $this->getJson('/api/inquiries')->assertJsonPath('data.0.partRequired', 'Bumper');
        $this->deleteJson("/api/inquiries/{$inquiry->id}")->assertOk();
    }

    public function test_bad_inquiries_are_refused_and_repeats_are_limited(): void
    {
        $this->postJson('/api/inquiries', ['name' => 'x'])->assertStatus(400)
            ->assertJson(['error' => 'Please fill in all required inquiry fields.']);
        $this->postJson('/api/inquiries', ['phone' => 'call me please'] + self::INQUIRY)->assertStatus(400);
        $this->postJson('/api/inquiries', ['name' => ['a']] + self::INQUIRY)->assertStatus(400);
        $this->postJson('/api/inquiries', self::INQUIRY)->assertCreated();
        $this->postJson('/api/inquiries', self::INQUIRY)->assertCreated();
        $this->postJson('/api/inquiries', self::INQUIRY)->assertStatus(429);
        $this->assertSame(2, Inquiry::count());
    }

    public function test_an_inquiry_email_is_sent_when_enabled(): void
    {
        Mail::fake();
        config(['janatha.inquiry_email' => ['enabled' => true, 'to' => 'a@example.com, b@example.com']]);
        $this->postJson('/api/inquiries', ['name' => '<b>Nimal</b>'] + self::INQUIRY)->assertCreated();

        Mail::assertSent(InquiryReceived::class, function (InquiryReceived $mail) {
            $mail->assertSeeInHtml('&lt;b&gt;Nimal', false);
            $mail->assertSeeInHtml('wa.me/94771234567', false);
            $mail->assertHasSubject('New Part Inquiry: Bumper — Perodua Viva');

            return $mail->hasTo('a@example.com') && $mail->hasTo('b@example.com');
        });
    }

    public function test_recaptcha_is_enforced_when_configured(): void
    {
        config(['janatha.recaptcha.secret' => 'secret']);
        Http::fake(['www.google.com/*' => Http::sequence()
            ->push(['success' => true, 'action' => 'inquiry', 'score' => 0.1])
            ->push(['success' => true, 'action' => 'other', 'score' => 0.9])
            ->push(['success' => true, 'action' => 'inquiry', 'score' => 0.9])]);
        $form = self::INQUIRY + ['recaptchaToken' => str_repeat('t', 30)];

        $this->postJson('/api/inquiries', self::INQUIRY)->assertForbidden();
        $this->postJson('/api/inquiries', $form)->assertForbidden();
        $this->postJson('/api/inquiries', $form)->assertForbidden();
        $this->postJson('/api/inquiries', $form)->assertCreated();
    }

    public function test_tracking_returns_tidied_history_newest_first(): void
    {
        Http::fake([
            '*/getpackagestatusAll/SP16745374' => Http::response([
                ['status' => 'Recieved at hub', 'branchName' => ' Colombo ', 'statusDate' => '2026-11-13T18:31:37.373'],
                ['status' => 'Delivered', 'branchName' => null, 'statusDate' => '2026-11-14T09:00:00'],
            ]),
            '*/getpackagestatusAll/SP00000000' => Http::response('', 404),
            '*/getpackagestatusAll/SP50000000' => Http::response('', 500),
        ]);
        $this->postJson('/api/tracking', ['trackingNo' => 'sp 16745374'])->assertOk()->assertJsonPath('events', [
            ['status' => 'Delivered', 'branchName' => '', 'statusDate' => '2026-11-14T09:00:00+05:30'],
            ['status' => 'Received at hub', 'branchName' => 'Colombo', 'statusDate' => '2026-11-13T18:31:37.373+05:30'],
        ]);
        $this->postJson('/api/tracking', ['trackingNo' => 'SP00000000'])->assertNotFound()->assertJson(['notFound' => true]);
        $this->postJson('/api/tracking', ['trackingNo' => 'SP50000000'])->assertStatus(502);
        $this->postJson('/api/tracking', ['trackingNo' => '../x'])->assertStatus(400);
    }

    public function test_uploads_accept_only_real_images(): void
    {
        $dir = storage_path('framework/testing/uploads');
        config(['janatha.uploads_path' => $dir]);
        $this->loginAsAdmin();
        try {
            $image = UploadedFile::fake()->createWithContent('my photo.php.png', base64_decode(self::PNG));
            $url = $this->post('/api/upload', ['file' => $image])->assertOk()->json('url');
            $this->assertMatchesRegularExpression('#^/uploads/\d+-my_photo_php\.png$#', $url);
            $this->assertFileExists($dir.'/'.basename($url));

            $script = UploadedFile::fake()->createWithContent('x.png', '<?php echo 1;');
            $this->post('/api/upload', ['file' => $script])->assertStatus(400);
            $this->post('/api/upload')->assertStatus(400);
        } finally {
            File::deleteDirectory($dir);
        }
    }

    public function test_server_errors_do_not_leak_details(): void
    {
        config(['janatha.admin.session_secret' => '']);
        $this->postJson('/api/auth/portal-login', ['username' => 'boss', 'password' => 'correct horse'])
            ->assertStatus(500)->assertExactJson(['success' => false, 'error' => 'Something went wrong. Please try again.']);
    }
}
