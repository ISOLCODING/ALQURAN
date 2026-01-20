<?php

namespace App\Http\Controllers;

use App\Models\PrayerTime;
use Illuminate\Http\Request;

class PrayerTimeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = PrayerTime::query();

        if ($request->has('city')) {
             $query->where('city', 'like', "%{$request->city}%");
        }

        if ($request->has('date')) {
            $query->whereDate('date', $request->date);
        }

        return response()->json(['data' => $query->get()]);
    }
}
