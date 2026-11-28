<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BeritaController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $berita = Berita::query()
            ->where('is_published', true)
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->when($request->kategori, fn ($q, $kat) => $q->where('kategori', $kat))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate(10);

        return response()->json($berita);
    }

    public function show(string $slug): JsonResponse
    {
        $berita = Berita::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->firstOrFail();

        return response()->json([
            'data' => $berita,
        ]);
    }
}