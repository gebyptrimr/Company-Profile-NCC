<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BeritaAdminController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $berita = Berita::query()
            ->when($request->kategori, fn ($q, $kat) => $q->where('kategori', $kat))
            ->when($request->search, fn ($q, $s) => $q->where('judul', 'ilike', "%{$s}%"))
            ->orderByDesc('created_at')
            ->paginate(10);

        return response()->json($berita);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'judul'        => 'required|string|max:255',
            'ringkasan'    => 'nullable|string',
            'konten'       => 'required|string',
            'kategori'     => 'required|in:berita,publikasi',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        $validated['slug'] = Str::slug($validated['judul']) . '-' . Str::random(5);

        $berita = Berita::create($validated);

        return response()->json(['data' => $berita], 201);
    }

    public function show(string $id): JsonResponse
    {
        $berita = Berita::findOrFail($id);
        return response()->json(['data' => $berita]);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $berita = Berita::findOrFail($id);

        $validated = $request->validate([
            'judul'        => 'sometimes|string|max:255',
            'ringkasan'    => 'nullable|string',
            'konten'       => 'sometimes|string',
            'kategori'     => 'sometimes|in:berita,publikasi',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        if (isset($validated['judul'])) {
            $validated['slug'] = Str::slug($validated['judul']) . '-' . Str::random(5);
        }

        $berita->update($validated);

        return response()->json(['data' => $berita]);
    }

    public function destroy(string $id): JsonResponse
    {
        $berita = Berita::findOrFail($id);
        $berita->delete();
        return response()->json(['message' => 'Berita berhasil dihapus.']);
    }
}