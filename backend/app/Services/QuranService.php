<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class QuranService
{
    protected $baseUrl = 'https://equran.id/api/v2';

    /**
     * Get list of all Surahs.
     * Cached for 24 hours.
     */
    public function getAllSurat()
    {
        return Cache::remember('surat_list', 60 * 60 * 24, function () {
            $response = Http::get("{$this->baseUrl}/surat");
            
            if ($response->successful()) {
                return $response->json()['data'];
            }
            
            return [];
        });
    }

    /**
     * Get specific Surah details with Ayahs.
     * Cached for 24 hours.
     */
    public function getSurat($nomor)
    {
        return Cache::remember("surat_{$nomor}", 60 * 60 * 24, function () use ($nomor) {
            $response = Http::get("{$this->baseUrl}/surat/{$nomor}");

            if ($response->successful()) {
                return $response->json()['data'];
            }

            return null;
        });
    }

    /**
     * Get Tafsir for specific Surah.
     * Cached for 24 hours.
     */
    public function getTafsir($nomor)
    {
        return Cache::remember("tafsir_{$nomor}", 60 * 60 * 24, function () use ($nomor) {
            $response = Http::get("{$this->baseUrl}/tafsir/{$nomor}");

            if ($response->successful()) {
                return $response->json()['data'];
            }

            return null;
        });
    }
}
