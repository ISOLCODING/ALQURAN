<?php

namespace Database\Seeders;

use App\Models\Doa;
use Illuminate\Database\Seeder;

class DoaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $doas = [
            [
                'title' => 'Doa Sebelum Makan',
                'category' => 'Harian',
                'arabic_text' => 'اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ',
                'latin_text' => 'Allahumma barik lana fi ma razaqtana wa qina adzaban nar',
                'translation_id' => 'Ya Allah, berkahilah kami dalam rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka.',
                'source' => 'HR. Ibnu Sunni',
            ],
            [
                'title' => 'Doa Sesudah Makan',
                'category' => 'Harian',
                'arabic_text' => 'اَلْحَمْدُ ِللهِ الَّذِىْ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ',
                'latin_text' => 'Alhamdulillahilladzi ath-amanaa wa saqaana wa ja\'alanaa minal muslimiin',
                'translation_id' => 'Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami termasuk dari kaum muslimin.',
                'source' => 'HR. Abu Daud',
            ],
            [
                'title' => 'Doa Sebelum Tidur',
                'category' => 'Harian',
                'arabic_text' => 'بِسْمِكَ اللّهُمَّ اَحْيَا وَ بِسْمِكَ اَمُوْتُ',
                'latin_text' => 'Bismika Allahumma ahya wa bismika amut',
                'translation_id' => 'Dengan nama-Mu Ya Allah aku hidup dan dengan nama-Mu aku mati.',
                'source' => 'HR. Bukhari',
            ],
            [
                'title' => 'Doa Bangun Tidur',
                'category' => 'Harian',
                'arabic_text' => 'اَلْحَمْدُ ِللهِ الَّذِي أَحْيَانَا بَعْدَمَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
                'latin_text' => 'Alhamdulillahil ladzi ahyana ba\'da ma amatana wailaihin nusyur',
                'translation_id' => 'Segala puji bagi Allah yang menghidupkan kami kembali setelah mematikan kami dan kepada Allah kami akan kembali.',
                'source' => 'HR. Bukhari',
            ],
            [
                'title' => 'Doa Masuk Masjid',
                'category' => 'Ibadah',
                'arabic_text' => 'اَللّٰهُمَّ افْتَحْ لِيْ اَبْوَابَ رَحْمَتِكَ',
                'latin_text' => 'Allahummaf tahlii abwaaba rahmatik',
                'translation_id' => 'Ya Allah, bukalah untukku pintu-pintu rahmat-Mu.',
                'source' => 'HR. Muslim',
            ],
        ];

        foreach ($doas as $doa) {
            Doa::updateOrCreate(['title' => $doa['title']], $doa);
        }
    }
}
