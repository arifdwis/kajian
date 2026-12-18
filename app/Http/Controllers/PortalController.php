<?php

namespace App\Http\Controllers;

use App\Services\StatisticsService;
use App\Models\Bidang;
use App\Models\JenisKajian;
use App\Models\Tahun;
use Inertia\Inertia;

class PortalController extends Controller
{
    protected $statsService;

    public function __construct(StatisticsService $statsService)
    {
        $this->statsService = $statsService;
    }

    /**
     * Public Beranda (Landing Page)
     */
    public function index()
    {
        $stats = $this->statsService->getSummaryStats(null, true);
        $charts = $this->statsService->getChartsData();
        $recent = $this->statsService->getRecentKajian(null, 6, true);
        $popular = $this->statsService->getPopularKajian(null, 5);

        return Inertia::render('Frontend/Portal/Home', [
            'summary' => $stats,
            'charts' => $charts,
            'recentKajians' => $recent,
            'popularKajians' => $popular,
            'bidangs' => Bidang::orderBy('nama')->get(),
            'jenisKajians' => JenisKajian::orderBy('nama')->get(),
            'tahuns' => Tahun::orderBy('tahun', 'desc')->get(),
        ]);
    }
}
