<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use App\Traits\Auditable;

class Kajian extends Model
{
    use SoftDeletes, Auditable;

    protected $table = 'kajians';

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    protected $fillable = [
        'uuid',
        'judul',
        'slug',
        'tahun_id',
        'bidang_id',
        'jenis_id',
        'ringkasan',
        'tujuan',
        'latar_belakang',
        'metodologi',
        'lokasi',
        'tanggal',
        'tanggal_mulai',
        'tanggal_selesai',
        'penanggung_jawab',
        'koordinator',
        'tim',
        'mitra',
        'temuan',
        'rekomendasi',
        'implikasi',
        'tindak_lanjut_status',
        'tindak_lanjut_catatan',
        'status',
        'review_note',
        'reviewed_by',
        'reviewed_at',
        'view_count',
        'download_count',
        'version',
        'seo_title',
        'seo_description',
        'seo_keywords',
        'published_at',
        'archived_at',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'tim' => 'array',
        'tanggal' => 'date',
        'tanggal_mulai' => 'date',
        'tanggal_selesai' => 'date',
        'published_at' => 'datetime',
        'archived_at' => 'datetime',
        'reviewed_at' => 'datetime',
        'view_count' => 'integer',
        'download_count' => 'integer',
        'version' => 'integer',
    ];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($model) {
            if (empty($model->uuid)) {
                $model->uuid = (string) Str::uuid();
            }
            if (empty($model->slug)) {
                $model->slug = Str::slug($model->judul) . '-' . rand(1000, 9999);
            }
        });
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    public function bidang()
    {
        return $this->belongsTo(Bidang::class, 'bidang_id');
    }

    public function jenisKajian()
    {
        return $this->belongsTo(JenisKajian::class, 'jenis_id');
    }

    public function tahun()
    {
        return $this->belongsTo(Tahun::class, 'tahun_id');
    }

    public function keywords()
    {
        return $this->belongsToMany(Keyword::class, 'kajian_keywords', 'kajian_id', 'keyword_id');
    }

    public function files()
    {
        return $this->hasMany(KajianFile::class, 'kajian_id');
    }

    public function galleries()
    {
        return $this->hasMany(KajianGallery::class, 'kajian_id')->orderBy('sort_order');
    }

    public function versions()
    {
        return $this->hasMany(KajianVersion::class, 'kajian_id')->orderBy('version_number', 'desc');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function reviewer()
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    public function getCoverFileAttribute()
    {
        return $this->files()->where('tipe', 'cover')->first();
    }

    public function getPdfFileAttribute()
    {
        return $this->files()->where('tipe', 'pdf')->first();
    }

    public function getRingkasanEksekutifFileAttribute()
    {
        return $this->files()->where('tipe', 'ringkasan_eksekutif')->first();
    }

    public function getPresentasiFileAttribute()
    {
        return $this->files()->where('tipe', 'presentasi')->first();
    }

    /**
     * Always normalize tim into a clean array of readable strings even if double-encoded JSON in DB.
     */
    public function getTimAttribute($value): array
    {
        $parsed = $value;
        for ($i = 0; $i < 2; $i++) {
            if (is_string($parsed)) {
                $decoded = json_decode($parsed, true);
                if (json_last_error() === JSON_ERROR_NONE) {
                    $parsed = $decoded;
                } else {
                    break;
                }
            }
        }

        if (is_string($parsed)) {
            $trimmed = trim($parsed);
            return $trimmed === '' ? [] : [$trimmed];
        }

        if (!is_array($parsed)) {
            return [];
        }

        $normalized = [];
        foreach ($parsed as $member) {
            if (is_array($member)) {
                $nama = trim((string) ($member['nama'] ?? $member['name'] ?? ''));
                $peran = trim((string) ($member['peran'] ?? $member['role'] ?? ''));
                if ($nama !== '') {
                    $normalized[] = $peran !== '' ? "{$nama} ({$peran})" : $nama;
                }
            } elseif (is_string($member) && trim($member) !== '') {
                $normalized[] = trim($member);
            }
        }

        return $normalized;
    }
}
