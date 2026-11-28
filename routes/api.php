<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BeritaController;
use App\Http\Controllers\Api\GaleriController;
use App\Http\Controllers\Api\KontakController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\Admin\BeritaAdminController;
use App\Http\Controllers\Api\Admin\StatsController;
use App\Http\Controllers\Api\Admin\GaleriAdminController;

// Public routes
Route::get('/berita', [BeritaController::class, 'index']);
Route::get('/berita/{slug}', [BeritaController::class, 'show']);
Route::get('/galeri', [GaleriController::class, 'index']);
Route::post('/kontak', [KontakController::class, 'store']);

// Auth
Route::post('/auth/login', [AuthController::class, 'login']);

// Admin routes (protected)
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::get('/stats', [StatsController::class, 'index']);
    Route::apiResource('/berita', BeritaAdminController::class);
    Route::get('/kontak', [KontakController::class, 'index']);
    Route::patch('/kontak/{id}/read', [KontakController::class, 'markRead']);
    Route::apiResource('/galeri', GaleriAdminController::class)->except(['show']);
    Route::delete('/galeri-foto/{id}', [GaleriAdminController::class, 'destroyFoto']);
});