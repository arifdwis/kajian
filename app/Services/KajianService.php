<?php

namespace App\Services;

use App\Models\Kajian;
use App\Models\KajianFile;
use App\Models\KajianGallery;
use App\Models\KajianVersion;
use App\Models\Notifikasi;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class KajianService
{
    protected function resolveUploadDisk(): string
    {
        if (config('filesystems.default') === 's3') {
            return 's3';
        }

        if (config('filesystems.disks.s3.key') && config('filesystems.disks.s3.bucket')) {
            return 's3';
        }

        return 'public';
    }

    public function uploadFile(Kajian $kajian, UploadedFile $file, string $type, bool $isPublic = true): KajianFile
    {
        $existing = $kajian->files()->where('tipe', $type)->first();
        if ($existing) {
            $isPublic = $existing->is_public ?? $isPublic;
            $this->deleteFile($existing);
        }

        $folder = 'kajian/' . $kajian->uuid . '/' . $type;
        $disk = $this->resolveUploadDisk();
        $path = $file->store($folder, $disk);

        return KajianFile::create([
            'kajian_id' => $kajian->id,
            'tipe' => $type,
            'file_path' => $path,
            'file_name' => $file->getClientOriginalName(),
            'file_size' => $file->getSize(),
            'mime_type' => $file->getMimeType(),
            'is_public' => $isPublic,
            'uploaded_by' => auth()->id() ?? $kajian->created_by,
        ]);
    }

    public function deleteFile(KajianFile $file): bool
    {
        if (Storage::disk('public')->exists($file->file_path)) {
            Storage::disk('public')->delete($file->file_path);
        }

        try {
            if (Storage::disk('s3')->exists($file->file_path)) {
                Storage::disk('s3')->delete($file->file_path);
            }
        } catch (\Throwable $e) {
            // S3 not configured or unavailable
        }

        return $file->delete();
    }

    public function uploadGallery(Kajian $kajian, UploadedFile $file, ?string $caption = null): KajianGallery
    {
        $folder = 'kajian/' . $kajian->uuid . '/gallery';
        $disk = $this->resolveUploadDisk();
        $path = $file->store($folder, $disk);

        $maxOrder = $kajian->galleries()->max('sort_order') ?? 0;

        return KajianGallery::create([
            'kajian_id' => $kajian->id,
            'file_path' => $path,
            'file_name' => $file->getClientOriginalName(),
            'caption' => $caption,
            'sort_order' => $maxOrder + 1,
        ]);
    }

    public function deleteGallery(KajianGallery $gallery): bool
    {
        if (Storage::disk('public')->exists($gallery->file_path)) {
            Storage::disk('public')->delete($gallery->file_path);
        }

        try {
            if (Storage::disk('s3')->exists($gallery->file_path)) {
                Storage::disk('s3')->delete($gallery->file_path);
            }
        } catch (\Throwable $e) {
            // S3 not configured or unavailable
        }

        return $gallery->delete();
    }

    public function reorderGallery(array $items): void
    {
        foreach ($items as $index => $id) {
            KajianGallery::where('id', $id)->update(['sort_order' => $index + 1]);
        }
    }

    public function createVersionSnapshot(Kajian $kajian, array $changesSummary = []): KajianVersion
    {
        $pdf = $kajian->pdf_file;
        $snapshotPath = $pdf ? $pdf->file_path : null;

        $summary = $changesSummary ?: ['description' => 'Update data kajian'];
        if (!isset($summary['snapshot'])) {
            $summary['snapshot'] = [
                'judul' => $kajian->judul,
                'tanggal_mulai' => $kajian->tanggal_mulai?->format('Y-m-d'),
                'tanggal_selesai' => $kajian->tanggal_selesai?->format('Y-m-d'),
                'lokasi' => $kajian->lokasi,
                'penanggung_jawab' => $kajian->penanggung_jawab,
                'koordinator' => $kajian->koordinator,
                'tim' => $kajian->tim,
                'mitra' => $kajian->mitra,
            ];
        }

        $newVersion = KajianVersion::create([
            'kajian_id' => $kajian->id,
            'version_number' => $kajian->version,
            'changes_summary' => $summary,
            'file_path' => $snapshotPath,
            'created_by' => auth()->id() ?? $kajian->created_by,
        ]);

        $kajian->increment('version');

        return $newVersion;
    }

    /**
     * Validate all 6 required stages and file attachments before review/publishing.
     *
     * @return array<int, string>
     */
    public function validateForPublish(Kajian $kajian): array
    {
        $kajian->loadMissing(['files', 'keywords']);
        $missing = [];

        if (empty(trim((string) $kajian->judul))) {
            $missing[] = 'Tahap 1 (Informasi Dasar): Judul kajian belum diisi.';
        }
        if (empty($kajian->tahun_id)) {
            $missing[] = 'Tahap 1 (Informasi Dasar): Tahun kajian belum dipilih.';
        }
        if (empty($kajian->bidang_id)) {
            $missing[] = 'Tahap 1 (Informasi Dasar): Bidang kajian belum dipilih.';
        }
        if (empty($kajian->jenis_id)) {
            $missing[] = 'Tahap 1 (Informasi Dasar): Jenis kajian belum dipilih.';
        }

        if (empty(trim((string) $kajian->ringkasan))) {
            $missing[] = 'Tahap 2 (Deskripsi): Ringkasan eksekutif (abstrak) belum diisi.';
        }
        if (empty(trim((string) $kajian->tujuan))) {
            $missing[] = 'Tahap 2 (Deskripsi): Tujuan kajian belum diisi.';
        }

        if (empty(trim((string) $kajian->lokasi))) {
            $missing[] = 'Tahap 3 (Pelaksanaan): Lokasi kajian belum diisi.';
        }
        if (empty($kajian->tanggal_mulai)) {
            $missing[] = 'Tahap 3 (Pelaksanaan): Tanggal mulai belum diisi.';
        }
        if (empty($kajian->tanggal_selesai) && empty($kajian->tanggal)) {
            $missing[] = 'Tahap 3 (Pelaksanaan): Tanggal selesai belum diisi.';
        }
        if (empty(trim((string) $kajian->penanggung_jawab))) {
            $missing[] = 'Tahap 3 (Pelaksanaan): Penanggung jawab (PJ) belum diisi.';
        }

        if (empty(trim((string) $kajian->temuan))) {
            $missing[] = 'Tahap 4 (Hasil & Rekomendasi): Hasil utama/temuan belum diisi.';
        }
        if (empty(trim((string) $kajian->rekomendasi))) {
            $missing[] = 'Tahap 4 (Hasil & Rekomendasi): Rekomendasi kebijakan belum diisi.';
        }

        if ($kajian->keywords->isEmpty()) {
            $missing[] = 'Tahap 5 (Kata Kunci): Minimal pilih 1 kata kunci relevan.';
        }

        $hasPdf = $kajian->files->contains(fn ($f) => $f->tipe === 'pdf');
        if (!$hasPdf) {
            $missing[] = 'Tahap 6 (Upload Berkas): Berkas Laporan Lengkap (PDF) wajib diunggah sebelum publikasi.';
        }

        return $missing;
    }

    public function submitForReview(Kajian $kajian): bool
    {
        $missing = $this->validateForPublish($kajian);
        if (!empty($missing)) {
            throw new \InvalidArgumentException(implode(' ', $missing));
        }

        $updated = $kajian->update([
            'status' => 'review',
            'review_note' => null,
        ]);

        if ($updated) {
            $this->notifyAdmins(
                'Pengajuan Review Kajian',
                "Kajian \"{$kajian->judul}\" diajukan untuk verifikasi dan publikasi.",
                'kajian_review',
                $kajian->id
            );
        }

        return $updated;
    }

    public function requestRevision(Kajian $kajian, string $note): bool
    {
        $updated = $kajian->update([
            'status' => 'draft',
            'review_note' => $note,
            'reviewed_by' => auth()->id(),
            'reviewed_at' => now(),
        ]);

        if ($updated && $kajian->created_by) {
            $this->notifyUser(
                $kajian->created_by,
                'Catatan Revisi Kajian',
                "Kajian \"{$kajian->judul}\" dikembalikan ke draft. Catatan: {$note}",
                'kajian_revision',
                $kajian->id
            );
        }

        return $updated;
    }

    public function publish(Kajian $kajian): bool
    {
        $missing = $this->validateForPublish($kajian);
        if (!empty($missing)) {
            throw new \InvalidArgumentException(implode(' ', $missing));
        }

        $updated = $kajian->update([
            'status' => 'published',
            'published_at' => now(),
            'review_note' => null,
            'reviewed_by' => auth()->id(),
            'reviewed_at' => now(),
        ]);

        if ($updated && $kajian->created_by && $kajian->created_by !== auth()->id()) {
            $this->notifyUser(
                $kajian->created_by,
                'Kajian Dipublikasikan',
                "Kajian \"{$kajian->judul}\" telah diverifikasi dan dipublikasikan ke portal umum.",
                'kajian_published',
                $kajian->id
            );
        }

        return $updated;
    }

    public function archive(Kajian $kajian): bool
    {
        return $kajian->update([
            'status' => 'archived',
            'archived_at' => now(),
        ]);
    }

    public function toDraft(Kajian $kajian): bool
    {
        return $kajian->update([
            'status' => 'draft',
        ]);
    }

    public function updateFollowUp(Kajian $kajian, string $status, ?string $catatan = null): bool
    {
        return $kajian->update([
            'tindak_lanjut_status' => $status,
            'tindak_lanjut_catatan' => $catatan,
        ]);
    }

    public function notifyAdmins(string $title, string $message, string $type = 'system', ?int $kajianId = null): void
    {
        $admins = User::whereHas('roles', fn ($q) => $q->whereIn('slug', ['superadmin', 'admin']))->get();
        foreach ($admins as $admin) {
            if ($admin->id === auth()->id()) {
                continue;
            }
            $this->notifyUser($admin->id, $title, $message, $type, $kajianId);
        }
    }

    public function notifyUser(int $userId, string $title, string $message, string $type = 'system', ?int $kajianId = null): void
    {
        try {
            app(NotificationService::class)->send($userId, $title, $message, $kajianId, $type);
        } catch (\Throwable $e) {
            // Silently skip notification write errors if table unavailable in minimal tests
        }
    }
}
