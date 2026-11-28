<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Galeri;
use App\Models\GaleriFoto;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GaleriAdminController extends Controller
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

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'judul'     => 'required|string|max:255',
            'kategori'  => 'nullable|string',
            'deskripsi' => 'nullable|string',
            'fotos'     => 'required|array|min:1',
            'fotos.*'   => 'image|max:5120',
        ]);

        $galeri = Galeri::create([
            'judul'     => $request->judul,
            'kategori'  => $request->kategori,
            'deskripsi' => $request->deskripsi,
            'foto'      => '',
        ]);

        foreach ($request->file('fotos') as $index => $file) {
            $path = $file->store('galeri', 'public');
            GaleriFoto::create([
                'galeri_id' => $galeri->id,
                'foto'      => $path,
                'urutan'    => $index,
            ]);
        }

        return response()->json([
            'data' => $galeri->load('fotos'),
        ], 201);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $galeri = Galeri::findOrFail($id);

        $request->validate([
            'judul'     => 'sometimes|string|max:255',
            'kategori'  => 'nullable|string',
            'deskripsi' => 'nullable|string',
            'fotos'     => 'nullable|array',
            'fotos.*'   => 'image|max:5120',
        ]);

        $galeri->update($request->only(['judul', 'kategori', 'deskripsi']));

        if ($request->hasFile('fotos')) {
            $urutan = $galeri->fotos()->max('urutan') + 1;
            foreach ($request->file('fotos') as $index => $file) {
                $path = $file->store('galeri', 'public');
                GaleriFoto::create([
                    'galeri_id' => $galeri->id,
                    'foto'      => $path,
                    'urutan'    => $urutan + $index,
                ]);
            }
        }

        return response()->json(['data' => $galeri->load('fotos')]);
    }

    public function destroy(string $id): JsonResponse
    {
        $galeri = Galeri::with('fotos')->findOrFail($id);
        foreach ($galeri->fotos as $foto) {
            Storage::disk('public')->delete($foto->foto);
        }
        $galeri->delete();
        return response()->json(['message' => 'Kegiatan berhasil dihapus.']);
    }

    public function destroyFoto(string $fotoId): JsonResponse
    {
        $foto = GaleriFoto::findOrFail($fotoId);
        Storage::disk('public')->delete($foto->foto);
        $foto->delete();
        return response()->json(['message' => 'Foto berhasil dihapus.']);
    }
}