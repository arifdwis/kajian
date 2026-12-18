<script setup>
import { ref, computed } from 'vue';
import { Head, Link, router } from '@inertiajs/vue3';
import FrontendLayout from '@/Layouts/FrontendLayout.vue';
import Chart from 'primevue/chart';

const props = defineProps({
 summary: Object,
 charts: Object,
 topViewed: Array,
 topDownloaded: Array,
 bidangs: Array,
 tahuns: Array,
 filters: Object,
});

const selectedTahun = ref(props.filters?.tahun_id || '');
const selectedBidang = ref(props.filters?.bidang_id || '');
const yearMetric = ref('value'); // 'value' | 'views' | 'downloads'

const tahunOptions = computed(() => [
 { label: 'Semua Tahun', value: '' },
 ...(props.tahuns || []).map(t => ({ label: `Tahun ${t.tahun}`, value: String(t.id) })),
]);

const bidangOptions = computed(() => [
 { label: 'Semua Bidang', value: '' },
 ...(props.bidangs || []).map(b => ({ label: b.nama, value: String(b.id) })),
]);

const applyFilters = () => {
 router.get(
  route('portal.statistik'),
  {
   tahun_id: selectedTahun.value || undefined,
   bidang_id: selectedBidang.value || undefined,
  },
  { preserveState: true, preserveScroll: true }
 );
};

const resetFilters = () => {
 selectedTahun.value = '';
 selectedBidang.value = '';
 applyFilters();
};

const formatNum = (val) => Number(val || 0).toLocaleString('id-ID');

const yearMetricMeta = {
 value: { label: 'Jumlah Kajian Terbit', color: '#5B6D49', hover: '#4A5A3B' },
 views: { label: 'Total Kunjungan (Dilihat)', color: '#10B981', hover: '#059669' },
 downloads: { label: 'Total Unduhan Berkas', color: '#3B82F6', hover: '#2563EB' },
};

// 1. Kajian per Tahun Bar Chart
const yearChartData = computed(() => {
 const meta = yearMetricMeta[yearMetric.value];
 return {
  labels: (props.charts?.per_tahun || []).map(item => item.label),
  datasets: [
   {
    label: meta.label,
    backgroundColor: meta.color,
    hoverBackgroundColor: meta.hover,
    borderRadius: 6,
    data: (props.charts?.per_tahun || []).map(item => Number(item[yearMetric.value] || 0)),
   },
  ],
 };
});

const barVerticalOptions = {
 responsive: true,
 maintainAspectRatio: false,
 plugins: {
  legend: { display: false },
  tooltip: { mode: 'index', intersect: false },
 },
 scales: {
  y: { beginAtZero: true, grid: { color: 'rgba(156,163,175,0.16)', drawBorder: false }, ticks: { color: '#6B7280', precision: 0 } },
  x: { grid: { display: false }, ticks: { color: '#6B7280' } },
 },
};

// 2. Per Jenis Doughnut Chart
const jenisChartData = computed(() => ({
 labels: (props.charts?.per_jenis || []).map(item => item.label),
 datasets: [
  {
   data: (props.charts?.per_jenis || []).map(item => Number(item.value || 0)),
   backgroundColor: ['#5B6D49', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6'],
   borderWidth: 0,
  },
 ],
}));

const doughnutOptions = {
 responsive: true,
 maintainAspectRatio: false,
 cutout: '62%',
 plugins: {
  legend: {
   position: 'bottom',
   labels: { color: '#6B7280', boxWidth: 10, padding: 12, font: { size: 11 } },
  },
 },
};

// 3. Per Bidang Horizontal Bar Chart
const bidangChartData = computed(() => ({
 labels: (props.charts?.per_bidang || []).map(item => item.label),
 datasets: [
  {
   label: 'Kajian Terbit',
   backgroundColor: '#10B981',
   hoverBackgroundColor: '#059669',
   borderRadius: 6,
   data: (props.charts?.per_bidang || []).map(item => Number(item.value || 0)),
  },
  {
   label: 'Unduhan',
   backgroundColor: '#3B82F6',
   hoverBackgroundColor: '#2563EB',
   borderRadius: 6,
   data: (props.charts?.per_bidang || []).map(item => Number(item.downloads || 0)),
  },
 ],
}));

const bidangChartOptions = {
 indexAxis: 'y',
 responsive: true,
 maintainAspectRatio: false,
 plugins: {
  legend: { position: 'top', labels: { color: '#6B7280', boxWidth: 10, font: { size: 11 } } },
 },
 scales: {
  x: { beginAtZero: true, grid: { color: 'rgba(156,163,175,0.16)', drawBorder: false }, ticks: { color: '#6B7280', precision: 0 } },
  y: { grid: { display: false }, ticks: { color: '#6B7280', font: { size: 11 } } },
 },
};

// 4. Monthly Views & Downloads Trend Line Chart
const trendChartData = computed(() => ({
 labels: (props.charts?.trend || []).map(item => item.label),
 datasets: [
  {
   label: 'Kunjungan (Log)',
   data: (props.charts?.trend || []).map(item => Number(item.views || 0)),
   borderColor: '#10B981',
   backgroundColor: 'rgba(16,185,129,0.1)',
   fill: true,
   tension: 0.35,
   pointBackgroundColor: '#10B981',
  },
  {
   label: 'Unduhan (Log)',
   data: (props.charts?.trend || []).map(item => Number(item.downloads || 0)),
   borderColor: '#3B82F6',
   backgroundColor: 'rgba(59,130,246,0.1)',
   fill: true,
   tension: 0.35,
   pointBackgroundColor: '#3B82F6',
  },
 ],
}));

const trendChartOptions = {
 responsive: true,
 maintainAspectRatio: false,
 plugins: {
  legend: { position: 'top', labels: { color: '#6B7280', boxWidth: 10, font: { size: 11 } } },
  tooltip: { mode: 'index', intersect: false },
 },
 scales: {
  y: { beginAtZero: true, grid: { color: 'rgba(156,163,175,0.16)', drawBorder: false }, ticks: { color: '#6B7280', precision: 0 } },
  x: { grid: { display: false }, ticks: { color: '#6B7280' } },
 },
};
</script>

<template>
 <Head title="Statistik Kajian & Riset" />

 <FrontendLayout>
  <div class="container mx-auto px-4 xl:px-0 py-10 space-y-6">
   <!-- Header + Filter Bar -->
   <div class="rounded-2xl border p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5" style="background-color: var(--color-paper); border-color: var(--color-rule);">
    <div>
     <span class="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border font-semibold inline-flex items-center gap-1.5" style="background-color: var(--color-paper-2); border-color: var(--color-rule); color: var(--color-accent);">
      <Icon icon="solar:chart-2-bold-duotone" class="w-3.5 h-3.5" />
      Dashboard Statistik Publik
     </span>
     <h1 class="text-2xl sm:text-3xl font-semibold mt-3" style="font-family: var(--font-display); color: var(--color-ink); letter-spacing: -0.02em;">
      Statistik &amp; Analitik <span style="color: var(--color-accent);">Kajian Riset</span>
     </h1>
     <p class="text-xs sm:text-sm mt-1" style="color: var(--color-ink-2);">
      Visualisasi lengkap publikasi, distribusi per tahun, bidang, jenis kajian, serta aktivitas kunjungan &amp; unduhan berkas Bapperida Kota Samarinda.
     </p>
    </div>

    <div class="flex flex-wrap items-center gap-2 shrink-0 min-w-[320px]">
     <div class="min-w-[155px]">
      <SearchSelect
       v-model="selectedTahun"
       :options="tahunOptions"
       placeholder="Semua Tahun"
       @change="applyFilters"
      />
     </div>

     <div class="min-w-[205px]">
      <SearchSelect
       v-model="selectedBidang"
       :options="bidangOptions"
       placeholder="Semua Bidang"
       @change="applyFilters"
      />
     </div>

     <button
      v-if="selectedTahun || selectedBidang"
      type="button"
      @click="resetFilters"
      class="text-xs font-semibold px-3 py-2 rounded-sm border hover:opacity-80 transition"
      style="background-color: var(--color-paper-2); border-color: var(--color-rule); color: var(--color-ink-2);"
     >
      Reset
     </button>
    </div>
   </div>

   <!-- KPI Strip (6 Cards) -->
   <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
    <div class="rounded-xl border p-4 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--color-ink-2);">Kajian Terbit</span>
     <strong class="text-2xl font-bold block mt-1 tabular-nums" style="color: var(--color-accent);">{{ formatNum(summary.total_published) }}</strong>
     <span class="text-[10px]" style="color: var(--color-ink-2);">Dokumen publik</span>
    </div>

    <div class="rounded-xl border p-4 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--color-ink-2);">Total Kunjungan</span>
     <strong class="text-2xl font-bold block mt-1 tabular-nums" style="color: #10B981;">{{ formatNum(summary.total_views) }}</strong>
     <span class="text-[10px]" style="color: var(--color-ink-2);">Rata-rata {{ summary.avg_views }}/kajian</span>
    </div>

    <div class="rounded-xl border p-4 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--color-ink-2);">Total Unduhan</span>
     <strong class="text-2xl font-bold block mt-1 tabular-nums" style="color: #3B82F6;">{{ formatNum(summary.total_downloads) }}</strong>
     <span class="text-[10px]" style="color: var(--color-ink-2);">Rata-rata {{ summary.avg_downloads }}/kajian</span>
    </div>

    <div class="rounded-xl border p-4 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--color-ink-2);">Bidang Aktif</span>
     <strong class="text-2xl font-bold block mt-1 tabular-nums" style="color: var(--color-ink);">{{ formatNum(summary.total_bidang) }}</strong>
     <span class="text-[10px]" style="color: var(--color-ink-2);">Rumpun penelitian</span>
    </div>

    <div class="rounded-xl border p-4 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--color-ink-2);">Jenis Kajian</span>
     <strong class="text-2xl font-bold block mt-1 tabular-nums" style="color: var(--color-ink);">{{ formatNum(summary.total_jenis) }}</strong>
     <span class="text-[10px]" style="color: var(--color-ink-2);">Kategori dokumen</span>
    </div>

    <div class="rounded-xl border p-4 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--color-ink-2);">Tahun Data</span>
     <strong class="text-2xl font-bold block mt-1 tabular-nums" style="color: var(--color-ink);">{{ formatNum(summary.total_tahun) }}</strong>
     <span class="text-[10px]" style="color: var(--color-ink-2);">Periode tercatat</span>
    </div>
   </div>

   <!-- Row 1: Kajian per Tahun (Interactive Toggle) + Jenis Doughnut -->
   <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div class="lg:col-span-2 rounded-xl border p-5 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
      <div>
       <h2 class="text-sm font-bold" style="color: var(--color-ink);">Kajian &amp; Riset per Tahun</h2>
       <p class="text-[11px]" style="color: var(--color-ink-2);">Beralih metrik untuk membandingkan publikasi, kunjungan, dan unduhan tahunan</p>
      </div>
      <div class="inline-flex rounded-lg border p-0.5 gap-0.5" style="border-color: var(--color-rule); background-color: var(--color-paper-2);">
       <button
        type="button"
        @click="yearMetric = 'value'"
        class="px-2.5 py-1 text-[11px] font-semibold rounded-md transition"
        :style="yearMetric === 'value' ? { backgroundColor: 'var(--color-accent)', color: 'var(--color-accent-ink)' } : { color: 'var(--color-ink-2)' }"
       >
        Kajian
       </button>
       <button
        type="button"
        @click="yearMetric = 'views'"
        class="px-2.5 py-1 text-[11px] font-semibold rounded-md transition"
        :style="yearMetric === 'views' ? { backgroundColor: '#10B981', color: '#fff' } : { color: 'var(--color-ink-2)' }"
       >
        Dilihat
       </button>
       <button
        type="button"
        @click="yearMetric = 'downloads'"
        class="px-2.5 py-1 text-[11px] font-semibold rounded-md transition"
        :style="yearMetric === 'downloads' ? { backgroundColor: '#3B82F6', color: '#fff' } : { color: 'var(--color-ink-2)' }"
       >
        Unduhan
       </button>
      </div>
     </div>
     <div class="h-72 relative">
      <Chart type="bar" :data="yearChartData" :options="barVerticalOptions" class="h-full w-full" />
     </div>
    </div>

    <div class="rounded-xl border p-5 shadow-sm flex flex-col" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="mb-4">
      <h2 class="text-sm font-bold" style="color: var(--color-ink);">Komposisi Jenis Kajian</h2>
      <p class="text-[11px]" style="color: var(--color-ink-2);">Persentase dokumen menurut kategori</p>
     </div>
     <div class="h-72 flex items-center justify-center relative">
      <Chart type="doughnut" :data="jenisChartData" :options="doughnutOptions" class="h-full w-full" />
     </div>
    </div>
   </div>

   <!-- Row 2: Bidang Horizontal Bar + Tren Bulanan -->
   <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <div class="rounded-xl border p-5 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="mb-4">
      <h2 class="text-sm font-bold" style="color: var(--color-ink);">Distribusi per Rumpun Bidang</h2>
      <p class="text-[11px]" style="color: var(--color-ink-2);">Perbandingan jumlah kajian terbit dan total unduhan tiap bidang</p>
     </div>
     <div class="h-72 relative">
      <Chart type="bar" :data="bidangChartData" :options="bidangChartOptions" class="h-full w-full" />
     </div>
    </div>

    <div class="rounded-xl border p-5 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="mb-4">
      <h2 class="text-sm font-bold" style="color: var(--color-ink);">Tren Aktivitas 6 Bulan Terakhir</h2>
      <p class="text-[11px]" style="color: var(--color-ink-2);">Rekaman log kunjungan &amp; unduhan berkas per bulan</p>
     </div>
     <div class="h-72 relative">
      <Chart type="line" :data="trendChartData" :options="trendChartOptions" class="h-full w-full" />
     </div>
    </div>
   </div>

   <!-- Row 3: Tables Breakdown (Tahunan & Bidang) -->
   <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <div class="rounded-xl border shadow-sm overflow-hidden" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="px-5 py-3.5 border-b" style="background-color: var(--color-paper-2); border-color: var(--color-rule);">
      <h2 class="text-sm font-bold" style="color: var(--color-ink);">Rekapitulasi Tahunan</h2>
     </div>
     <div class="overflow-x-auto">
      <table class="w-full text-left text-xs">
       <thead class="text-[10px] font-mono uppercase tracking-wider border-b" style="color: var(--color-ink-2); border-color: var(--color-rule);">
        <tr>
         <th class="px-4 py-2.5">Tahun</th>
         <th class="px-4 py-2.5 text-right">Kajian</th>
         <th class="px-4 py-2.5 text-right">Dilihat</th>
         <th class="px-4 py-2.5 text-right">Unduh</th>
         <th class="px-4 py-2.5 text-right">Aksi</th>
        </tr>
       </thead>
       <tbody class="divide-y" style="border-color: var(--color-rule);">
        <tr v-for="item in charts.per_tahun" :key="'t-' + item.label">
         <td class="px-4 py-2.5 font-mono font-bold" style="color: var(--color-ink);">{{ item.label }}</td>
         <td class="px-4 py-2.5 text-right font-bold tabular-nums" style="color: var(--color-accent);">{{ formatNum(item.value) }}</td>
         <td class="px-4 py-2.5 text-right tabular-nums" style="color: #10B981;">{{ formatNum(item.views) }}</td>
         <td class="px-4 py-2.5 text-right tabular-nums" style="color: #3B82F6;">{{ formatNum(item.downloads) }}</td>
         <td class="px-4 py-2.5 text-right">
          <Link :href="route('portal.kajian', { tahun_id: item.id })" class="text-[11px] font-semibold hover:underline" style="color: var(--color-accent);">Lihat &rarr;</Link>
         </td>
        </tr>
       </tbody>
      </table>
     </div>
    </div>

    <div class="rounded-xl border shadow-sm overflow-hidden" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="px-5 py-3.5 border-b" style="background-color: var(--color-paper-2); border-color: var(--color-rule);">
      <h2 class="text-sm font-bold" style="color: var(--color-ink);">Rekapitulasi per Bidang</h2>
     </div>
     <div class="overflow-x-auto">
      <table class="w-full text-left text-xs">
       <thead class="text-[10px] font-mono uppercase tracking-wider border-b" style="color: var(--color-ink-2); border-color: var(--color-rule);">
        <tr>
         <th class="px-4 py-2.5">Bidang</th>
         <th class="px-4 py-2.5 text-right">Kajian</th>
         <th class="px-4 py-2.5 text-right">Dilihat</th>
         <th class="px-4 py-2.5 text-right">Unduh</th>
         <th class="px-4 py-2.5 text-right">Aksi</th>
        </tr>
       </thead>
       <tbody class="divide-y" style="border-color: var(--color-rule);">
        <tr v-for="item in charts.per_bidang" :key="'b-' + item.id">
         <td class="px-4 py-2.5 font-semibold max-w-[200px] truncate" style="color: var(--color-ink);" :title="item.label">{{ item.label }}</td>
         <td class="px-4 py-2.5 text-right font-bold tabular-nums" style="color: var(--color-accent);">{{ formatNum(item.value) }}</td>
         <td class="px-4 py-2.5 text-right tabular-nums" style="color: #10B981;">{{ formatNum(item.views) }}</td>
         <td class="px-4 py-2.5 text-right tabular-nums" style="color: #3B82F6;">{{ formatNum(item.downloads) }}</td>
         <td class="px-4 py-2.5 text-right">
          <Link :href="route('portal.kajian', { bidang_id: item.id })" class="text-[11px] font-semibold hover:underline" style="color: var(--color-accent);">Lihat &rarr;</Link>
         </td>
        </tr>
       </tbody>
      </table>
     </div>
    </div>
   </div>

   <!-- Row 4: Top 10 Viewed & Top 10 Downloaded -->
   <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <div class="rounded-xl border p-5 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="flex items-center justify-between pb-3 mb-3 border-b" style="border-color: var(--color-rule);">
      <h2 class="text-sm font-bold" style="color: var(--color-ink);">Top 10 Paling Banyak Dilihat</h2>
      <Icon icon="solar:eye-bold-duotone" class="w-4 h-4" style="color: #10B981;" />
     </div>
     <div class="space-y-2.5">
      <div v-if="topViewed.length === 0" class="text-xs text-center py-6" style="color: var(--color-ink-2);">Belum ada data kajian.</div>
      <div v-for="(item, idx) in topViewed" :key="'tv-' + item.id" class="flex items-start gap-3 pb-2.5 border-b last:border-0 last:pb-0" style="border-color: var(--color-rule);">
       <span class="w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums" style="background-color: var(--color-paper-2); color: var(--color-ink);">{{ idx + 1 }}</span>
       <div class="min-w-0 flex-1">
        <Link :href="route('portal.detail', item.slug)" class="text-xs font-semibold line-clamp-1 hover:underline" style="color: var(--color-ink);">{{ item.judul }}</Link>
        <p class="text-[10px] mt-0.5" style="color: var(--color-ink-2);">{{ item.tahun?.tahun }} &middot; {{ item.bidang?.nama }}</p>
       </div>
       <span class="text-xs font-bold tabular-nums shrink-0" style="color: #10B981;">{{ formatNum(item.view_count) }}</span>
      </div>
     </div>
    </div>

    <div class="rounded-xl border p-5 shadow-sm" style="background-color: var(--color-paper); border-color: var(--color-rule);">
     <div class="flex items-center justify-between pb-3 mb-3 border-b" style="border-color: var(--color-rule);">
      <h2 class="text-sm font-bold" style="color: var(--color-ink);">Top 10 Paling Banyak Diunduh</h2>
      <Icon icon="solar:download-bold-duotone" class="w-4 h-4" style="color: #3B82F6;" />
     </div>
     <div class="space-y-2.5">
      <div v-if="topDownloaded.length === 0" class="text-xs text-center py-6" style="color: var(--color-ink-2);">Belum ada data kajian.</div>
      <div v-for="(item, idx) in topDownloaded" :key="'td-' + item.id" class="flex items-start gap-3 pb-2.5 border-b last:border-0 last:pb-0" style="border-color: var(--color-rule);">
       <span class="w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums" style="background-color: var(--color-paper-2); color: var(--color-ink);">{{ idx + 1 }}</span>
       <div class="min-w-0 flex-1">
        <Link :href="route('portal.detail', item.slug)" class="text-xs font-semibold line-clamp-1 hover:underline" style="color: var(--color-ink);">{{ item.judul }}</Link>
        <p class="text-[10px] mt-0.5" style="color: var(--color-ink-2);">{{ item.tahun?.tahun }} &middot; {{ item.bidang?.nama }}</p>
       </div>
       <span class="text-xs font-bold tabular-nums shrink-0" style="color: #3B82F6;">{{ formatNum(item.download_count) }}</span>
      </div>
     </div>
    </div>
   </div>
  </div>
 </FrontendLayout>
</template>
