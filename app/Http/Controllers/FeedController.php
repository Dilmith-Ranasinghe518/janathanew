<?php

namespace App\Http\Controllers;

use App\Models\Part;
use App\Support\Catalog;
use App\Support\Seo;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

/** Files for search engines, AI assistants and browsers. */
class FeedController extends Controller
{
    public function sitemap(): Response
    {
        $now = Part::isoDate(now());
        $urls = [
            ['/', $now, 'weekly', '1'],
            ['/parts', $now, 'daily', '0.9'],
            ['/shop-by-model', $now, 'weekly', '0.85'],
            ['/about', $now, 'monthly', '0.7'],
            ['/contact', $now, 'monthly', '0.7'],
            ['/tracking', $now, 'monthly', '0.5'],
            ['/legal/warranty-policy', null, 'yearly', '0.3'],
            ['/legal/terms-of-service', null, 'yearly', '0.2'],
            ['/legal/privacy-policy', null, 'yearly', '0.2'],
        ];
        foreach (Catalog::models() as $model) {
            $urls[] = ["/models/{$model['slug']}", $now, 'weekly', '0.85'];
        }
        foreach (Part::query()->visible()->orderBy('id')->get(['id', 'updated_at']) as $part) {
            $urls[] = ["/parts/{$part->id}", Part::isoDate($part->updated_at) ?? $now, 'weekly', '0.6'];
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n".'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n";
        foreach ($urls as [$path, $modified, $frequency, $priority]) {
            $xml .= '<url><loc>'.e(Seo::absolute($path)).'</loc>'
                .($modified ? "<lastmod>{$modified}</lastmod>" : '')
                ."<changefreq>{$frequency}</changefreq><priority>{$priority}</priority></url>\n";
        }

        return response($xml."</urlset>\n", 200, ['Content-Type' => 'application/xml']);
    }

    public function robots(): Response
    {
        // The admin portal isn't listed here (that would advertise its address); it sends noindex instead
        $bots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'];
        $allow = ['/', '/parts', '/shop-by-model', '/models/', '/about', '/contact', '/tracking', '/llms.txt'];
        $lines = [
            'User-Agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /b/', '',
            ...array_map(fn ($bot) => "User-Agent: {$bot}", $bots),
            ...array_map(fn ($path) => "Allow: {$path}", $allow),
            'Disallow: /api/', 'Disallow: /b/', '',
            'Host: '.Seo::siteUrl(),
            'Sitemap: '.Seo::siteUrl().'/sitemap.xml',
        ];

        return $this->text($lines);
    }

    public function llms(): Response
    {
        $site = Seo::siteUrl();
        $lines = [
            '# '.Seo::LEGAL_NAME.' ('.Seo::SITE_NAME.')', '',
            '> '.Seo::DESCRIPTION, '',
            "- Website: {$site}",
            '- Tagline: '.Seo::TAGLINE.' (Founded '.Seo::FOUNDED_YEAR.')',
            '- Phone: '.Seo::PHONE.' | WhatsApp: https://wa.me/'.ltrim(Seo::WHATSAPP, '+'),
            '- Opening Hours: Monday–Friday 9:00 AM–5:00 PM, Saturday 9:00 AM–2:30 PM (Closed Sunday)',
            "- Delivery: Island-wide courier across all 25 districts in Sri Lanka via Prompt Xpress ({$site}/tracking)",
            "- Sitemap: {$site}/sitemap.xml", '',
            '## Physical Stores (Colombo 10, Sri Lanka)',
            ...array_map(fn ($branch) => "- **{$branch['name']}**: {$branch['streetAddress']}, Colombo 01000, Sri Lanka", Seo::BRANCHES), '',
            '## Core Pages',
            "- [Home]({$site}/): Genuine Perodua, Proton & Daihatsu spare parts overview",
            "- [Genuine Spare Parts Catalog]({$site}/parts): Searchable catalog of genuine components",
            "- [Shop by Vehicle Model]({$site}/shop-by-model): Filter spare parts by Perodua and Proton model",
            "- [About Us]({$site}/about): History since ".Seo::FOUNDED_YEAR.' and leadership',
            "- [Contact & Branches]({$site}/contact): Store addresses, phone, WhatsApp, and part inquiry form",
            "- [Track Your Order]({$site}/tracking): Prompt Xpress parcel tracking",
            "- [Warranty & Returns]({$site}/legal/warranty-policy): Manufacturer warranty and 7-day exchange guidelines", '',
            '## Supported Vehicle Models',
            ...Catalog::models()->map(fn ($model) => "- [{$model['brand']} {$model['name']}]({$site}/models/{$model['slug']}) ({$model['generationYears']}): {$model['description']}"), '',
            '## Genuine Spare Parts Listed Online',
            ...Catalog::parts(100)->map->toCard()->map(fn ($part) => "- [{$part['name']}]({$site}/parts/{$part['_id']}) — {$part['brand']} | {$part['category']} | Models: ".implode(', ', $part['vehicleModels']).' | '.($part['stock'] > 0 ? 'In Stock' : 'Available on Order')), '',
            '## Frequently Asked Questions',
        ];
        foreach (Seo::homeFaqs() as $faq) {
            array_push($lines, "### {$faq['question']}", $faq['answer'], '');
        }

        return $this->text($lines)->header('Cache-Control', 'public, max-age=3600, s-maxage=86400');
    }

    public function manifest(): JsonResponse
    {
        return response()->json([
            'name' => Seo::LEGAL_NAME,
            'short_name' => Seo::SITE_NAME,
            'description' => Seo::DESCRIPTION,
            'start_url' => '/',
            'display' => 'standalone',
            'background_color' => '#0B0E14',
            'theme_color' => '#E51D24',
            'icons' => [['src' => '/logo.png', 'sizes' => '384x319', 'type' => 'image/png']],
        ], 200, ['Content-Type' => 'application/manifest+json']);
    }

    private function text(array $lines): Response
    {
        return response(implode("\n", $lines), 200, ['Content-Type' => 'text/plain; charset=utf-8']);
    }
}
