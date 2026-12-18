<?php

namespace App\Services;

use App\Models\Kajian;
use App\Models\DownloadLog;
use App\Models\Bidang;
use App\Models\JenisKajian;
use App\Models\Tahun;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;

class StatisticsService
{
    /**
     * Get statistics summaries aligned directly with kajians table counters
     */
    public function getSummaryStats(?int $bidangId = null, bool $publishedOnly = false): array
    {
        $cacheKey = 'summary_stats_' . ($bidangId ?? 'all') . ($publishedOnly ? '_pub' : '_all');

        return Cache::remember($cacheKey, 60, function () use ($bidangId, $publishedOnly) {
            $baseQuery = Kajian::query();
            if ($bidangId) {
                $baseQuery->where('bidang_id', $bidangId);
            }

            $totalKajian = (clone $baseQuery)->count();
            $totalPublished = (clone $baseQuery)->where('status', 'published')->count();
            $totalDraft = (clone $baseQuery)->where('status', 'draft')->count();
            $totalReview = (clone $baseQuery)->where('status', 'review')->count();
            $totalArchived = (clone $baseQuery)->where('status', 'archived')->count();

            $counterQuery = $publishedOnly
                ? (clone $baseQuery)->where('status', 'published')
                : (clone $baseQuery);

            // Aligned directly with kajians.view_count and kajians.download_count
            $totalViews = (int) (clone $counterQuery)->sum('view_count');
            $totalDownloads = (int) (clone $counterQuery)->sum('download_count');
            $opennessPercent = $totalKajian > 0
                ? (int) round(($totalPublished / $totalKajian) * 100)
                : 0;

            return [
                'total_kajian' => $totalKajian,
                'total_published' => $totalPublished,
                'total_draft' => $totalDraft,
                'total_review' => $totalReview,
                'total_archived' => $totalArchived,
                'total_views' => $totalViews,
                'total_downloads' => $totalDownloads,
                'openness_percent' => $opennessPercent,
            ];
        });
    }

    /**
     * Get distribution charts data including per_tahun breakdown
     */
    public function getChartsData(?int $bidangId = null): array
    {
        $cacheKey = 'charts_data_' . ($bidangId ?? 'all');

        return Cache::remember($cacheKey, 300, function () use ($bidangId) {
            // 1. Kajian per Tahun (published count + total views/downloads per year)
            $perTahun = Tahun::orderBy('tahun')->get()->map(function ($t) use ($bidangId) {
                $q = Kajian::where('tahun_id', $t->id)->where('status', 'published');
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
            })->toArray();

            // 2. Kajian per Bidang
            $perBidang = Bidang::withCount(['kajians' => function ($q) {
                $q->where('status', 'published');
            }])->get()->map(fn ($b) => [
                'id' => $b->id,
                'label' => $b->nama,
                'value' => $b->kajians_count,
            ])->toArray();

            // 3. Kajian per Jenis
            $perJenis = JenisKajian::withCount(['kajians' => function ($q) use ($bidangId) {
                if ($bidangId) {
                    $q->where('bidang_id', $bidangId);
                }
                $q->where('status', 'published');
            }])->get()->map(fn ($j) => [
                'id' => $j->id,
                'label' => $j->nama,
                'value' => $j->kajians_count,
            ])->toArray();

            // 4. Download trend (last 6 months from DownloadLog)
            $driver = DB::connection()->getDriverName();
            $monthExpr = $driver === 'sqlite'
                ? "strftime('%Y-%m', created_at) as month"
                : "DATE_FORMAT(created_at, '%Y-%m') as month";

            $downloadsTrend = DownloadLog::select(
                DB::raw($monthExpr),
                DB::raw('count(*) as count')
            )
                ->when($bidangId, function ($q) use ($bidangId) {
                    $q->whereHas('kajian', function ($k) use ($bidangId) {
                        $k->where('bidang_id', $bidangId);
                    });
                })
                ->where('created_at', '>=', now()->subMonths(6))
                ->groupBy('month')
                ->orderBy('month')
                ->get()
                ->map(fn ($l) => [
                    'label' => $l->month,
                    'value' => $l->count,
                ])->toArray();

            return [
                'per_tahun' => $perTahun,
                'per_bidang' => $perBidang,
                'per_jenis' => $perJenis,
                'downloads_trend' => $downloadsTrend,
            ];
        });
    }

    /**
     * Get popular publications
     */
    public function getPopularKajian(?int $bidangId = null, int $limit = 10): array
    {
        $cacheKey = 'popular_kajian_' . ($bidangId ?? 'all') . '_' . $limit;

        return Cache::remember($cacheKey, 300, function () use ($bidangId, $limit) {
            return Kajian::with(['bidang', 'jenisKajian', 'tahun'])
                ->when($bidangId, fn ($q) => $q->where('bidang_id', $bidangId))
                ->where('status', 'published')
                ->orderBy('download_count', 'desc')
                ->orderBy('view_count', 'desc')
                ->limit($limit)
                ->get()
                ->toArray();
        });
    }

    /**
     * Get recent publications
     */
    public function getRecentKajian(?int $bidangId = null, int $limit = 10, bool $publishedOnly = false): array
    {
        $cacheKey = 'recent_kajian_' . ($bidangId ?? 'all') . '_' . $limit . ($publishedOnly ? '_pub' : '_all');

        return Cache::remember($cacheKey, 300, function () use ($bidangId, $limit, $publishedOnly) {
            return Kajian::with(['bidang', 'jenisKajian', 'tahun'])
                ->when($bidangId, fn ($q) => $q->where('bidang_id', $bidangId))
                ->when($publishedOnly, fn ($q) => $q->where('status', 'published'))
                ->orderBy('created_at', 'desc')
                ->limit($limit)
                ->get()
                ->toArray();
        });
    }

    /**
     * Clear cached statistics for global or specific bidang scope
     */
    public static function clearCache(?int $bidangId = null): void
    {
        $scopes = ['all'];
        if ($bidangId) {
            $scopes[] = (string) $bidangId;
        }

        foreach ($scopes as $scope) {
            Cache::forget("summary_stats_{$scope}_all");
            Cache::forget("summary_stats_{$scope}_pub");
            Cache::forget("summary_stats_{$scope}");
            Cache::forget("charts_data_{$scope}");
            foreach ([5, 6, 8, 10] as $limit) {
                Cache::forget("popular_kajian_{$scope}_{$limit}");
                Cache::forget("recent_kajian_{$scope}_{$limit}_all");
                Cache::forget("recent_kajian_{$scope}_{$limit}_pub");
                Cache::forget("recent_kajian_{$scope}_{$limit}");
            }
        }
    }
}
