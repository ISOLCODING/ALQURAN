<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Doa extends Model
{
    protected $fillable = [
        'title',
        'category',
        'arabic_text',
        'latin_text',
        'translation_id',
        'source',
    ];
}
