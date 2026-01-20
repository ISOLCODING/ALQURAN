<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\QuranService;
use Illuminate\Http\Request;

class QuranController extends Controller
{
    public function index()
    {
        $data = \App\Models\Surat::orderBy('nomor')->get();
        // Fallback or Auto-Import logic could go here if count is 0

        return response()->json([
            'code' => 200,
            'message' => 'Success fetching surat list (DB)',
            'data' => $data
        ]);
    }

    public function show($nomor)
    {
        $surat = \App\Models\Surat::with(['ayats' => function($q) {
            $q->orderBy('nomor_ayat');
        }, 'audioRecitations'])->where('nomor', $nomor)->first();

        if (!$surat) {
            return response()->json([
                'code' => 404,
                'message' => 'Surat not found',
                'data' => null
            ], 404);
        }

        // Restructure to match expected frontend format if necessary
        // Or keep it as is if frontend adapts to DB structure. 
        // For now, returning the model structure.
        // Frontend likely expects `ayat` array, not `ayats`.
        $response = $surat->toArray();
        $response['ayat'] = $response['ayats']; // Alias for compatibility
        unset($response['ayats']);

        return response()->json([
            'code' => 200,
            'message' => 'Success fetching surat detail (DB)',
            'data' => $response
        ]);
    }

    public function tafsir($nomor)
    {
        $surat = \App\Models\Surat::where('nomor', $nomor)->first();
        
        if (!$surat) {
             return response()->json(['code' => 404, 'message' => 'Surat not found'], 404);
        }

        $tafsir = \App\Models\Tafsir::where('surat_id', $surat->id)
                    ->with('ayat')
                    ->get()
                    ->map(function($item) {
                        return [
                            'ayat' => $item->ayat->nomor_ayat,
                            'tafsir' => $item->teks_tafsir,
                        ];
                    });

        return response()->json([
            'code' => 200,
            'message' => 'Success fetching tafsir (DB)',
            'data' => [
                'tafsir' => $tafsir
            ]
        ]);
    }
}
