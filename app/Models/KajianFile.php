<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use App\Traits\Auditable;

class KajianFile extends Model
{
    use SoftDeletes, Auditable;

    protected $table = 'kajian_files';

    protected $fillable = [
        'uuid',
        'kajian_id',
        'tipe',
        'file_path',
        'file_name',
        'file_size',
        'mime_type',
        'is_public',
        'uploaded_by',
    ];

    protected $casts = [
        'is_public' => 'boolean',
        'file_size' => 'integer',
    ];

    protected $appends = ['file_url'];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($model) {
            if (empty($model->uuid)) {
                $model->uuid = (string) Str::uuid();
            }
        });
    }

    public function getFileUrlAttribute(): string
    {
        if (Storage::disk('public')->exists($this->file_path)) {
            return asset('storage/' . $this->file_path);
        }

        $awsUrl = rtrim((string) config('filesystems.disks.s3.url', ''), '/');
        if ($awsUrl !== '') {
            return $awsUrl . '/' . ltrim($this->file_path, '/');
        }

        return asset('storage/' . $this->file_path);
    }

    public function kajian()
    {
        return $this->belongsTo(Kajian::class, 'kajian_id');
    }

    public function uploader()
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }
}
