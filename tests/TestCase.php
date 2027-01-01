<?php

namespace Tests;

use App\Models\Part;
use App\Models\VehicleModel;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Support\Facades\Http;

abstract class TestCase extends BaseTestCase
{
    use RefreshDatabase;

    /** A 1x1 PNG */
    protected const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

    protected function setUp(): void
    {
        parent::setUp();
        Http::preventStrayRequests();
        config([
            'janatha.site_url' => 'https://www.janathamotors.com',
            'janatha.admin' => ['username' => 'boss', 'password' => 'correct horse', 'session_secret' => str_repeat('s', 40)],
            'janatha.recaptcha.secret' => null,
            'janatha.inquiry_email.enabled' => false,
        ]);
    }

    protected function part(array $attributes = []): Part
    {
        return Part::create($attributes + [
            'name' => 'Oil Filter', 'brand' => 'Perodua', 'vehicle_models' => ['Viva'], 'category' => 'Engine',
            'image' => '/uploads/a.png', 'description' => 'A filter.',
        ]);
    }

    protected function vehicle(array $attributes = []): VehicleModel
    {
        return VehicleModel::create($attributes + [
            'brand' => 'Perodua', 'name' => 'Viva', 'slug' => 'perodua-viva', 'generation_years' => '2007 - 2014',
            'description' => 'Small car.', 'image' => '/uploads/v.png',
        ]);
    }

    /** Logs in through the real endpoint and keeps the cookie for later requests. */
    protected function loginAsAdmin(): static
    {
        $cookie = $this->postJson('/api/auth/portal-login', ['username' => 'boss', 'password' => 'correct horse'])
            ->assertOk()->getCookie('jms_portal_session', false);

        return $this->withCredentials()->withUnencryptedCookie($cookie->getName(), $cookie->getValue());
    }
}
