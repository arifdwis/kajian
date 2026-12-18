<?php

namespace App\Http\Controllers;

use App\Services\StatisticsService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    protected $statsService;

    public function __construct(StatisticsService $statsService)
    {
        $this->statsService = $statsService;
    }

    public function index(Request $request)
    {
        $user = $request->user();

        // 1. Superadmin & Admin
        if ($user->hasRole(['superadmin', 'admin'])) {
            $summary = $this->statsService->getSummaryStats();
            $charts = $this->statsService->getChartsData();
            $popular = $this->statsService->getPopularKajian(null, 5);
            $recent = $this->statsService->getRecentKajian(null, 5);

            return Inertia::render('Backend/Dashboard', [
                'summary' => $summary,
                'charts' => $charts,
                'popularKajians' => $popular,
                'recentKajians' => $recent,
            ]);
        }

        // 2. Pengguna / Operator Bidang
        if ($user->hasRole('pengguna')) {
            $bidangId = $user->id_opd;
            if (empty($bidangId)) {
                return Inertia::render('Backend/DashboardOperator', [
                    'summary' => [
                        'total_kajian' => 0,
                        'total_published' => 0,
                        'total_draft' => 0,
                        'total_review' => 0,
                        'total_archived' => 0,
                        'total_views' => 0,
                        'total_downloads' => 0,
                        'openness_percent' => 0,
                    ],
                    'charts' => [
                        'per_tahun' => [],
                        'per_bidang' => [],
                        'per_jenis' => [],
                        'downloads_trend' => [],
                    ],
                    'popularKajians' => [],
                    'recentKajians' => [],
                    'unassignedBidang' => true,
                ]);
            }

            $summary = $this->statsService->getSummaryStats($bidangId);
            $charts = $this->statsService->getChartsData($bidangId);
            $popular = $this->statsService->getPopularKajian($bidangId, 5);
            $recent = $this->statsService->getRecentKajian($bidangId, 5);

            return Inertia::render('Backend/DashboardOperator', [
                'summary' => $summary,
                'charts' => $charts,
                'popularKajians' => $popular,
                'recentKajians' => $recent,
                'unassignedBidang' => false,
            ]);
        }

        // 3. General Authenticated Users
        $recent = $this->statsService->getRecentKajian(null, 8, true);
        $popular = $this->statsService->getPopularKajian(null, 5);

        return Inertia::render('Backend/DashboardAsn', [
            'recentKajians' => $recent,
            'popularKajians' => $popular,
        ]);
    }
}
