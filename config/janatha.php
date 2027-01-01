<?php

// Site-specific settings. Names match the previous Next.js .env, so those values can be reused as they are.

return [
    'site_url' => rtrim((string) env('SITE_URL', env('NEXT_PUBLIC_SITE_URL', 'https://www.janathamotors.com')), '/'),
    'google_site_verification' => env('GOOGLE_SITE_VERIFICATION'),
    'ga_id' => env('GA_MEASUREMENT_ID', env('NEXT_PUBLIC_GA_MEASUREMENT_ID')),

    'uploads_path' => public_path('uploads'),

    'admin' => [
        'username' => env('ADMIN_USERNAME'),
        'password' => env('ADMIN_PASSWORD'),
        'session_secret' => env('SESSION_SECRET'),
    ],

    'recaptcha' => [
        'site_key' => env('RECAPTCHA_SITE_KEY', env('NEXT_PUBLIC_RECAPTCHA_SITE_KEY')),
        'secret' => env('RECAPTCHA_SECRET_KEY'),
        'min_score' => (float) (env('RECAPTCHA_MIN_SCORE') ?: 0.5),
    ],

    'prompt_xpress' => [
        'user_id' => env('PROMPTXPRESS_USER_ID'),
        'password' => env('PROMPTXPRESS_PASSWORD'),
    ],

    'places' => [
        'api_key' => env('GOOGLE_PLACES_API_KEY'),
        'place_id' => env('GOOGLE_PLACE_ID'),
        'query' => env('GOOGLE_PLACE_QUERY') ?: 'Janatha Motors, Panchikawatta Road, Colombo 10, Sri Lanka',
    ],

    // Invoice links sent from the CRM on WhatsApp (https://www.janathamotors.com/b/<code>).
    // The bill is fetched from the CRM server-to-server, so customers never see the CRM's address.
    'crm_bills' => [
        'url' => rtrim((string) env('CRM_BILL_URL', ''), '/') ?: null,
        'key' => env('CRM_BILL_PROXY_KEY') ?: null,
    ],

    'inquiry_email' => [
        'enabled' => (bool) env('INQUIRY_EMAIL_ENABLED', false),
        'to' => env('INQUIRY_NOTIFY_TO') ?: 'janathamotors@gmail.com',
    ],
];
