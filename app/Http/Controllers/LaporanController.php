<?php

namespace App\Http\Controllers;

use App\Models\Kajian;
use App\Models\Bidang;
use App\Models\JenisKajian;
use App\Models\Tahun;
use App\Models\ViewLog;
use App\Models\DownloadLog;
use App\Services\StatisticsService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class LaporanController extends Controller
{
    protected $statsService;

    public function __construct(StatisticsService $statsService)
    {
        $this->statsService = $statsService;
    }

    public function index(Request $request)
    {
        $user = $request->user();
        $isPengguna = $user->hasRole('pengguna');
        $unassignedBidang = $isPengguna && empty($user->id_opd);
        $scopeBidangId = $isPengguna ? $user->id_opd : null;

        $query = Kajian::with(['bidang', 'jenisKajian', 'tahun'])
            ->where('status', 'published');

        if ($unassignedBidang) {
            $query->whereRaw('1 = 0');
        } elseif ($scopeBidangId) {
            $query->where('bidang_id', $scopeBidangId);
        }

        // Apply filters
        if ($request->filled('search')) {
            $query->where('judul', 'like', "%{$request->search}%");
        }

        if ($request->filled('bidang_id') && !$isPengguna) {
            $query->where('bidang_id', $request->bidang_id);
        }

        if ($request->filled('jenis_id')) {
            $query->where('jenis_id', $request->jenis_id);
        }

        if ($request->filled('tahun_id')) {
            $query->where('tahun_id', $request->tahun_id);
        }

        $data = $query->orderBy('created_at', 'desc')->get();

        if ($unassignedBidang) {
            $summary = [
                'total_kajian' => 0,
                'total_published' => 0,
                'total_draft' => 0,
                'total_review' => 0,
                'total_archived' => 0,
                'total_views' => 0,
                'total_downloads' => 0,
                'openness_percent' => 0,
            ];
        } else {
            $summary = $this->statsService->getSummaryStats($scopeBidangId, true);
        }

        return Inertia::render('Backend/Laporan/Index', [
            'data' => $data,
            'summary' => $summary,
            'filters' => $request->all(),
            'bidangs' => $isPengguna
                ? ($scopeBidangId ? Bidang::where('id', $scopeBidangId)->get() : collect())
                : Bidang::orderBy('nama')->get(),
            'jenisKajians' => JenisKajian::orderBy('nama')->get(),
            'tahuns' => Tahun::orderBy('tahun', 'desc')->get(),
            'unassignedBidang' => $unassignedBidang,
        ]);
    }

    public function statistik(Request $request)
    {
        $user = $request->user();
        $isPengguna = $user->hasRole('pengguna');
        $unassignedBidang = $isPengguna && empty($user->id_opd);
        $scopeBidangId = $isPengguna ? $user->id_opd : null;

        // Base query for counting metrics
        $query = Kajian::query();

        if ($unassignedBidang) {
            $query->whereRaw('1 = 0');
        } elseif ($scopeBidangId) {
            $query->where('bidang_id', $scopeBidangId);
        } elseif ($request->filled('bidang_id')) {
            $query->where('bidang_id', $request->bidang_id);
        }

        if ($request->filled('jenis_id')) {
            $query->where('jenis_id', $request->jenis_id);
        }
        if ($request->filled('tahun_id')) {
            $query->where('tahun_id', $request->tahun_id);
        }

        // Summary metrics aligned directly with kajians.view_count & download_count
        $totalKajian = (clone $query)->count();
        $totalPublished = (clone $query)->where('status', 'published')->count();
        $totalDraft = (clone $query)->where('status', 'draft')->count();
        $totalReview = (clone $query)->where('status', 'review')->count();
        $totalArchived = (clone $query)->where('status', 'archived')->count();

        $totalViews = (int) (clone $query)->sum('view_count');
        $totalDownloads = (int) (clone $query)->sum('download_count');

        $kajianIds = (clone $query)->pluck('id');

        $summary = [
            'total_kajian' => $totalKajian,
            'total_published' => $totalPublished,
            'total_draft' => $totalDraft,
            'total_review' => $totalReview,
            'total_archived' => $totalArchived,
            'total_views' => $totalViews,
            'total_downloads' => $totalDownloads,
        ];

        $effectiveBidangId = $scopeBidangId ?: ($request->filled('bidang_id') ? (int) $request->bidang_id : null);

        // 1. Kajian per Tahun
        $perTahun = Tahun::withCount(['kajians' => function ($q) use ($request, $unassignedBidang, $effectiveBidangId) {
            $q->where('status', 'published');
            if ($unassignedBidang) {
                $q->whereRaw('1 = 0');
            } elseif ($effectiveBidangId) {
                $q->where('bidang_id', $effectiveBidangId);
            }
            if ($request->filled('jenis_id')) {
                $q->where('jenis_id', $request->jenis_id);
            }
        }])->orderBy('tahun')->get()->map(fn ($t) => [
            'label' => (string) $t->tahun,
            'value' => $t->kajians_count,
        ])->toArray();

        // 2. Kajian per Bidang
        $bidangQuery = Bidang::query();
        if ($unassignedBidang) {
            $bidangQuery->whereRaw('1 = 0');
        } elseif ($scopeBidangId) {
            $bidangQuery->where('id', $scopeBidangId);
        } elseif ($request->filled('bidang_id')) {
            $bidangQuery->where('id', $request->bidang_id);
        }

        $perBidang = (clone $bidangQuery)->withCount(['kajians' => function ($q) use ($request) {
            $q->where('status', 'published');
            if ($request->filled('jenis_id')) {
                $q->where('jenis_id', $request->jenis_id);
            }
            if ($request->filled('tahun_id')) {
                $q->where('tahun_id', $request->tahun_id);
            }
        }])->orderBy('nama')->get()->map(fn ($b) => [
            'label' => $b->nama,
            'value' => $b->kajians_count,
        ])->toArray();

        // 3. Kajian per Jenis
        $perJenis = JenisKajian::withCount(['kajians' => function ($q) use ($request, $unassignedBidang, $effectiveBidangId) {
            $q->where('status', 'published');
            if ($unassignedBidang) {
                $q->whereRaw('1 = 0');
            } elseif ($effectiveBidangId) {
                $q->where('bidang_id', $effectiveBidangId);
            }
            if ($request->filled('tahun_id')) {
                $q->where('tahun_id', $request->tahun_id);
            }
        }])->orderBy('nama')->get()->map(fn ($j) => [
            'label' => $j->nama,
            'value' => $j->kajians_count,
        ])->toArray();

        // 4 & 5. Download & View trends (last 6 full calendar months, zero-filled)
        $driver = DB::connection()->getDriverName();
        $monthExpr = $driver === 'sqlite'
            ? "strftime('%Y-%m', created_at) as month"
            : "DATE_FORMAT(created_at, '%Y-%m') as month";

        $startMonth = now()->subMonths(5)->startOfMonth();
        $months = collect();
        for ($i = 5; $i >= 0; $i--) {
            $months->push(now()->subMonths($i)->format('Y-m'));
        }

        $downloadsMap = $kajianIds->isEmpty()
            ? collect()
            : DownloadLog::select(DB::raw($monthExpr), DB::raw('count(*) as count'))
                ->whereIn('kajian_id', $kajianIds)
                ->where('created_at', '>=', $startMonth)
                ->groupBy('month')
                ->pluck('count', 'month');

        $viewsMap = $kajianIds->isEmpty()
            ? collect()
            : ViewLog::select(DB::raw($monthExpr), DB::raw('count(*) as count'))
                ->whereIn('kajian_id', $kajianIds)
                ->where('created_at', '>=', $startMonth)
                ->groupBy('month')
                ->pluck('count', 'month');

        $downloadsTrend = $months->map(fn ($m) => [
            'label' => $m,
            'value' => (int) ($downloadsMap[$m] ?? 0),
        ])->toArray();

        $viewsTrend = $months->map(fn ($m) => [
            'label' => $m,
            'value' => (int) ($viewsMap[$m] ?? 0),
        ])->toArray();

        // 6. Top kajian by views
        $topByViews = $kajianIds->isEmpty() ? [] : Kajian::with(['bidang', 'jenisKajian'])
            ->whereIn('id', $kajianIds)
            ->where('status', 'published')
            ->orderBy('view_count', 'desc')
            ->limit(5)
            ->get()
            ->map(fn ($k) => [
                'judul' => $k->judul,
                'bidang' => $k->bidang->nama ?? '-',
                'views' => $k->view_count,
                'downloads' => $k->download_count,
                'slug' => $k->slug,
            ])->toArray();

        // 7. Top kajian by downloads
        $topByDownloads = $kajianIds->isEmpty() ? [] : Kajian::with(['bidang', 'jenisKajian'])
            ->whereIn('id', $kajianIds)
            ->where('status', 'published')
            ->orderBy('download_count', 'desc')
            ->limit(5)
            ->get()
            ->map(fn ($k) => [
                'judul' => $k->judul,
                'bidang' => $k->bidang->nama ?? '-',
                'views' => $k->view_count,
                'downloads' => $k->download_count,
                'slug' => $k->slug,
            ])->toArray();

        // 8. Status distribution
        $statusDist = [
            ['label' => 'Published', 'value' => $totalPublished],
            ['label' => 'Draft', 'value' => $totalDraft],
            ['label' => 'Review', 'value' => $totalReview],
            ['label' => 'Archived', 'value' => $totalArchived],
        ];

        // 9. Views & Downloads per bidang
        $viewsPerBidang = (clone $bidangQuery)->withCount(['kajians' => function ($q) use ($kajianIds) {
            $q->whereIn('id', $kajianIds)->where('status', 'published');
        }])
            ->withSum(['kajians' => function ($q) use ($kajianIds) {
                $q->whereIn('id', $kajianIds)->where('status', 'published');
            }], 'view_count')
            ->withSum(['kajians' => function ($q) use ($kajianIds) {
                $q->whereIn('id', $kajianIds)->where('status', 'published');
            }], 'download_count')
            ->orderBy('nama')
            ->get()
            ->map(fn ($b) => [
                'bidang' => $b->nama,
                'kajian' => $b->kajians_count,
                'views' => (int) ($b->kajians_sum_view_count ?? 0),
                'downloads' => (int) ($b->kajians_sum_download_count ?? 0),
            ])->toArray();

        $charts = [
            'per_tahun' => $perTahun,
            'per_bidang' => $perBidang,
            'per_jenis' => $perJenis,
            'downloads_trend' => $downloadsTrend,
            'views_trend' => $viewsTrend,
            'top_by_views' => $topByViews,
            'top_by_downloads' => $topByDownloads,
            'status_distribution' => $statusDist,
            'views_per_bidang' => $viewsPerBidang,
        ];

        return Inertia::render('Backend/Laporan/Statistik', [
            'summary' => $summary,
            'charts' => $charts,
            'bidangs' => $isPengguna
                ? ($scopeBidangId ? Bidang::where('id', $scopeBidangId)->get() : collect())
                : Bidang::orderBy('nama')->get(),
            'jenisKajians' => JenisKajian::orderBy('nama')->get(),
            'tahuns' => Tahun::orderBy('tahun', 'desc')->get(),
            'filters' => $request->only(['bidang_id', 'jenis_id', 'tahun_id']),
            'isPengguna' => $isPengguna,
            'unassignedBidang' => $unassignedBidang,
        ]);
    }

    public function cetakDetail($uuid)
    {
        $kajian = Kajian::with(['bidang', 'jenisKajian', 'tahun', 'keywords', 'files', 'galleries'])
            ->where('uuid', $uuid)
            ->firstOrFail();

        return Inertia::render('Backend/Laporan/CetakDetail', [
            'kajian' => $kajian
        ]);
    }

    public function cetakRekap(Request $request)
    {
        $user = $request->user();
        $isPengguna = $user->hasRole('pengguna');
        $unassignedBidang = $isPengguna && empty($user->id_opd);
        $scopeBidangId = $isPengguna ? $user->id_opd : null;

        $query = Kajian::with(['bidang', 'jenisKajian', 'tahun'])
            ->where('status', 'published');

        if ($unassignedBidang) {
            $query->whereRaw('1 = 0');
        } elseif ($scopeBidangId) {
            $query->where('bidang_id', $scopeBidangId);
        }

        if ($request->filled('search')) {
            $query->where('judul', 'like', "%{$request->search}%");
        }
        if ($request->filled('bidang_id') && !$isPengguna) {
            $query->where('bidang_id', $request->bidang_id);
        }
        if ($request->filled('jenis_id')) {
            $query->where('jenis_id', $request->jenis_id);
        }
        if ($request->filled('tahun_id')) {
            $query->where('tahun_id', $request->tahun_id);
        }

        $data = $query->orderBy('created_at', 'desc')->get();

        $summary = [
            'total_published' => $data->count(),
            'total_views' => (int) $data->sum('view_count'),
            'total_downloads' => (int) $data->sum('download_count'),
        ];

        $filterLabels = [
            'search' => $request->input('search', ''),
            'bidang' => $request->filled('bidang_id')
                ? (Bidang::find($request->bidang_id)?->nama ?? 'Semua Bidang')
                : ($scopeBidangId ? (Bidang::find($scopeBidangId)?->nama ?? 'Semua Bidang') : 'Semua Bidang'),
            'jenis' => $request->filled('jenis_id')
                ? (JenisKajian::find($request->jenis_id)?->nama ?? 'Semua Jenis')
                : 'Semua Jenis',
            'tahun' => $request->filled('tahun_id')
                ? (Tahun::find($request->tahun_id)?->tahun ?? 'Semua Tahun')
                : 'Semua Tahun',
        ];

        return Inertia::render('Backend/Laporan/CetakRekap', [
            'data' => $data,
            'summary' => $summary,
            'filterLabels' => $filterLabels,
            'printedAt' => now()->locale('id')->translatedFormat('d F Y H:i'),
            'printedBy' => $user->name,
        ]);
    }
}
