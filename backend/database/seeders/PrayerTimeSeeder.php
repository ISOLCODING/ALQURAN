<?php

namespace Database\Seeders;

use App\Models\PrayerTime;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class PrayerTimeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Sample data for Jakarta for a few days
        $city = 'Jakarta';
        $startDate = Carbon::now();

        for ($i = 0; $i < 7; $i++) {
            $date = $startDate->copy()->addDays($i);
            
            PrayerTime::updateOrCreate(
                [
                    'city' => $city,
                    'date' => $date->format('Y-m-d'),
                ],
                [
                    'subuh' => '04:30',
                    'dzuhur' => '12:05',
                    'ashar' => '15:25',
                    'maghrib' => '18:15',
                    'isya' => '19:25',
                    'source' => 'Kemenag Manual Seed',
                ]
            );
        }
    }
}
