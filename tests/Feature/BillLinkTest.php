<?php

namespace Tests\Feature;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class BillLinkTest extends TestCase
{
    private const CODE = 'JVKEV2B2W8';

    protected function setUp(): void
    {
        parent::setUp();
        config(['janatha.crm_bills.url' => 'https://crm.example.test', 'janatha.crm_bills.key' => 'shared-key']);
    }

    public function test_the_bill_comes_from_the_crm_without_showing_its_address(): void
    {
        Http::fake(['crm.example.test/api/shared-bill/'.self::CODE => Http::response('%PDF-1.7 bill', 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="JM-2027-00002.pdf"',
            'Set-Cookie' => 'crm_session=secret',
            'X-Powered-By' => 'PHP',
        ])]);

        $res = $this->get('/b/'.strtolower(self::CODE))->assertOk();
        $this->assertSame('%PDF-1.7 bill', $res->getContent());
        $this->assertSame('application/pdf', $res->headers->get('Content-Type'));
        $this->assertSame('inline; filename="JM-2027-00002.pdf"', $res->headers->get('Content-Disposition'));
        $this->assertStringContainsString('noindex', $res->headers->get('X-Robots-Tag'));
        $this->assertNull($res->headers->get('Content-Security-Policy'));
        $res->assertCookieMissing('crm_session');
        $this->assertStringNotContainsString('crm.example.test', implode(' ', $res->headers->all('location') ?: []));

        Http::assertSent(fn (Request $r) => $r->url() === 'https://crm.example.test/api/shared-bill/'.self::CODE
            && $r->header('X-Bill-Proxy-Key') === ['shared-key']);
    }

    public function test_each_problem_gets_a_clear_page(): void
    {
        Http::fakeSequence()
            ->push('expired', 404, ['Content-Type' => 'text/plain'])
            ->push('voided', 410, ['Content-Type' => 'text/plain'])
            ->push('<html>login</html>', 200, ['Content-Type' => 'text/html'])
            ->pushFailedConnection();

        $this->get('/b/'.self::CODE)->assertNotFound()->assertSee('expired or is not valid');
        $this->get('/b/'.self::CODE)->assertStatus(410)->assertSee('cancelled');
        $this->get('/b/'.self::CODE)->assertNotFound()->assertDontSee('login');
        $this->get('/b/'.self::CODE)->assertStatus(502)->assertSee('try again in a few minutes');

        // A code with letters the CRM never uses isn't sent to it at all.
        Http::fake();
        $this->get('/b/OOOOOOOOOO')->assertNotFound()->assertSee('not valid');
        Http::assertNothingSent();
    }

    public function test_links_are_off_until_configured_and_not_indexed(): void
    {
        config(['janatha.crm_bills.key' => null]);
        Http::fake();
        $this->get('/b/'.self::CODE)->assertStatus(503);
        Http::assertNothingSent();
        $this->get('/robots.txt')->assertSee('Disallow: /b/');
    }

    public function test_many_tries_are_slowed_down(): void
    {
        Http::fake(['*' => Http::response('', 404)]);
        foreach (range(1, 30) as $i) {
            $this->get('/b/'.self::CODE)->assertNotFound();
        }
        $this->get('/b/'.self::CODE)->assertStatus(429)->assertHeader('Retry-After');
    }
}
