<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AudioRecitation extends Model
{
    protected $fillable = [
        'surat_id', 'qari', 'url', 'duration', 'format'
    ];

    public function surat()
    {
        return $this->belongsTo(Surat::class);
    }
}
