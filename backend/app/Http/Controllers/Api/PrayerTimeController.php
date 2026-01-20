<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\PrayerTimeService;
use Illuminate\Http\Request;
use Carbon\Carbon;

class PrayerTimeController extends Controller
{
    protected $prayerTimeService;

    public function __construct(PrayerTimeService $prayerTimeService)
    {
        $this->prayerTimeService = $prayerTimeService;
    }

    public function getCities(Request $request)
    {
        $keyword = $request->query('keyword');
        
        if ($keyword) {
            $data = $this->prayerTimeService->searchCity($keyword);
        } else {
            $data = $this->prayerTimeService->getCities();
        }

        return response()->json([
            'code' => 200,
            'message' => 'Success fetching cities',
            'data' => $data
        ]);
    }

    public function getSchedule(Request $request, $cityId)
    {
        $date = $request->query('date', Carbon::now()->format('Y-m-d'));
        $parsedDate = Carbon::createFromFormat('Y-m-d', $date);
        
        $data = $this->prayerTimeService->getSchedule(
            $cityId, 
            $parsedDate->year, 
            $parsedDate->month, 
            $parsedDate->day
        );

        if (!$data) {
            return response()->json([
                'code' => 404,
                'message' => 'Schedule not found',
                'data' => null
            ], 404);
        }

        return response()->json([
            'code' => 200,
            'message' => 'Success fetching schedule',
            'data' => $data
        ]);
    }
}
