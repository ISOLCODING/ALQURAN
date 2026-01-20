<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tafsir extends Model
{
    protected $fillable = [
        'surat_id', 'ayat_id', 'mufasir', 'teks_tafsir', 'sumber'
    ];

    public function surat()
    {
        return $this->belongsTo(Surat::class);
    }

    public function ayat()
    {
        return $this->belongsTo(Ayat::class);
    }
}
