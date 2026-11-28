<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Galeri;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GaleriController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $galeri = Galeri::query()
            ->with(['fotoUtama', 'fotos'])
            ->when($request->kategori, fn ($q, $kat) => $q->where('kategori', $kat))
            ->orderByDesc('created_at')
            ->paginate(12);

        return response()->json($galeri);
    }
}