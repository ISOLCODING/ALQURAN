<?php

namespace App\Http\Controllers;

use App\Models\UserPreference;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserPreferenceController extends Controller
{
    /**
     * Get current user preference.
     */
    public function show(Request $request)
    {
         $preference = $request->user()->preference ?? $request->user()->preference()->create();
         return response()->json(['data' => $preference]);
    }

    /**
     * Update user preference.
     */
    public function update(Request $request)
    {
        $validated = $request->validate([
            'dark_mode' => 'boolean',
            'last_read_surah' => 'nullable|integer',
            'last_read_ayah' => 'nullable|integer',
        ]);

        $preference = $request->user()->preference()->updateOrCreate(
            ['user_id' => $request->user()->id],
            $validated
        );

        return response()->json(['message' => 'Preferences updated', 'data' => $preference]);
    }
}
