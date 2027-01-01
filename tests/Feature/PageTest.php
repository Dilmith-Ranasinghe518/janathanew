<?php

namespace Tests\Feature;

use Tests\TestCase;

class PageTest extends TestCase
{
    public function test_every_public_page_loads_with_its_own_metadata(): void
    {
        $part = $this->part();
        $this->vehicle();
        $titles = [];
        foreach (['/', '/about', '/contact', '/tracking', '/parts', '/shop-by-model', '/models/perodua-viva', "/parts/{$part->id}",
            '/legal/privacy-policy', '/legal/terms-of-service', '/legal/warranty-policy'] as $path) {
            $html = $this->get($path)->assertOk()->assertHeader('Content-Security-Policy')->assertCookieMissing('laravel_session')->getContent();
            $this->assertStringContainsString('<link rel="canonical" href="'.rtrim("https://www.janathamotors.com{$path}", '/').'">', $html);
            preg_match('#<title>(.*?)</title>#', $html, $match);
            $titles[] = $match[1];
            preg_match_all('#<script[^>]+json">(.*?)</script>#s', $html, $scripts);
            foreach ($scripts[1] as $json) {
                $this->assertJson($json);
            }
        }
        $this->assertSame($titles, array_unique($titles));
    }

    public function test_page_data_cannot_break_out_of_its_script_tag(): void
    {
        $part = $this->part(['name' => '</script><script>alert(1)</script>']);
        $this->get("/parts/{$part->id}")->assertOk()->assertDontSee('<script>alert(1)', false);
    }

    public function test_unknown_pages_return_404(): void
    {
        foreach (['/nope', '/a/b/c', '/parts/nope', '/models/nope'] as $path) {
            $this->get($path)->assertNotFound()->assertSee('noindex, follow', false);
        }
        $this->get('/nope')->assertSee('<title>Page Not Found (404) | Janatha Motors</title>', false);
        $this->getJson('/api/nope')->assertNotFound()->assertJson(['success' => false]);
    }

    public function test_portal_is_not_indexed(): void
    {
        $this->get('/jms-inter-portal')->assertOk()->assertSee('noindex, nofollow', false);
        $this->get('/robots.txt')->assertOk()->assertDontSee('jms-inter-portal');
    }

    public function test_bare_domain_redirects_to_www(): void
    {
        $this->get('https://janathamotors.com/parts?model=Viva')
            ->assertStatus(301)->assertRedirect('https://www.janathamotors.com/parts?model=Viva');
    }

    public function test_feeds_list_only_visible_items(): void
    {
        $part = $this->part();
        $hidden = $this->part(['name' => 'Secret', 'is_visible' => false]);
        $this->vehicle();
        $xml = simplexml_load_string($this->get('/sitemap.xml')->assertOk()->getContent());
        $this->assertCount(11, $xml->url);
        foreach (['/sitemap.xml', '/llms.txt'] as $feed) {
            $this->get($feed)->assertSee($part->id)->assertSee('/models/perodua-viva')->assertDontSee($hidden->id);
        }
        $this->get('/manifest.webmanifest')->assertOk()->assertJsonPath('short_name', 'Janatha Motors');
    }
}
