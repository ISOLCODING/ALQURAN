<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ayat extends Model
{
    protected $fillable = [
        'surat_id', 'nomor_ayat', 'teks_arab', 'teks_latin', 
        'teks_terjemah', 'halaman', 'juz'
    ];

    public function surat()
    {
        return $this->belongsTo(Surat::class);
    }

    public function tafsirs()
    {
        return $this->hasMany(Tafsir::class);
    }
}
