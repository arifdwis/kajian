<?php

namespace App\Http\Controllers;

use App\Models\Bidang;
use App\Models\DownloadLog;
use App\Models\JenisKajian;
use App\Models\Kajian;
use App\Models\Tahun;
use App\Models\ViewLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PortalStatistikController extends Controller
{
    /**
     * Public comprehensive statistics and charts page
     */
    public function index(Request $request)
    {
        $tahunId = $request->filled('tahun_id') ? (int) $request->input('tahun_id') : null;
        $bidangId = $request->filled('bidang_id') ? (int) $request->input('bidang_id') : null;

        $baseQuery = Kajian::query()
            ->where('status', 'published')
            ->when($tahunId, fn ($q) => $q->where('tahun_id', $tahunId))
            ->when($bidangId, fn ($q) => $q->where('bidang_id', $bidangId));

        $totalPublished = (clone $baseQuery)->count();
        $totalViews = (int) (clone $baseQuery)->sum('view_count');
        $totalDownloads = (int) (clone $baseQuery)->sum('download_count');
        $avgViews = $totalPublished > 0 ? round($totalViews / $totalPublished, 1) : 0;
        $avgDownloads = $totalPublished > 0 ? round($totalDownloads / $totalPublished, 1) : 0;

        $bidangs = Bidang::orderBy('nama')->get();
        $tahuns = Tahun::orderBy('tahun', 'desc')->get();
        $jenisList = JenisKajian::orderBy('nama')->get();

        // 1. Per Tahun (respects bidang filter, shows all years so trend stays visible)
        $perTahun = Tahun::orderBy('tahun')->get()->map(function ($t) use ($bidangId) {
            $q = Kajian::where('status', 'published')->where('tahun_id', $t->id);
            if ($bidangId) {
                $q->where('bidang_id', $bidangId);
            }
            return [
                'id' => $t->id,
                'label' => (string) $t->tahun,
                'value' => (clone $q)->count(),
                'views' => (int) (clone $q)->sum('view_count'),
                'downloads' => (int) (clone $q)->sum('download_count'),
            ];
        })->values()->toArray();

        // 2. Per Bidang (respects tahun filter)
        $perBidang = $bidangs->map(function ($b) use ($tahunId) {
            $q = Kajian::where('status', 'published')->where('bidang_id', $b->id);
            if ($tahunId) {
                $q->where('tahun_id', $tahunId);
            }
            return [
                'id' => $b->id,
                'label' => $b->nama,
                'value' => (clone $q)->count(),
                'views' => (int) (clone $q)->sum('view_count'),
                'downloads' => (int) (clone $q)->sum('download_count'),
            ];
        })->sortByDesc('value')->values()->toArray();

        // 3. Per Jenis (respects both filters)
        $perJenis = $jenisList->map(function ($j) use ($tahunId, $bidangId) {
            $q = Kajian::where('status', 'published')->where('jenis_id', $j->id);
            if ($tahunId) {
                $q->where('tahun_id', $tahunId);
            }
            if ($bidangId) {
                $q->where('bidang_id', $bidangId);
            }
            return [
                'id' => $j->id,
                'label' => $j->nama,
                'value' => (clone $q)->count(),
                'views' => (int) (clone $q)->sum('view_count'),
                'downloads' => (int) (clone $q)->sum('download_count'),
            ];
        })->sortByDesc('value')->values()->toArray();

        // 4. Monthly activity trend (last 6 months from logs)
        $driver = DB::connection()->getDriverName();
        $monthExpr = $driver === 'sqlite'
            ? "strftime('%Y-%m', created_at) as month"
            : "DATE_FORMAT(created_at, '%Y-%m') as month";

        $months = [];
        for ($i = 5; $i >= 0; $i--) {
            $months[] = now()->subMonths($i)->format('Y-m');
        }

        $viewLogs = ViewLog::select(DB::raw($monthExpr), DB::raw('count(*) as count'))
            ->where('created_at', '>=', now()->subMonths(6)->startOfMonth())
            ->when($tahunId || $bidangId, function ($q) use ($tahunId, $bidangId) {
                $q->whereHas('kajian', function ($k) use ($tahunId, $bidangId) {
                    $k->where('status', 'published');
                    if ($tahunId) {
                        $k->where('tahun_id', $tahunId);
                    }
                    if ($bidangId) {
                        $k->where('bidang_id', $bidangId);
                    }
                });
            })
            ->groupBy('month')
            ->pluck('count', 'month');

        $downloadLogs = DownloadLog::select(DB::raw($monthExpr), DB::raw('count(*) as count'))
            ->where('created_at', '>=', now()->subMonths(6)->startOfMonth())
            ->when($tahunId || $bidangId, function ($q) use ($tahunId, $bidangId) {
                $q->whereHas('kajian', function ($k) use ($tahunId, $bidangId) {
                    $k->where('status', 'published');
                    if ($tahunId) {
                        $k->where('tahun_id', $tahunId);
                    }
                    if ($bidangId) {
                        $k->where('bidang_id', $bidangId);
                    }
                });
            })
            ->groupBy('month')
            ->pluck('count', 'month');

        $trend = collect($months)->map(fn ($m) => [
            'label' => $m,
            'views' => (int) ($viewLogs[$m] ?? 0),
            'downloads' => (int) ($downloadLogs[$m] ?? 0),
        ])->toArray();

        // 5. Top 10 viewed & downloaded
        $topViewed = (clone $baseQuery)
            ->with(['bidang', 'jenisKajian', 'tahun'])
            ->orderByDesc('view_count')
            ->limit(10)
            ->get();

        $topDownloaded = (clone $baseQuery)
            ->with(['bidang', 'jenisKajian', 'tahun'])
            ->orderByDesc('download_count')
            ->limit(10)
            ->get();

        return Inertia::render('Frontend/Portal/Statistik', [
            'summary' => [
                'total_published' => $totalPublished,
                'total_views' => $totalViews,
                'total_downloads' => $totalDownloads,
                'avg_views' => $avgViews,
                'avg_downloads' => $avgDownloads,
                'total_bidang' => $bidangs->count(),
                'total_jenis' => $jenisList->count(),
                'total_tahun' => $tahuns->count(),
            ],
            'charts' => [
                'per_tahun' => $perTahun,
                'per_bidang' => $perBidang,
                'per_jenis' => $perJenis,
                'trend' => $trend,
            ],
            'topViewed' => $topViewed,
            'topDownloaded' => $topDownloaded,
            'bidangs' => $bidangs,
            'tahuns' => $tahuns,
            'filters' => [
                'tahun_id' => $tahunId ? (string) $tahunId : '',
                'bidang_id' => $bidangId ? (string) $bidangId : '',
            ],
        ]);
    }
}
