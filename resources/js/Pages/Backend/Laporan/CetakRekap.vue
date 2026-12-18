<script setup>
import { Head, Link } from '@inertiajs/vue3';

const props = defineProps({
    data: { type: Array, default: () => [] },
    summary: { type: Object, default: () => ({ total_published: 0, total_views: 0, total_downloads: 0 }) },
    filterLabels: { type: Object, default: () => ({}) },
    printedAt: { type: String, default: '' },
    printedBy: { type: String, default: '' },
});

const printPage = () => {
    window.print();
};

const followUpLabel = (status) => {
    if (status === 'diadopsi') return 'Diadopsi';
    if (status === 'proses') return 'Proses';
    return 'Belum';
};
</script>

<template>
    <Head title="Cetak Rekap Laporan Kajian" />

    <div class="min-h-screen bg-gray-100 print:bg-white py-8 px-4 print:p-0">
        <!-- Toolbar (hidden when printing) -->
        <div class="max-w-5xl mx-auto mb-6 flex items-center justify-between gap-3 print:hidden">
            <Link
                :href="route('laporan.index')"
                class="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-md text-xs font-semibold inline-flex items-center gap-1.5"
            >
                <Icon icon="solar:arrow-left-outline" class="w-4 h-4" />
                Kembali ke Laporan
            </Link>
            <button
                @click="printPage"
                class="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md text-xs font-semibold inline-flex items-center gap-1.5"
            >
                <Icon icon="solar:printer-bold" class="w-4 h-4" />
                Cetak / Simpan PDF
            </button>
        </div>

        <!-- Printable A4 Sheet -->
        <div class="max-w-5xl mx-auto bg-white border border-gray-200 print:border-0 p-8 md:p-10 text-gray-900 print-sheet">
            <!-- Kop Surat Resmi -->
            <div class="flex items-center gap-4 border-b-2 border-gray-900 pb-4 mb-6">
                <img src="/logo.png" alt="Logo Pemkot Samarinda" class="w-16 h-16 object-contain shrink-0" />
                <div class="flex-1 text-center">
                    <p class="text-xs font-semibold uppercase tracking-widest text-gray-600">Pemerintah Kota Samarinda</p>
                    <h1 class="text-lg font-bold uppercase tracking-wide text-gray-900 mt-0.5">
                        Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah
                    </h1>
                    <p class="text-[11px] text-gray-500 mt-0.5">
                        SIKAJIAN — Sistem Informasi Hasil Kajian &amp; Riset Bapperida Kota Samarinda
                    </p>
                </div>
                <div class="w-16 shrink-0 hidden sm:block"></div>
            </div>

            <!-- Judul Dokumen -->
            <div class="text-center mb-6">
                <h2 class="text-base font-bold uppercase tracking-wide">Rekapitulasi Laporan Kajian Terbit</h2>
                <p class="text-xs text-gray-500 mt-1">
                    Bidang: <strong>{{ filterLabels.bidang || 'Semua Bidang' }}</strong>
                    &bull; Jenis: <strong>{{ filterLabels.jenis || 'Semua Jenis' }}</strong>
                    &bull; Tahun: <strong>{{ filterLabels.tahun || 'Semua Tahun' }}</strong>
                    <span v-if="filterLabels.search"> &bull; Kata Kunci: <strong>{{ filterLabels.search }}</strong></span>
                </p>
            </div>

            <!-- Ringkasan Angka -->
            <div class="grid grid-cols-3 gap-4 mb-6">
                <div class="border border-gray-200 rounded-md p-4 text-center">
                    <span class="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Kajian Terbit</span>
                    <span class="text-2xl font-bold text-gray-900 mt-1 block">{{ summary.total_published || 0 }}</span>
                </div>
                <div class="border border-gray-200 rounded-md p-4 text-center">
                    <span class="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Total Kunjungan</span>
                    <span class="text-2xl font-bold text-gray-900 mt-1 block">{{ summary.total_views || 0 }}</span>
                </div>
                <div class="border border-gray-200 rounded-md p-4 text-center">
                    <span class="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Total Unduhan</span>
                    <span class="text-2xl font-bold text-gray-900 mt-1 block">{{ summary.total_downloads || 0 }}</span>
                </div>
            </div>

            <!-- Tabel Rekapitulasi -->
            <table class="w-full border-collapse text-xs">
                <thead>
                    <tr class="bg-gray-100 text-gray-700 uppercase text-[10px] tracking-wider">
                        <th class="border border-gray-300 px-3 py-2 text-center w-10">No</th>
                        <th class="border border-gray-300 px-3 py-2 text-left">Judul Kajian</th>
                        <th class="border border-gray-300 px-3 py-2 text-left w-36">Bidang</th>
                        <th class="border border-gray-300 px-3 py-2 text-left w-28">Jenis</th>
                        <th class="border border-gray-300 px-3 py-2 text-center w-16">Tahun</th>
                        <th class="border border-gray-300 px-3 py-2 text-center w-24">Tindak Lanjut</th>
                        <th class="border border-gray-300 px-3 py-2 text-right w-16">Dilihat</th>
                        <th class="border border-gray-300 px-3 py-2 text-right w-16">Unduhan</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-if="data.length === 0">
                        <td colspan="8" class="border border-gray-300 px-4 py-8 text-center text-gray-500">
                            Tidak ada data kajian terbit untuk filter yang dipilih.
                        </td>
                    </tr>
                    <tr v-for="(item, idx) in data" :key="item.id" class="align-top">
                        <td class="border border-gray-300 px-3 py-2 text-center">{{ idx + 1 }}</td>
                        <td class="border border-gray-300 px-3 py-2 font-medium">{{ item.judul }}</td>
                        <td class="border border-gray-300 px-3 py-2">{{ item.bidang?.nama || '-' }}</td>
                        <td class="border border-gray-300 px-3 py-2">{{ item.jenis_kajian?.nama || '-' }}</td>
                        <td class="border border-gray-300 px-3 py-2 text-center">{{ item.tahun?.tahun || '-' }}</td>
                        <td class="border border-gray-300 px-3 py-2 text-center">{{ followUpLabel(item.tindak_lanjut_status) }}</td>
                        <td class="border border-gray-300 px-3 py-2 text-right">{{ item.view_count || 0 }}</td>
                        <td class="border border-gray-300 px-3 py-2 text-right">{{ item.download_count || 0 }}</td>
                    </tr>
                </tbody>
            </table>

            <!-- Footer Metadata -->
            <div class="mt-8 pt-4 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500">
                <span>Dicetak oleh: <strong class="text-gray-700">{{ printedBy }}</strong></span>
                <span>Tanggal cetak: <strong class="text-gray-700">{{ printedAt }} WITA</strong></span>
            </div>
        </div>
    </div>
</template>

<style scoped>
@media print {
    @page {
        size: A4 landscape;
        margin: 12mm;
    }
    .print-sheet {
        max-width: 100%;
        padding: 0;
        box-shadow: none;
    }
}
</style>
