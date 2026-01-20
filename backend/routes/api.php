<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/register', [\App\Http\Controllers\Api\AuthController::class, 'register']);
Route::post('/login', [\App\Http\Controllers\Api\AuthController::class, 'login']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware('auth:sanctum')->post('/logout', [\App\Http\Controllers\Api\AuthController::class, 'logout']);

Route::prefix('quran')->group(function () {
    Route::get('/surat', [\App\Http\Controllers\Api\QuranController::class, 'index']);
    Route::get('/surat/{nomor}', [\App\Http\Controllers\Api\QuranController::class, 'show']);
    Route::get('/tafsir/{nomor}', [\App\Http\Controllers\Api\QuranController::class, 'tafsir']);
});

Route::prefix('prayer')->group(function () {
    Route::get('/cities', [\App\Http\Controllers\Api\PrayerTimeController::class, 'getCities']);
    Route::get('/schedule/{cityId}', [\App\Http\Controllers\Api\PrayerTimeController::class, 'getSchedule']);
});

// Public Database Routes
Route::get('/doas', [\App\Http\Controllers\DoaController::class, 'index']);
Route::get('/doas/{doa}', [\App\Http\Controllers\DoaController::class, 'show']);
Route::get('/db-prayer-times', [\App\Http\Controllers\PrayerTimeController::class, 'index']);

// Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    // Bookmarks
    Route::apiResource('bookmarks', \App\Http\Controllers\BookmarkController::class);

    // User Preferences
    Route::get('/preferences', [\App\Http\Controllers\UserPreferenceController::class, 'show']);
    Route::put('/preferences', [\App\Http\Controllers\UserPreferenceController::class, 'update']);
});
