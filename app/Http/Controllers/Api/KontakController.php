<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kontak;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class KontakController extends Controller
{
    public function index(): JsonResponse
    {
        $kontak = Kontak::orderByDesc('created_at')->paginate(20);
        return response()->json($kontak);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nama'   => 'required|string|max:255',
            'email'  => 'required|email|max:255',
            'subjek' => 'nullable|string|max:255',
            'pesan'  => 'required|string',
        ]);

        $kontak = Kontak::create($validated);

        return response()->json([
            'message' => 'Pesan berhasil dikirim.',
            'data'    => $kontak,
        ], 201);
    }

    public function markRead(string $id): JsonResponse
    {
        $kontak = Kontak::findOrFail($id);
        $kontak->update(['is_read' => true]);
        return response()->json(['data' => $kontak]);
    }
}