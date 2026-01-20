<?php

namespace Database\Seeders;

use App\Models\Surat;
use App\Models\Ayat;
use App\Models\Tafsir;
use App\Models\AudioRecitation;
use App\Services\QuranService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class QuranImportSeeder extends Seeder
{
    protected $quranService;

    public function __construct(QuranService $quranService)
    {
        $this->quranService = $quranService;
    }

    public function run(): void
    {
        // 1. Fetch All Surats
        $suratList = $this->quranService->getAllSurat();

        foreach ($suratList as $suratData) {
            $this->command->info("Processing Surat: {$suratData['namaLatin']} ({$suratData['nomor']})");

            DB::transaction(function () use ($suratData) {
                // Save Surat
                $surat = Surat::updateOrCreate(
                    ['nomor' => $suratData['nomor']],
                    [
                        'nama_arab' => $suratData['nama'],
                        'nama_latin' => $suratData['namaLatin'],
                        'jumlah_ayat' => $suratData['jumlahAyat'],
                        'tempat_turun' => strtolower($suratData['tempatTurun']),
                        'arti' => $suratData['arti'],
                        'deskripsi' => $suratData['deskripsi'] ?? '',
                    ]
                );

                // Save Audio (General per Surat)
                if (isset($suratData['audioFull'])) {
                    // AudioFull is an object/array in response
                    foreach ($suratData['audioFull'] as $key => $url) {
                        AudioRecitation::updateOrCreate(
                            ['surat_id' => $surat->id, 'qari' => $key],
                            ['url' => $url]
                        );
                    }
                }

                // 2. Fetch Details (Ayat & Detail Audio)
                $detailData = $this->quranService->getSurat($suratData['nomor']);
                
                if ($detailData && isset($detailData['ayat'])) {
                    foreach ($detailData['ayat'] as $ayatData) {
                       Ayat::updateOrCreate(
                            ['surat_id' => $surat->id, 'nomor_ayat' => $ayatData['nomorAyat']],
                            [
                                'teks_arab' => $ayatData['teksArab'],
                                'teks_latin' => $ayatData['teksLatin'],
                                'teks_terjemah' => $ayatData['teksIndonesia'],
                                // 'halaman' => ... (source might not provide page)
                                // 'juz' => ... (source might not provide juz here)
                            ]
                        );
                    }
                }

                // 3. Fetch Tafsir
                $tafsirData = $this->quranService->getTafsir($suratData['nomor']);
                if ($tafsirData && isset($tafsirData['tafsir'])) {
                     foreach ($tafsirData['tafsir'] as $tafsirItem) {
                        // Assuming tafsirItem has ayat key or index. 
                        // The EQuran API Tafsir structure usually matches ayat number.
                        if(isset($tafsirItem['ayat'])) {
                            $ayat = Ayat::where('surat_id', $surat->id)
                                        ->where('nomor_ayat', $tafsirItem['ayat'])
                                        ->first();
                            
                            if ($ayat) {
                                Tafsir::updateOrCreate(
                                    ['surat_id' => $surat->id, 'ayat_id' => $ayat->id],
                                    [
                                        'mufasir' => 'Kemenag', // Default or from API
                                        'teks_tafsir' => $tafsirItem['teks'], // Changed from 'tafsir' to 'teks'
                                        'sumber' => 'Kemenag RI'
                                    ]
                                );
                            }
                        }
                     }
                }
            });
        }
    }
}
