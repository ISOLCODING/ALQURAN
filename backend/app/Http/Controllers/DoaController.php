<?php

namespace App\Http\Controllers;

use App\Models\Doa;
use Illuminate\Http\Request;

class DoaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Doa::query();

        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('latin_text', 'like', "%{$search}%")
                  ->orWhere('translation_id', 'like', "%{$search}%");
            });
        }

        return response()->json(['data' => $query->get()]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Doa $doa)
    {
        return response()->json(['data' => $doa]);
    }
}
