<script setup>
import { computed } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import Chart from 'primevue/chart';

const props = defineProps({
 summary: Object,
 charts: Object,
 popularKajians: Array,
 recentKajians: Array,
});

const page = usePage();
const user = computed(() => page.props.auth.user);
const formatNum = (val) => Number(val || 0).toLocaleString('id-ID');

// 1. Kajian per Tahun Bar Chart
const yearBarData = computed(() => ({
 labels: (props.charts.per_tahun || []).map(item => item.label),
 datasets: [
  {
   label: 'Kajian Terbit',
   backgroundColor: '#5B6D49',
   hoverBackgroundColor: '#4A5A3B',
   data: (props.charts.per_tahun || []).map(item => item.value),
   borderRadius: 6,
  }
 ]
}));

const yearBarOptions = {
 responsive: true,
 maintainAspectRatio: false,
 plugins: { legend: { display: false } },
 scales: {
  y: { grid: { color: 'rgba(156, 163, 175, 0.15)', drawBorder: false }, ticks: { color: '#6B7280', precision: 0 } },
  x: { grid: { display: false }, ticks: { color: '#6B7280' } }
 }
};

// 2. Line Chart: Downloads Trend
const lineChartData = computed(() => ({
 labels: (props.charts.downloads_trend || []).map(item => item.label),
 datasets: [
  {
   label: 'Unduhan',
   data: (props.charts.downloads_trend || []).map(item => item.value),
   fill: true,
   backgroundColor: 'rgba(59, 130, 246, 0.08)',
   borderColor: '#3B82F6',
   tension: 0.4,
   pointBackgroundColor: '#3B82F6',
   pointHoverRadius: 5,
  }
 ]
}));

const lineChartOptions = {
 responsive: true,
 maintainAspectRatio: false,
 plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
 scales: {
  y: { grid: { color: 'rgba(156, 163, 175, 0.15)', drawBorder: false }, ticks: { color: '#6B7280', precision: 0 } },
  x: { grid: { display: false }, ticks: { color: '#6B7280' } }
 }
};

// 3. Doughnut: Per Jenis
const doughnutChartData = computed(() => ({
 labels: (props.charts.per_jenis || []).map(item => item.label),
 datasets: [
  {
   data: (props.charts.per_jenis || []).map(item => item.value),
   backgroundColor: ['#5B6D49', '#10B981', '#F59E0B', '#3B82F6', '#8B5CF6'],
   borderWidth: 0
  }
 ]
}));

const doughnutChartOptions = {
 responsive: true,
 maintainAspectRatio: false,
 plugins: {
  legend: {
   position: 'bottom',
   labels: { color: '#6B7280', boxWidth: 10, font: { size: 11 } }
  }
 },
 cutout: '65%'
};

// 4. Horizontal Bar: Per Bidang
const barChartData = computed(() => ({
 labels: (props.charts.per_bidang || []).map(item => item.label),
 datasets: [
  {
   label: 'Jumlah Kajian',
   backgroundColor: '#10B981',
   hoverBackgroundColor: '#059669',
   data: (props.charts.per_bidang || []).map(item => item.value),
   borderRadius: 6
  }
 ]
}));

const barChartOptions = {
 indexAxis: 'y',
 responsive: true,
 maintainAspectRatio: false,
 plugins: { legend: { display: false } },
 scales: {
  x: { grid: { color: 'rgba(156, 163, 175, 0.15)', drawBorder: false }, ticks: { color: '#6B7280', precision: 0 } },
  y: { grid: { display: false }, ticks: { color: '#6B7280', font: { size: 11 } } }
 }
};
</script>

<template>
 <Head title="Dashboard Admin" />

 <AuthenticatedLayout>
  <div class="space-y-4">
   <!-- Clean Professional White Header -->
   <div class="rounded-xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm">
    <div>
     <span class="font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border" style="background-color: var(--color-paper-2); color: var(--color-accent); border-color: var(--color-rule);">
      Panel Admin Bapperida
     </span>
     <h2 class="text-xl font-bold mt-2 text-gray-900 dark:text-white">Selamat Datang, {{ user.name }}</h2>
     <p class="text-xs mt-1 text-gray-500 dark:text-gray-400">Ringkasan data penelitian, riset, dan kajian strategis Pemerintah Kota Samarinda.</p>
    </div>
    <div class="flex flex-wrap gap-2 shrink-0">
     <Link :href="route('kajian.create')" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs transition-opacity hover:opacity-90" style="background-color: var(--color-accent); color: var(--color-accent-ink);">
      <Icon icon="solar:add-circle-bold" class="w-4 h-4" />
      Tambah Kajian
     </Link>
     <Link :href="route('laporan.statistik')" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 font-bold text-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
      <Icon icon="solar:chart-square-bold" class="w-4 h-4" />
      Statistik Lengkap
     </Link>
    </div>
   </div>

   <!-- Dense KPI Strip (5 metrics aligned with DB) -->
   <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
    <div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm">
     <div class="flex items-center justify-between">
      <span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Total Kajian</span>
      <div class="p-1.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
       <Icon icon="solar:folder-open-bold" class="w-4 h-4" />
      </div>
     </div>
     <p class="text-2xl font-bold text-gray-900 dark:text-white mt-2 tabular-nums">{{ formatNum(summary.total_kajian) }}</p>
     <span class="text-[10px] text-gray-400">Draft: {{ formatNum(summary.total_draft) }} &middot; Arsip: {{ formatNum(summary.total_archived) }}</span>
    </div>

    <div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm">
     <div class="flex items-center justify-between">
      <span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Dipublikasikan</span>
      <div class="p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600">
       <Icon icon="solar:check-square-bold" class="w-4 h-4" />
      </div>
     </div>
     <p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2 tabular-nums">{{ formatNum(summary.total_published) }}</p>
     <span class="text-[10px] text-gray-400">{{ summary.openness_percent || 0 }}% keterbukaan publik</span>
    </div>

    <div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm">
     <div class="flex items-center justify-between">
      <span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Menunggu Review</span>
      <div class="p-1.5 rounded-md bg-amber-50 dark:bg-amber-950/30 text-amber-500">
       <Icon icon="solar:clock-circle-bold" class="w-4 h-4" />
      </div>
     </div>
     <p class="text-2xl font-bold text-amber-500 mt-2 tabular-nums">{{ formatNum(summary.total_review) }}</p>
     <span class="text-[10px] text-gray-400">Perlu verifikasi admin</span>
    </div>

    <div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm">
     <div class="flex items-center justify-between">
      <span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Total Kunjungan</span>
      <div class="p-1.5 rounded-md bg-teal-50 dark:bg-teal-950/30 text-teal-600">
       <Icon icon="solar:eye-bold" class="w-4 h-4" />
      </div>
     </div>
     <p class="text-2xl font-bold text-teal-600 dark:text-teal-400 mt-2 tabular-nums">{{ formatNum(summary.total_views) }}</p>
     <span class="text-[10px] text-gray-400">Akumulasi tayang kajian</span>
    </div>

    <div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm">
     <div class="flex items-center justify-between">
      <span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Total Unduhan</span>
      <div class="p-1.5 rounded-md bg-blue-50 dark:bg-blue-950/30 text-blue-600">
       <Icon icon="solar:download-bold" class="w-4 h-4" />
      </div>
     </div>
     <p class="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2 tabular-nums">{{ formatNum(summary.total_downloads) }}</p>
     <span class="text-[10px] text-gray-400">Akumulasi unduh berkas</span>
    </div>
   </div>

   <!-- Row 1 Charts: Kajian per Tahun + Persentase Jenis -->
   <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div class="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm">
     <div class="flex items-center justify-between mb-3">
      <div>
       <h4 class="font-bold text-gray-900 dark:text-white text-sm">Kajian &amp; Riset per Tahun</h4>
       <p class="text-[11px] text-gray-400">Distribusi jumlah publikasi terbit tiap tahun</p>
      </div>
      <Link :href="route('master.tahun.index')" class="text-[11px] font-semibold text-emerald-700 hover:underline">Kelola Tahun &rarr;</Link>
     </div>
     <div class="h-60 relative">
      <Chart type="bar" :data="yearBarData" :options="yearBarOptions" class="h-full w-full" />
     </div>
    </div>

    <div class="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm flex flex-col">
     <div class="mb-3">
      <h4 class="font-bold text-gray-900 dark:text-white text-sm">Persentase Jenis Kajian</h4>
      <p class="text-[11px] text-gray-400">Berdasarkan klasifikasi riset</p>
     </div>
     <div class="h-60 flex items-center justify-center relative">
      <Chart type="doughnut" :data="doughnutChartData" :options="doughnutChartOptions" class="h-full w-full" />
     </div>
    </div>
   </div>

   <!-- Row 2 Charts: Kajian per Bidang + Tren Unduhan -->
   <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div class="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm">
     <div class="mb-3">
      <h4 class="font-bold text-gray-900 dark:text-white text-sm">Kajian per Bidang</h4>
      <p class="text-[11px] text-gray-400">Jumlah publikasi terbit per rumpun bidang</p>
     </div>
     <div class="h-60 relative">
      <Chart type="bar" :data="barChartData" :options="barChartOptions" class="h-full w-full" />
     </div>
    </div>

    <div class="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm">
     <div class="mb-3">
      <h4 class="font-bold text-gray-900 dark:text-white text-sm">Tren Aktivitas Unduhan</h4>
      <p class="text-[11px] text-gray-400">Log unduhan 6 bulan terakhir</p>
     </div>
     <div class="h-60 relative">
      <Chart type="line" :data="lineChartData" :options="lineChartOptions" class="h-full w-full" />
     </div>
    </div>
   </div>

   <!-- Row 3: Recent Kajians + Popular Kajians -->
   <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div class="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
     <div class="px-5 py-3.5 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/70 dark:bg-gray-800/50">
      <div>
       <h4 class="font-bold text-gray-900 dark:text-white text-sm">Unggahan Terbaru</h4>
       <p class="text-[11px] text-gray-400">Daftar kajian yang baru dimasukkan sistem</p>
      </div>
      <Link :href="route('kajian.index')" class="text-xs font-bold text-emerald-700 hover:underline">Lihat Semua &rarr;</Link>
     </div>
     <div class="overflow-x-auto">
      <table class="w-full text-left text-xs">
       <thead class="bg-gray-50/70 dark:bg-gray-900/50 text-gray-400 text-[10px] font-bold uppercase tracking-wider border-b border-gray-100 dark:border-gray-800">
        <tr>
         <th class="px-4 py-2.5">Judul Kajian</th>
         <th class="px-4 py-2.5">Bidang</th>
         <th class="px-4 py-2.5">Tahun</th>
         <th class="px-4 py-2.5">Status</th>
         <th class="px-4 py-2.5 text-right">Aksi</th>
        </tr>
       </thead>
       <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
        <tr v-for="item in recentKajians" :key="item.id" class="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors">
         <td class="px-4 py-2.5 font-semibold text-gray-900 dark:text-white max-w-xs truncate">{{ item.judul }}</td>
         <td class="px-4 py-2.5 text-gray-500 truncate max-w-[160px]">{{ item.bidang?.nama }}</td>
         <td class="px-4 py-2.5 text-gray-500 font-mono">{{ item.tahun?.tahun }}</td>
         <td class="px-4 py-2.5">
          <span
           class="px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize"
           :class="{
            'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800': item.status === 'published',
            'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800': item.status === 'draft',
            'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800': item.status === 'review',
            'bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-950/30 dark:text-gray-400 dark:border-gray-800': item.status === 'archived',
           }"
          >
           {{ item.status }}
          </span>
         </td>
         <td class="px-4 py-2.5 text-right">
          <Link :href="route('kajian.show', item.uuid)" class="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-[11px] font-bold">
           Detail
          </Link>
         </td>
        </tr>
       </tbody>
      </table>
     </div>
    </div>

    <div class="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm flex flex-col">
     <div class="mb-3 pb-2 border-b border-gray-100 dark:border-gray-800">
      <h4 class="font-bold text-gray-900 dark:text-white text-sm">Kajian Terpopuler</h4>
      <p class="text-[11px] text-gray-400">Paling sering diunduh</p>
     </div>
     <div class="space-y-2.5 flex-1">
      <div v-for="(item, idx) in popularKajians" :key="item.id" class="flex items-start gap-2.5 pb-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0">
       <span class="w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center shrink-0 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 tabular-nums">
        {{ idx + 1 }}
       </span>
       <div class="min-w-0 flex-1">
        <h5 class="text-xs font-semibold text-gray-800 dark:text-gray-200 line-clamp-1 hover:underline">
         <Link :href="route('kajian.show', item.uuid)">{{ item.judul }}</Link>
        </h5>
        <p class="text-[10px] text-gray-400 mt-0.5">{{ item.tahun?.tahun }} &middot; {{ item.jenis_kajian?.nama }}</p>
       </div>
       <span class="text-[11px] font-bold text-blue-600 dark:text-blue-400 flex items-center shrink-0 tabular-nums">
        <Icon icon="solar:download-bold" class="w-3 h-3 mr-0.5" />{{ formatNum(item.download_count) }}
       </span>
      </div>
     </div>
    </div>
   </div>
  </div>
 </AuthenticatedLayout>
</template>
