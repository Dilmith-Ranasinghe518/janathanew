<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Your invoice | Janatha Motors</title>
    <style>
        body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; background: #f6f3ee; color: #1f1b16; }
        main { box-sizing: border-box; width: calc(100% - 2rem); max-width: 28rem; margin: 18vh auto 0; padding: 2rem 1.5rem; background: #fff; border: 1px solid #e7e0d5; border-radius: 1rem; }
        h1 { margin: 0 0 .75rem; font-size: 1.15rem; }
        p { margin: 0 0 1.25rem; line-height: 1.5; color: #4a4237; }
        a { display: inline-block; padding: .6rem 1rem; border-radius: .6rem; background: #1fa855; color: #fff; text-decoration: none; font-weight: 600; }
    </style>
</head>
<body>
<main>
    <h1>Janatha Motors</h1>
    <p>{{ $text }}</p>
    <a href="https://wa.me/{{ ltrim(\App\Support\Seo::WHATSAPP, '+') }}">Message us on WhatsApp</a>
</main>
</body>
</html>
