@php
  use App\Support\Seo;

  $prerendered = function (string $name) {
      $file = resource_path("prerendered/{$name}.html");

      return is_file($file) ? file_get_contents($file) : '';
  };
  $gaId = config('janatha.ga_id');
  $recaptchaKey = config('janatha.recaptcha.site_key');
  $shareImage = $meta['image'] ?? Seo::absolute('/opengraph-image.png');
@endphp
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ $meta['title'] }}</title>
  <meta name="description" content="{{ $meta['description'] }}">
  <meta name="application-name" content="{{ Seo::SITE_NAME }}">
  <meta name="author" content="{{ Seo::LEGAL_NAME }}">
  <meta name="keywords" content="{{ implode(',', $meta['keywords']) }}">
  <meta name="robots" content="{{ $meta['robots'] }}">
  @if (str_starts_with($meta['robots'], 'index'))
    <meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1">
  @endif
  @if ($meta['canonical'])
    <link rel="canonical" href="{{ $meta['canonical'] }}">
    <meta property="og:url" content="{{ $meta['canonical'] }}">
  @endif
  <meta name="format-detection" content="email=no">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_LK">
  <meta property="og:site_name" content="{{ Seo::SITE_NAME }}">
  <meta property="og:title" content="{{ $meta['title'] }}">
  <meta property="og:description" content="{{ $meta['description'] }}">
  <meta property="og:image" content="{{ $shareImage }}">
  <meta property="og:image:alt" content="{{ $meta['imageAlt'] }}">
  @unless ($meta['image'])
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
  @endunless
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{{ $meta['title'] }}">
  <meta name="twitter:description" content="{{ $meta['description'] }}">
  <meta name="twitter:image" content="{{ $shareImage }}">
  @if (config('janatha.google_site_verification'))
    <meta name="google-site-verification" content="{{ config('janatha.google_site_verification') }}">
  @endif
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="icon" href="/logo.png" type="image/png">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="apple-touch-icon" href="/logo.png">
  <script type="application/ld+json">{!! Seo::json(Seo::organization()) !!}</script>
  @foreach ($meta['schema'] as $schema)
    <script type="application/ld+json">{!! Seo::json($schema) !!}</script>
  @endforeach
  <script>window.__APP__ = {!! Seo::json(['recaptchaSiteKey' => $recaptchaKey ?: null]) !!};</script>
  @viteReactRefresh
  @vite('resources/js/app.tsx')
</head>
<body class="antialiased bg-[#FAFAFA] text-[#181D27] selection:bg-[#E51D24] selection:text-white">
  <div id="root" class="min-h-screen flex flex-col justify-between">
    {!! $prerendered('header') !!}
    <main class="flex-grow">
      {!! $prerendered($page) !!}
      @if ($content)
        @include('partials.content', $content)
      @endif
    </main>
    {!! $prerendered('footer') !!}
  </div>
  <script id="page-data" type="application/json">{!! Seo::json(['page' => $page, 'props' => (object) $props]) !!}</script>
  @if ($recaptchaKey)
    <script src="https://www.google.com/recaptcha/api.js?render={{ urlencode($recaptchaKey) }}" async defer></script>
  @endif
  @if ($gaId && preg_match('/^G-[A-Z0-9]+$/', $gaId))
    <script async src="https://www.googletagmanager.com/gtag/js?id={{ $gaId }}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '{{ $gaId }}');
    </script>
  @endif
</body>
</html>
