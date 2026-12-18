<?php

namespace App\Http\Controllers;

use App\Models\Kajian;
use App\Models\KajianFile;
use App\Models\KajianGallery;
use App\Models\Bidang;
use App\Models\JenisKajian;
use App\Models\Tahun;
use App\Models\Keyword;
use App\Http\Requests\Kajian\StoreKajianRequest;
use App\Http\Requests\Kajian\UpdateKajianRequest;
use App\Services\KajianService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class KajianController extends Controller
{
    protected $kajianService;

    public function __construct(KajianService $kajianService)
    {
        $this->kajianService = $kajianService;
    }

    public function index(Request $request)
    {
        $user = $request->user();

        $query = Kajian::with(['bidang', 'jenisKajian', 'tahun', 'keywords', 'creator']);

        if ($user->hasRole('pengguna')) {
            if (empty($user->id_opd)) {
                $query->whereRaw('1 = 0');
            } else {
                $query->where('bidang_id', $user->id_opd);
            }
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('judul', 'like', "%{$search}%")
                  ->orWhere('penanggung_jawab', 'like', "%{$search}%")
                  ->orWhere('koordinator', 'like', "%{$search}%")
                  ->orWhere('lokasi', 'like', "%{$search}%");
            });
        }

        if ($request->filled('bidang_id') && !$user->hasRole('pengguna')) {
            $query->where('bidang_id', $request->bidang_id);
        }

        if ($request->filled('jenis_id')) {
            $query->where('jenis_id', $request->jenis_id);
        }

        if ($request->filled('tahun_id')) {
            $query->where('tahun_id', $request->tahun_id);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $kajians = $query->orderBy('created_at', 'desc')->paginate(10)->withQueryString();

        return Inertia::render('Backend/Kajian/Index', [
            'kajians' => $kajians,
            'filters' => $request->all(),
            'bidangs' => Bidang::orderBy('nama')->get(),
            'jenisKajians' => JenisKajian::orderBy('nama')->get(),
            'tahuns' => Tahun::orderBy('tahun', 'desc')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Backend/Kajian/Create', [
            'bidangs' => Bidang::orderBy('nama')->get(),
            'jenisKajians' => JenisKajian::orderBy('nama')->get(),
            'tahuns' => Tahun::orderBy('tahun', 'desc')->get(),
            'keywords' => Keyword::orderBy('nama')->get(),
        ]);
    }

    public function store(StoreKajianRequest $request)
    {
        $data = $this->normalizeKajianData($request->validated());
        $data['uuid'] = (string) Str::uuid();
        $data['created_by'] = auth()->id();
        $data['status'] = 'draft';

        $kajian = Kajian::create($data);

        if ($request->has('keywords')) {
            $kajian->keywords()->sync($request->keywords ?? []);
        }

        if ($request->hasFile('file_pdf')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_pdf'), 'pdf');
        }
        if ($request->hasFile('file_ringkasan_eksekutif')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_ringkasan_eksekutif'), 'ringkasan_eksekutif');
        }
        if ($request->hasFile('file_presentasi')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_presentasi'), 'presentasi');
        }
        if ($request->hasFile('file_cover')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_cover'), 'cover');
        }

        return redirect()->route('kajian.show', $kajian->uuid)->with('success', 'Kajian berhasil disimpan sebagai draft.');
    }

    public function show(Kajian $kajian)
    {
        $kajian->load(['bidang', 'jenisKajian', 'tahun', 'keywords', 'files', 'galleries', 'versions.creator', 'creator', 'reviewer']);

        $publishMissing = $this->kajianService->validateForPublish($kajian);

        return Inertia::render('Backend/Kajian/Show', [
            'kajian' => $kajian,
            'publishMissing' => $publishMissing,
        ]);
    }

    public function edit(Kajian $kajian)
    {
        $kajian->load(['keywords', 'files']);

        return Inertia::render('Backend/Kajian/Edit', [
            'kajian' => $kajian,
            'bidangs' => Bidang::orderBy('nama')->get(),
            'jenisKajians' => JenisKajian::orderBy('nama')->get(),
            'tahuns' => Tahun::orderBy('tahun', 'desc')->get(),
            'keywords' => Keyword::orderBy('nama')->get(),
        ]);
    }

    public function update(UpdateKajianRequest $request, Kajian $kajian)
    {
        $data = $this->normalizeKajianData($request->validated());
        $data['updated_by'] = auth()->id();

        $summary = $request->input('changes_summary', 'Update data kajian');
        $this->kajianService->createVersionSnapshot($kajian, ['description' => $summary]);

        $kajian->update($data);

        if ($request->has('keywords')) {
            $kajian->keywords()->sync($request->keywords ?? []);
        }

        if ($request->hasFile('file_pdf')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_pdf'), 'pdf');
        }
        if ($request->hasFile('file_ringkasan_eksekutif')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_ringkasan_eksekutif'), 'ringkasan_eksekutif');
        }
        if ($request->hasFile('file_presentasi')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_presentasi'), 'presentasi');
        }
        if ($request->hasFile('file_cover')) {
            $this->kajianService->uploadFile($kajian, $request->file('file_cover'), 'cover');
        }

        return redirect()->route('kajian.show', $kajian->uuid)->with('success', 'Kajian berhasil diperbarui.');
    }

    public function destroy(Kajian $kajian)
    {
        $kajian->delete();
        return redirect()->route('kajian.index')->with('success', 'Kajian berhasil dihapus.');
    }

    public function submitReview($uuid)
    {
        $kajian = Kajian::with(['files', 'keywords'])->where('uuid', $uuid)->firstOrFail();
        $missing = $this->kajianService->validateForPublish($kajian);

        if (!empty($missing)) {
            $detail = $missing[0] . (count($missing) > 1 ? ' (+' . (count($missing) - 1) . ' syarat lainnya)' : '');
            return redirect()->back()->with('error', 'Kajian belum dapat diajukan review. Lengkapi: ' . $detail);
        }

        $this->kajianService->submitForReview($kajian);
        return redirect()->back()->with('success', 'Kajian berhasil diajukan untuk review admin.');
    }

    public function requestRevision(Request $request, $uuid)
    {
        if (!$request->user()->hasRole(['superadmin', 'admin'])) {
            abort(403, 'Hanya Admin yang dapat mengirim catatan revisi.');
        }

        $request->validate([
            'review_note' => 'required|string|min:5|max:1000',
        ], [
            'review_note.required' => 'Catatan revisi wajib diisi.',
            'review_note.min' => 'Catatan revisi minimal 5 karakter.',
        ]);

        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $this->kajianService->requestRevision($kajian, $request->review_note);

        return redirect()->back()->with('success', 'Catatan revisi dikirim dan kajian dikembalikan ke draft.');
    }

    public function publish($uuid)
    {
        $kajian = Kajian::with(['files', 'keywords'])->where('uuid', $uuid)->firstOrFail();
        $missing = $this->kajianService->validateForPublish($kajian);

        if (!empty($missing)) {
            $detail = $missing[0] . (count($missing) > 1 ? ' (+' . (count($missing) - 1) . ' syarat lainnya)' : '');
            return redirect()->back()->with('error', 'Kajian belum dapat dipublikasikan. Lengkapi: ' . $detail);
        }

        $this->kajianService->publish($kajian);
        return redirect()->back()->with('success', 'Kajian telah berhasil dipublikasikan.');
    }

    public function archive($uuid)
    {
        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $this->kajianService->archive($kajian);
        return redirect()->back()->with('success', 'Kajian telah berhasil diarsipkan.');
    }

    public function toDraft($uuid)
    {
        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $this->kajianService->toDraft($kajian);
        return redirect()->back()->with('success', 'Kajian dikembalikan ke status draft.');
    }

    public function updateFollowUp(Request $request, $uuid)
    {
        $request->validate([
            'tindak_lanjut_status' => 'required|in:belum,proses,diadopsi',
            'tindak_lanjut_catatan' => 'nullable|string|max:1000',
        ]);

        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $this->kajianService->updateFollowUp(
            $kajian,
            $request->tindak_lanjut_status,
            $request->tindak_lanjut_catatan
        );

        return redirect()->back()->with('success', 'Status tindak lanjut rekomendasi diperbarui.');
    }

    public function uploadFile(Request $request, $uuid)
    {
        $request->validate([
            'file' => 'required|file|max:20480',
            'tipe' => 'required|in:pdf,ringkasan_eksekutif,presentasi,cover'
        ]);

        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $this->kajianService->uploadFile($kajian, $request->file('file'), $request->tipe);

        return redirect()->back()->with('success', 'File berhasil diupload.');
    }

    public function toggleFileVisibility($uuid, $fileId)
    {
        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $file = KajianFile::where('id', $fileId)->where('kajian_id', $kajian->id)->firstOrFail();
        $file->update(['is_public' => !$file->is_public]);

        $label = $file->is_public ? 'Publik (terbuka umum)' : 'Terbatas (wajib login)';
        return redirect()->back()->with('success', "Akses berkas diubah menjadi: {$label}.");
    }

    public function deleteFile($uuid, $fileId)
    {
        $file = KajianFile::where('id', $fileId)->firstOrFail();
        $this->kajianService->deleteFile($file);

        return redirect()->back()->with('success', 'File berhasil dihapus.');
    }

    public function uploadGallery(Request $request, $uuid)
    {
        $request->validate([
            'file' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
            'caption' => 'nullable|string|max:255'
        ]);

        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $this->kajianService->uploadGallery($kajian, $request->file('file'), $request->caption);

        return redirect()->back()->with('success', 'Foto galeri berhasil ditambahkan.');
    }

    public function deleteGallery($uuid, $galleryId)
    {
        $kajian = Kajian::where('uuid', $uuid)->firstOrFail();
        $gallery = KajianGallery::where('id', $galleryId)->where('kajian_id', $kajian->id)->firstOrFail();
        $this->kajianService->deleteGallery($gallery);

        return redirect()->back()->with('success', 'Foto galeri berhasil dihapus.');
    }

    protected function normalizeKajianData(array $data): array
    {
        if (isset($data['tim']) && is_array($data['tim'])) {
            $data['tim'] = array_values(array_filter(array_map('trim', $data['tim']), fn ($item) => $item !== ''));
        }

        if (!empty($data['tanggal_selesai']) && empty($data['tanggal'])) {
            $data['tanggal'] = $data['tanggal_selesai'];
        } elseif (!empty($data['tanggal']) && empty($data['tanggal_selesai'])) {
            $data['tanggal_selesai'] = $data['tanggal'];
        }

        unset($data['file_pdf'], $data['file_ringkasan_eksekutif'], $data['file_presentasi'], $data['file_cover'], $data['changes_summary'], $data['keywords']);

        return $data;
    }
}
