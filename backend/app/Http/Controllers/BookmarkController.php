<?php

namespace App\Http\Controllers;

use App\Models\Bookmark;
use Illuminate\Http\Request;

class BookmarkController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $bookmarks = $request->user()->bookmarks()->latest()->get();
        return response()->json(['data' => $bookmarks]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:ayat,doa',
            'reference_key' => 'required|string',
            'metadata' => 'nullable|array',
        ]);

        $bookmark = $request->user()->bookmarks()->create($validated);

        return response()->json(['message' => 'Bookmark created', 'data' => $bookmark], 201);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Bookmark $bookmark, Request $request)
    {
        if ($request->user()->id !== $bookmark->user_id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $bookmark->delete();

        return response()->json(['message' => 'Bookmark deleted']);
    }
}
