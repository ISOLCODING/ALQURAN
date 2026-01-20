<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Surat extends Model
{
    protected $fillable = [
        'nomor', 'nama_arab', 'nama_latin', 'jumlah_ayat', 
        'tempat_turun', 'arti', 'deskripsi'
    ];

    public function ayats()
    {
        return $this->hasMany(Ayat::class);
    }

    public function tafsirs()
    {
        return $this->hasMany(Tafsir::class);
    }

    public function audioRecitations()
    {
        return $this->hasMany(AudioRecitation::class);
    }
}
