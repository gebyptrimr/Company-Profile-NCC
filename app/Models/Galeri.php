<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Galeri extends Model
{
    protected $table = 'galeri';

    protected $fillable = [
        'judul',
        'foto',
        'deskripsi',
        'kategori',
    ];

    public function fotos()
    {
        return $this->hasMany(GaleriFoto::class)->orderBy('urutan');
    }

    public function fotoUtama()
    {
        return $this->hasOne(GaleriFoto::class)->orderBy('urutan');
    }
}