<?php

namespace App\Http\Controllers;

use App\Support\Catalog;
use App\Support\Seo;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/** Public pages: Laravel sends the metadata, readable content and data; React then takes over the page. */
class PageController extends Controller
{
    public function home(): Response
    {
        $parts = Catalog::parts(8)->map->toCard();
        $models = Catalog::models();

        return $this->render('home', Seo::home(), ['initialParts' => $parts, 'initialModels' => $models], [
            'parts' => $parts, 'models' => $models,
        ]);
    }

    public function parts(): Response
    {
        $parts = Catalog::parts(100)->map->toCard();

        return $this->render('parts', Seo::page('/parts'), ['initialParts' => $parts, 'initialModels' => Catalog::models()], [
            'heading' => 'Genuine Spare Parts Catalog', 'parts' => $parts,
        ]);
    }

    public function part(string $id): Response
    {
        $part = Catalog::findPart($id);
        if (! $part || ! $part->is_visible) {
            return $this->notFound('Part Not Found');
        }
        $card = $part->toCard() + ['specifications' => (object) $part->specifications];
        $related = Catalog::related($part)->map->toCard();

        return $this->render('part', Seo::part($part), ['part' => $card, 'related' => $related], [
            'heading' => $part->name, 'text' => $part->description, 'image' => $card['image'],
            'details' => [
                'Brand' => $part->brand, 'Category' => $part->category,
                'Fits' => implode(', ', $part->vehicle_models), 'Warranty' => $part->warranty,
                'Availability' => $part->stock > 0 ? 'In Stock' : 'Out of Stock',
            ] + $part->specifications,
            'parts' => $related,
        ]);
    }

    public function models(): Response
    {
        $models = Catalog::models();

        return $this->render('shop-by-model', Seo::page('/shop-by-model'), ['initialModels' => $models], [
            'heading' => 'Shop Spare Parts by Vehicle Model', 'models' => $models,
        ]);
    }

    public function model(string $slug): Response
    {
        $model = Catalog::models()->firstWhere('slug', $slug);
        if (! $model) {
            return $this->notFound('Model Not Found');
        }
        $parts = Catalog::partsForModel($model['name']);
        $cards = $parts->map->toCard();
        $faqs = Seo::modelFaqs($model);

        return $this->render('model', Seo::model($model, $parts, $faqs), ['model' => $model, 'parts' => $cards, 'faqs' => $faqs], [
            'heading' => "{$model['brand']} {$model['name']} Spare Parts", 'text' => $model['description'],
            'image' => $model['image'], 'parts' => $cards, 'faqs' => $faqs,
        ]);
    }

    public function fixed(Request $request): Response
    {
        $path = '/'.$request->path();

        return $this->render(ltrim($path, '/'), Seo::page($path));
    }

    public function portal(): Response
    {
        return $this->render('portal', Seo::hidden('Management Portal', robots: 'noindex, nofollow, nocache'));
    }

    public function notFound(string $title = 'Page Not Found (404)'): Response
    {
        return $this->render('not-found', Seo::hidden(
            $title,
            'The requested page or spare part could not be found on Janatha Motors.',
        ), status: 404);
    }

    private function render(string $page, array $meta, array $props = [], array $content = [], int $status = 200): Response
    {
        return response()->view('app', compact('page', 'meta', 'props', 'content'), $status);
    }
}
