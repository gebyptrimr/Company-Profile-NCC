<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use App\Models\Galeri;
use App\Models\Kontak;
use Illuminate\Http\JsonResponse;

class StatsController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'berita' => [
                'total'     => Berita::count(),
                'published' => Berita::where('is_published', true)->count(),
                'draft'     => Berita::where('is_published', false)->count(),
            ],
            'galeri' => [
                'total' => Galeri::count(),
            ],
            'kontak' => [
                'total'  => Kontak::count(),
                'unread' => Kontak::where('is_read', false)->count(),
            ],
        ]);
    }
}