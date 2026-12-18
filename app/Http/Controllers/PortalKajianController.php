<?php

namespace App\Http\Controllers;

use App\Models\Kajian;
use App\Models\KajianFile;
use App\Models\ViewLog;
use App\Models\DownloadLog;
use App\Models\Bidang;
use App\Models\JenisKajian;
use App\Models\Tahun;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class PortalKajianController extends Controller
{
    public function index(Request $request)
    {
        $query = Kajian::with(['bidang', 'jenisKajian', 'tahun', 'keywords', 'files'])
            ->where('status', 'published');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('judul', 'like', "%{$search}%")
                  ->orWhere('ringkasan', 'like', "%{$search}%")
                  ->orWhere('temuan', 'like', "%{$search}%")
                  ->orWhere('rekomendasi', 'like', "%{$search}%")
                  ->orWhere('penanggung_jawab', 'like', "%{$search}%")
                  ->orWhere('lokasi', 'like', "%{$search}%");
            });
        }

        if ($request->filled('bidang_id')) {
            $query->where('bidang_id', $request->bidang_id);
        }

        if ($request->filled('jenis_id')) {
            $query->where('jenis_id', $request->jenis_id);
        }

        if ($request->filled('tahun_id')) {
            $query->where('tahun_id', $request->tahun_id);
        }

        $sort = $request->input('sort', 'terbaru');
        if ($sort === 'populer') {
            $query->orderBy('download_count', 'desc')->orderBy('view_count', 'desc');
        } elseif ($sort === 'a-z') {
            $query->orderBy('judul', 'asc');
        } else {
            $query->orderBy('published_at', 'desc');
        }

        $kajians = $query->paginate(9)->withQueryString();

        return Inertia::render('Frontend/Portal/KajianList', [
            'kajians' => $kajians,
            'filters' => $request->all(),
            'bidangs' => Bidang::orderBy('nama')->get(),
            'jenisKajians' => JenisKajian::orderBy('nama')->get(),
            'tahuns' => Tahun::orderBy('tahun', 'desc')->get(),
        ]);
    }

    public function show(Request $request, $slug)
    {
        $kajian = Kajian::with(['bidang', 'jenisKajian', 'tahun', 'keywords', 'files', 'galleries', 'versions'])
            ->where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $kajian->increment('view_count');
        ViewLog::create([
            'user_id' => auth()->id(),
            'kajian_id' => $kajian->id,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        $related = Kajian::with(['bidang', 'jenisKajian', 'tahun'])
            ->where('id', '!=', $kajian->id)
            ->where('status', 'published')
            ->where(function ($q) use ($kajian) {
                $q->where('bidang_id', $kajian->bidang_id)
                  ->orWhere('jenis_id', $kajian->jenis_id);
            })
            ->limit(3)
            ->get();

        return Inertia::render('Frontend/Portal/KajianDetail', [
            'kajian' => $kajian,
            'relatedKajians' => $related,
        ]);
    }

    public function download(Request $request, $slug)
    {
        $kajian = Kajian::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        if ($request->filled('file_uuid')) {
            $file = KajianFile::where('uuid', $request->file_uuid)
                ->where('kajian_id', $kajian->id)
                ->firstOrFail();
        } elseif ($request->filled('file_id')) {
            $file = KajianFile::where('id', $request->file_id)
                ->where('kajian_id', $kajian->id)
                ->firstOrFail();
        } else {
            $file = KajianFile::where('kajian_id', $kajian->id)
                ->where('tipe', 'pdf')
                ->first() ?? KajianFile::where('kajian_id', $kajian->id)->first();

            if (!$file) {
                abort(404, 'Tidak ada berkas untuk diunduh.');
            }
        }

        if ($file->is_public === false && !auth()->check()) {
            abort(403, 'Berkas ini bersifat terbatas. Silakan login terlebih dahulu untuk mengunduh.');
        }

        $disk = $this->resolveStorageDisk($file->file_path);
        if (!$disk) {
            abort(404, 'Berkas dokumen tidak ditemukan di penyimpanan server.');
        }

        $kajian->increment('download_count');
        DownloadLog::create([
            'user_id' => auth()->id(),
            'kajian_id' => $kajian->id,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return Storage::disk($disk)->download($file->file_path, $file->file_name);
    }

    public function preview(Request $request, $slug)
    {
        $kajian = Kajian::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        if ($request->filled('file_uuid')) {
            $file = KajianFile::where('uuid', $request->file_uuid)
                ->where('kajian_id', $kajian->id)
                ->firstOrFail();
        } elseif ($request->filled('file_id')) {
            $file = KajianFile::where('id', $request->file_id)
                ->where('kajian_id', $kajian->id)
                ->firstOrFail();
        } else {
            $file = KajianFile::where('kajian_id', $kajian->id)
                ->where('tipe', 'pdf')
                ->first() ?? KajianFile::where('kajian_id', $kajian->id)->first();

            if (!$file) {
                abort(404, 'Tidak ada berkas untuk dibaca.');
            }
        }

        if ($file->is_public === false && !auth()->check()) {
            return redirect()->route('login')->with('warning', 'Berkas ini bersifat terbatas. Silakan login terlebih dahulu untuk membaca.');
        }

        $disk = $this->resolveStorageDisk($file->file_path);
        if (!$disk) {
            abort(404, 'Berkas dokumen tidak ditemukan di penyimpanan server.');
        }

        $kajian->increment('view_count');
        ViewLog::create([
            'user_id' => auth()->id(),
            'kajian_id' => $kajian->id,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return Storage::disk($disk)->response($file->file_path, $file->file_name, [
            'Content-Type' => $file->mime_type ?? 'application/pdf',
            'Content-Disposition' => 'inline; filename="' . $file->file_name . '"'
        ]);
    }

    protected function resolveStorageDisk(string $filePath): ?string
    {
        if (Storage::disk('public')->exists($filePath)) {
            return 'public';
        }

        try {
            if (Storage::disk('s3')->exists($filePath)) {
                return 's3';
            }
        } catch (\Throwable $e) {
            // S3 unavailable
        }

        return null;
    }
}
