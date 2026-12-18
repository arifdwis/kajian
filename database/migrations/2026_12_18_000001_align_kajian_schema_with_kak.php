<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('kajians', function (Blueprint $table) {
            if (!Schema::hasColumn('kajians', 'tanggal_mulai')) {
                $table->date('tanggal_mulai')->nullable()->after('lokasi');
            }
            if (!Schema::hasColumn('kajians', 'tanggal_selesai')) {
                $table->date('tanggal_selesai')->nullable()->after('tanggal_mulai');
            }
        });

        // Backfill tanggal_selesai from legacy tanggal column where empty
        DB::table('kajians')
            ->whereNull('tanggal_selesai')
            ->whereNotNull('tanggal')
            ->update(['tanggal_selesai' => DB::raw('tanggal')]);

        // Allow ringkasan_eksekutif document type on kajian_files
        $driver = DB::getDriverName();
        if ($driver === 'mysql') {
            DB::statement("ALTER TABLE kajian_files MODIFY COLUMN tipe ENUM('pdf', 'ringkasan_eksekutif', 'presentasi', 'cover') NOT NULL");
        } elseif ($driver === 'sqlite') {
            // SQLite enforces enum via CHECK constraint; recreate column safely using temp table
            Schema::table('kajian_files', function (Blueprint $table) {
                $table->string('tipe_tmp', 50)->default('pdf')->after('kajian_id');
            });
            DB::table('kajian_files')->update(['tipe_tmp' => DB::raw('tipe')]);
            Schema::table('kajian_files', function (Blueprint $table) {
                $table->dropColumn('tipe');
            });
            Schema::table('kajian_files', function (Blueprint $table) {
                $table->renameColumn('tipe_tmp', 'tipe');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $driver = DB::getDriverName();
        if ($driver === 'mysql') {
            DB::table('kajian_files')->where('tipe', 'ringkasan_eksekutif')->update(['tipe' => 'pdf']);
            DB::statement("ALTER TABLE kajian_files MODIFY COLUMN tipe ENUM('pdf', 'presentasi', 'cover') NOT NULL");
        }

        Schema::table('kajians', function (Blueprint $table) {
            if (Schema::hasColumn('kajians', 'tanggal_selesai')) {
                $table->dropColumn('tanggal_selesai');
            }
            if (Schema::hasColumn('kajians', 'tanggal_mulai')) {
                $table->dropColumn('tanggal_mulai');
            }
        });
    }
};
