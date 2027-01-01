<?php

namespace App\Support;

use App\Models\Part;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;

/** Business details, page metadata and schema.org structured data. */
class Seo
{
    public const SITE_NAME = 'Janatha Motors';

    public const LEGAL_NAME = 'Janatha Motors (Pvt) Ltd';

    public const TAGLINE = 'Your trusted spare parts partner since 1978';

    public const FOUNDED_YEAR = 1978;

    public const HOME_TITLE = 'Janatha Motors | Genuine Perodua & Proton Spare Parts in Sri Lanka';

    public const DESCRIPTION = 'Janatha Motors (Pvt) Ltd, Panchikawatta, Colombo 10 – genuine Perodua, Proton and Daihatsu spare parts since 1978. Parts for Axia, Bezza, Viva Elite, Kelisa, Kenari, Myvi, Saga, Wira and more, with island-wide delivery across Sri Lanka.';

    public const PHONE = '+94713190234';

    public const WHATSAPP = '+94761321950';

    public const BRANCHES = [
        [
            'id' => 'panchikawatta',
            'name' => 'Janatha Motors – Panchikawatta (Main Store)',
            'streetAddress' => 'Federal Motors Bldg, 153 1/4, 1st Floor, No. 155 Panchikawatta Road',
            'hasMap' => 'https://www.google.com/maps/search/?api=1&query=Janatha+Motors+155+Panchikawatta+Road+Colombo+10',
        ],
        [
            'id' => 'mohideen-masjid',
            'name' => 'Janatha Motors – Mohideen Masjid Road',
            'streetAddress' => 'No. 225, 25 Mohideen Masjid Road',
            'hasMap' => 'https://www.google.com/maps/search/?api=1&query=225+Mohideen+Masjid+Road+Colombo+10',
        ],
    ];

    private const KEYWORDS = [
        'Janatha Motors', 'Perodua spare parts Sri Lanka', 'Proton spare parts Sri Lanka', 'Daihatsu spare parts Sri Lanka',
        'Viva Elite spare parts', 'Perodua Axia parts', 'Perodua Bezza parts', 'Kelisa spare parts', 'Kenari spare parts',
        'Proton Saga parts', 'Panchikawatta spare parts', 'genuine car parts Colombo', 'auto parts Sri Lanka',
    ];

    /** Static pages: path => [title, description, breadcrumb name or null] */
    public const PAGES = [
        '/about' => ['About Us – Since 1978', 'Founded in 1978 by the late Mr. Nelson Perera and led today by Managing Director Mr. Thushara Perera, Janatha Motors is Panchikawatta’s trusted source for genuine Perodua and Proton spare parts.', 'About Us'],
        '/contact' => ['Contact Our Colombo 10 Stores', 'Visit Janatha Motors at Panchikawatta Road or Mohideen Masjid Road, Colombo 10. Call 071 319 0234 or WhatsApp 076 132 1950. Open Mon–Fri 9 AM–5 PM, Sat 9 AM–2:30 PM.', 'Contact Our Colombo 10 Stores'],
        '/tracking' => ['Track Your Order', 'Track your Janatha Motors spare parts delivery. Enter your Prompt Xpress tracking number to see the latest status and full delivery history.', 'Track Your Order'],
        '/parts' => ['Genuine Spare Parts Catalog', 'Browse genuine Perodua and Proton spare parts – engine, braking, suspension, filters, electrical, lighting and cooling parts – in stock in Colombo with island-wide delivery.', 'Genuine Spare Parts Catalog'],
        '/shop-by-model' => ['Shop Spare Parts by Vehicle Model', 'Find genuine spare parts for your Perodua Axia, Bezza, Viva Elite, Kelisa, Kenari, Ativa, Aruz or Proton Saga, Wira and Gen 2 – matched to your exact vehicle.', 'Shop by Model'],
        '/legal/privacy-policy' => ['Privacy Policy', 'How Janatha Motors collects, uses and protects your details when you send a spare part inquiry or order.', null],
        '/legal/terms-of-service' => ['Terms of Service', 'Terms for buying genuine spare parts from Janatha Motors, including fitment verification, delivery and payments.', null],
        '/legal/warranty-policy' => ['Warranty Policy', 'Warranty coverage and return conditions for genuine spare parts purchased from Janatha Motors.', null],
    ];

    public static function siteUrl(): string
    {
        return config('janatha.site_url');
    }

    public static function absolute(string $path): string
    {
        return preg_match('#^https?://#', $path) ? $path : self::siteUrl().'/'.ltrim($path, '/');
    }

    /** @return array<int, array{question: string, answer: string}> */
    public static function homeFaqs(): array
    {
        return json_decode(file_get_contents(resource_path('data/home-faqs.json')), true);
    }

    /** Safe inside a <script> tag: every "<" and ">" is escaped. */
    public static function json(mixed $data): string
    {
        return json_encode($data, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    }

    public static function meta(string $title, string $description, string $path, array $extra = []): array
    {
        return $extra + [
            'title' => "{$title} | ".self::SITE_NAME,
            'description' => $description,
            'keywords' => self::KEYWORDS,
            'canonical' => rtrim(self::absolute($path), '/'),
            'robots' => 'index, follow',
            'image' => null,
            'imageAlt' => self::LEGAL_NAME.' – '.self::TAGLINE,
            'schema' => [],
        ];
    }

    public static function home(): array
    {
        return self::meta('', self::DESCRIPTION, '/', [
            'title' => self::HOME_TITLE,
            'schema' => [['@context' => 'https://schema.org'] + self::faqSchema(self::homeFaqs())],
        ]);
    }

    public static function page(string $path): array
    {
        [$title, $description, $crumb] = self::PAGES[$path];

        return self::meta($title, $description, $path, [
            'schema' => $crumb
                ? [['@context' => 'https://schema.org'] + self::breadcrumbs(['Home' => '/', $crumb => $path])]
                : [],
        ]);
    }

    public static function hidden(string $title, string $description = self::DESCRIPTION, string $robots = 'noindex, follow'): array
    {
        return self::meta($title, $description, '/', ['canonical' => null, 'robots' => $robots]);
    }

    public static function part(Part $part): array
    {
        $models = $part->vehicle_models;
        $for = $models ? " for {$part->brand} ".implode(', ', array_slice($models, 0, 4)) : '';
        $title = $models
            ? "{$part->name} for {$part->brand} ".implode(' / ', array_slice($models, 0, 2))
            : "{$part->name} – {$part->brand}";
        $url = self::absolute("/parts/{$part->id}");
        $image = self::absolute($part->imageUrl());

        return self::meta($title, self::summarise(
            "Genuine {$part->name}{$for}. {$part->description} Available at Janatha Motors, Panchikawatta, Colombo 10 with island-wide delivery."
        ), "/parts/{$part->id}", [
            'image' => $image,
            'imageAlt' => $part->name,
            'schema' => [['@context' => 'https://schema.org', '@graph' => [
                [
                    '@type' => 'Product',
                    'name' => $part->name,
                    'image' => [$image],
                    'description' => $part->description,
                    'category' => $part->category,
                    'brand' => ['@type' => 'Brand', 'name' => $part->brand],
                    'url' => $url,
                    'itemCondition' => 'https://schema.org/NewCondition',
                    'offers' => [
                        '@type' => 'Offer',
                        'url' => $url,
                        'availability' => 'https://schema.org/'.($part->stock > 0 ? 'InStock' : 'OutOfStock'),
                        'itemCondition' => 'https://schema.org/NewCondition',
                        'areaServed' => ['@type' => 'Country', 'name' => 'Sri Lanka'],
                        'seller' => ['@type' => 'Organization', 'name' => self::SITE_NAME],
                    ],
                    'isAccessoryOrSparePartFor' => array_map(
                        fn ($model) => ['@type' => 'Vehicle', 'name' => "{$part->brand} {$model}"],
                        $models,
                    ),
                ],
                self::breadcrumbs(['Home' => '/', 'Parts Catalog' => '/parts', $part->name => "/parts/{$part->id}"]),
            ]]],
        ]);
    }

    public static function model(array $model, Collection $parts, array $faqs): array
    {
        $name = "{$model['brand']} {$model['name']}";
        $path = "/models/{$model['slug']}";
        $title = "{$name} Spare Parts in Sri Lanka";
        $range = $parts->isNotEmpty() ? "{$parts->count()}+ verified parts" : 'Full range';

        return self::meta(
            $title,
            "Shop genuine {$name} ({$model['generationYears']}) spare parts at Janatha Motors, Panchikawatta, Colombo 10. {$range} with island-wide courier delivery.",
            $path,
            [
                'keywords' => [
                    "{$name} spare parts Sri Lanka", "{$model['name']} genuine parts Colombo",
                    "{$model['name']} parts Panchikawatta", "Janatha Motors {$model['name']}",
                ],
                'schema' => [['@context' => 'https://schema.org', '@graph' => [
                    [
                        '@type' => 'CollectionPage',
                        'name' => "{$name} Genuine Spare Parts",
                        'description' => $model['description'],
                        'url' => self::absolute($path),
                        'isPartOf' => ['@id' => self::siteUrl().'/#website'],
                        'mainEntity' => [
                            '@type' => 'ItemList',
                            'itemListElement' => $parts->take(24)->values()->map(fn (Part $part, $i) => [
                                '@type' => 'ListItem',
                                'position' => $i + 1,
                                'url' => self::absolute("/parts/{$part->id}"),
                                'name' => $part->name,
                            ])->all(),
                        ],
                    ],
                    self::breadcrumbs(['Home' => '/', 'Shop by Model' => '/shop-by-model', $name => $path]),
                    self::faqSchema($faqs),
                ]]],
            ] + ($model['image'] ? ['image' => self::absolute($model['image']), 'imageAlt' => $title] : []),
        );
    }

    public static function modelFaqs(array $model): array
    {
        $name = "{$model['brand']} {$model['name']}";

        return [
            [
                'question' => "Are {$name} spare parts at Janatha Motors 100% genuine?",
                'answer' => "Yes. Janatha Motors supplies genuine factory-imported {$name} ({$model['generationYears']}) components with manufacturer serial verification from our Colombo 10 counters.",
            ],
            [
                'question' => "How can I verify a part fits my {$name} before ordering?",
                'answer' => "Send your {$name} chassis number or year via WhatsApp (+94 76 132 1950) or call 071 319 0234. Our Panchikawatta specialists cross-check official EPC diagrams before dispatch.",
            ],
            [
                'question' => "Do you deliver {$name} spare parts outside Colombo?",
                'answer' => "Yes. We dispatch genuine {$name} parts island-wide across all 25 districts in Sri Lanka via Prompt Xpress courier with online order tracking.",
            ],
        ];
    }

    /** The company, both stores, and the website search: included on every page. */
    public static function organization(): array
    {
        $site = self::siteUrl();
        $hours = fn (array $days, string $closes) => [
            '@type' => 'OpeningHoursSpecification', 'dayOfWeek' => $days, 'opens' => '09:00', 'closes' => $closes,
        ];

        return ['@context' => 'https://schema.org', '@graph' => [
            [
                '@type' => 'Organization',
                '@id' => "{$site}/#organization",
                'name' => self::LEGAL_NAME,
                'alternateName' => self::SITE_NAME,
                'url' => $site,
                'logo' => self::absolute('/logo.png'),
                'foundingDate' => (string) self::FOUNDED_YEAR,
                'founder' => ['@type' => 'Person', 'name' => 'Nelson Perera', 'image' => self::absolute('/images/leadership/nelson-perera.jpg')],
                'employee' => ['@type' => 'Person', 'name' => 'Thushara Perera', 'jobTitle' => 'Managing Director', 'image' => self::absolute('/images/leadership/thushara-perera.jpg')],
                'telephone' => self::PHONE,
                'sameAs' => ['https://web.facebook.com/janathamotors/', 'https://ikman.lk/en/shops/janatha-motors'],
                'knowsAbout' => [
                    'Perodua Spare Parts', 'Proton Spare Parts', 'Daihatsu Spare Parts',
                    'Genuine Automotive Spare Parts Sri Lanka', 'Island-Wide Auto Parts Courier Delivery',
                ],
                'contactPoint' => [
                    ['@type' => 'ContactPoint', 'telephone' => self::PHONE, 'contactType' => 'sales', 'areaServed' => 'LK', 'availableLanguage' => ['en', 'si', 'ta']],
                    ['@type' => 'ContactPoint', 'telephone' => self::WHATSAPP, 'contactType' => 'customer support', 'areaServed' => 'LK'],
                ],
            ],
            ...array_map(fn ($branch) => [
                '@type' => 'AutoPartsStore',
                '@id' => "{$site}/#store-{$branch['id']}",
                'name' => $branch['name'],
                'parentOrganization' => ['@id' => "{$site}/#organization"],
                'url' => $site,
                'image' => self::absolute('/logo.png'),
                'telephone' => self::PHONE,
                'priceRange' => '$$',
                'hasMap' => $branch['hasMap'],
                'address' => [
                    '@type' => 'PostalAddress',
                    'streetAddress' => $branch['streetAddress'],
                    'addressLocality' => 'Colombo 10',
                    'addressRegion' => 'Western Province',
                    'postalCode' => '01000',
                    'addressCountry' => 'LK',
                ],
                'areaServed' => [
                    ['@type' => 'City', 'name' => 'Colombo'],
                    ['@type' => 'AdministrativeArea', 'name' => 'Western Province'],
                    ['@type' => 'Country', 'name' => 'Sri Lanka'],
                ],
                'openingHoursSpecification' => [
                    $hours(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], '17:00'),
                    $hours(['Saturday'], '14:30'),
                ],
            ], self::BRANCHES),
            [
                '@type' => 'WebSite',
                '@id' => "{$site}/#website",
                'url' => $site,
                'name' => self::SITE_NAME,
                'publisher' => ['@id' => "{$site}/#organization"],
                'potentialAction' => [
                    '@type' => 'SearchAction',
                    'target' => "{$site}/parts?search={search_term_string}",
                    'query-input' => 'required name=search_term_string',
                ],
            ],
        ]];
    }

    /** @param array<string, string> $items name => path */
    private static function breadcrumbs(array $items): array
    {
        $position = 0;
        $list = [];
        foreach ($items as $name => $path) {
            $list[] = ['@type' => 'ListItem', 'position' => ++$position, 'name' => (string) $name, 'item' => self::absolute($path)];
        }

        return ['@type' => 'BreadcrumbList', 'itemListElement' => $list];
    }

    private static function faqSchema(array $items): array
    {
        return ['@type' => 'FAQPage', 'mainEntity' => array_map(fn ($item) => [
            '@type' => 'Question',
            'name' => $item['question'],
            'acceptedAnswer' => ['@type' => 'Answer', 'text' => $item['answer']],
        ], $items)];
    }

    private static function summarise(string $text, int $max = 155): string
    {
        $clean = Str::squish($text);

        return mb_strlen($clean) > $max ? rtrim(mb_substr($clean, 0, $max - 1)).'…' : $clean;
    }
}
