<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('kajians', function (Blueprint $table) {
            if (!Schema::hasColumn('kajians', 'review_note')) {
                $table->text('review_note')->nullable()->after('status');
            }
            if (!Schema::hasColumn('kajians', 'reviewed_by')) {
                $table->unsignedBigInteger('reviewed_by')->nullable()->after('review_note');
            }
            if (!Schema::hasColumn('kajians', 'reviewed_at')) {
                $table->timestamp('reviewed_at')->nullable()->after('reviewed_by');
            }
            if (!Schema::hasColumn('kajians', 'tindak_lanjut_status')) {
                $table->string('tindak_lanjut_status', 30)->default('belum')->after('implikasi');
            }
            if (!Schema::hasColumn('kajians', 'tindak_lanjut_catatan')) {
                $table->text('tindak_lanjut_catatan')->nullable()->after('tindak_lanjut_status');
            }
        });

        Schema::table('kajian_files', function (Blueprint $table) {
            if (!Schema::hasColumn('kajian_files', 'is_public')) {
                $table->boolean('is_public')->default(true)->after('mime_type');
            }
        });
    }

    public function down(): void
    {
        Schema::table('kajians', function (Blueprint $table) {
            $cols = array_filter([
                Schema::hasColumn('kajians', 'review_note') ? 'review_note' : null,
                Schema::hasColumn('kajians', 'reviewed_by') ? 'reviewed_by' : null,
                Schema::hasColumn('kajians', 'reviewed_at') ? 'reviewed_at' : null,
                Schema::hasColumn('kajians', 'tindak_lanjut_status') ? 'tindak_lanjut_status' : null,
                Schema::hasColumn('kajians', 'tindak_lanjut_catatan') ? 'tindak_lanjut_catatan' : null,
            ]);
            if (!empty($cols)) {
                $table->dropColumn($cols);
            }
        });

        Schema::table('kajian_files', function (Blueprint $table) {
            if (Schema::hasColumn('kajian_files', 'is_public')) {
                $table->dropColumn('is_public');
            }
        });
    }
};
