<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;

class PrayerTimeService
{
    protected $baseUrl = 'https://api.myquran.com/v2/sholat';

    /**
     * Get all cities.
     * Cached for 30 days.
     */
    public function getCities()
    {
        return Cache::remember('prayer_cities', 60 * 60 * 24 * 30, function () {
            $response = Http::get("{$this->baseUrl}/kota/semua");
            
            if ($response->successful()) {
                return $response->json()['data'];
            }
            
            return [];
        });
    }

    /**
     * Search city by name
     */
    public function searchCity($keyword)
    {
        $cities = $this->getCities();
        return collect($cities)->filter(function ($city) use ($keyword) {
            return str_contains(strtolower($city['lokasi']), strtolower($keyword));
        })->values();
    }

    /**
     * Get prayer schedule.
     * Cached for 1 day.
     */
    public function getSchedule($cityId, $year, $month, $date)
    {
        $cacheKey = "prayer_schedule_{$cityId}_{$year}_{$month}_{$date}";
        
        return Cache::remember($cacheKey, 60 * 60 * 24, function () use ($cityId, $year, $month, $date) {
            $response = Http::get("{$this->baseUrl}/jadwal/{$cityId}/{$year}/{$month}/{$date}");

            if ($response->successful()) {
                return $response->json()['data'];
            }

            return null;
        });
    }
}
