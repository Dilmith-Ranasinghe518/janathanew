{{-- Catalogue content shown until React loads, and read by search engines and visitors without JavaScript --}}
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
  @isset($heading)
    <h1 class="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{{ $heading }}</h1>
  @endisset
  @if (! empty($image))
    <img src="{{ $image }}" alt="{{ $heading }}" class="max-h-96 rounded-2xl border border-gray-200 bg-white object-contain">
  @endif
  @if (! empty($text))
    <p class="text-sm text-gray-600 leading-relaxed">{{ $text }}</p>
  @endif
  @isset($details)
    <dl class="grid sm:grid-cols-2 gap-3 text-sm">
      @foreach ($details as $label => $value)
        <div class="flex justify-between p-3 rounded-lg bg-white border border-gray-200">
          <dt class="text-gray-600">{{ $label }}</dt>
          <dd class="font-bold text-gray-900">{{ $value }}</dd>
        </div>
      @endforeach
    </dl>
  @endisset
  @isset($models)
    <ul class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      @foreach ($models as $model)
        <li class="bg-white rounded-xl border border-gray-200 p-4">
          <a href="/models/{{ $model['slug'] }}" class="text-sm font-bold text-gray-900">{{ $model['brand'] }} {{ $model['name'] }} spare parts</a>
          <p class="text-xs text-gray-500 mt-1">{{ $model['generationYears'] }}</p>
        </li>
      @endforeach
    </ul>
  @endisset
  @isset($parts)
    <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      @foreach ($parts as $part)
        <li class="bg-white rounded-xl border border-gray-200 p-4">
          <a href="/parts/{{ $part['_id'] }}" class="text-sm font-bold text-gray-900">{{ $part['name'] }}</a>
          <p class="text-xs text-gray-500 mt-1">{{ $part['brand'] }} {{ implode(', ', $part['vehicleModels']) }} · {{ $part['category'] }} · {{ $part['stock'] > 0 ? 'In Stock' : 'Out of Stock' }}</p>
        </li>
      @endforeach
    </ul>
  @endisset
  @isset($faqs)
    @foreach ($faqs as $faq)
      <h2 class="text-base font-bold text-gray-900">{{ $faq['question'] }}</h2>
      <p class="text-sm text-gray-600">{{ $faq['answer'] }}</p>
    @endforeach
  @endisset
</div>
