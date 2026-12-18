<script setup>
import { Head, Link } from '@inertiajs/vue3';
import { Icon } from '@iconify/vue';

const featuredKajians = [
  {
    id: 1,
    bidang: 'Perencanaan & Tata Ruang',
    judul: 'Kajian Dampak Statistika & Penataan Wilayah Kecamatan Samarinda Kota',
    tahun: '2025',
    icon: 'solar:pie-chart-2-bold-duotone',
    badgeColor: 'bg-emerald-950 text-emerald-300 border-emerald-800'
  },
  {
    id: 2,
    bidang: 'Ekonomi & Kemasyarakatan',
    judul: 'Analisis Valuasi & Potensi Perikanan Kecamatan Loa Janan Ilir',
    tahun: '2025',
    icon: 'solar:shop-2-bold-duotone',
    badgeColor: 'bg-blue-950 text-blue-300 border-blue-800'
  },
  {
    id: 3,
    bidang: 'Infrastruktur & Lingkungan',
    judul: 'Studi Efektivitas Pengembangan Pertamanan & RTH Kecamatan Palaran',
    tahun: '2024',
    icon: 'solar:leaf-bold-duotone',
    badgeColor: 'bg-teal-950 text-teal-300 border-teal-800'
  }
];
</script>

<template>
  <Head title="Autentikasi SSO - SIKAJIAN Samarinda" />

  <div class="min-h-screen grid grid-cols-1 lg:grid-cols-12 font-sans bg-slate-900 text-slate-100 overflow-hidden">
    <!-- LEFT PANEL: Flat Hero Showcase & Riset Highlights (Hidden on small screens, span 7 cols on lg+) -->
    <div class="hidden lg:flex lg:col-span-7 xl:col-span-7 relative flex-col justify-between p-10 xl:p-14 overflow-hidden border-r border-slate-800 bg-slate-900">
      
      <!-- Top Bar: Logo & Navigation Back -->
      <div class="relative z-10 flex items-center justify-between">
        <Link href="/" class="flex items-center gap-3.5 group">
          <div class="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 p-2 flex items-center justify-center shadow-sm">
            <img src="/img/logo-samarinda.png" alt="Lambang Kota Samarinda" class="w-full h-full object-contain" />
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-bold text-lg tracking-tight text-white font-display">SIKAJIAN</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">Official</span>
            </div>
            <span class="block text-[11px] text-slate-400 font-medium tracking-wide">BAPPERIDA Kota Samarinda</span>
          </div>
        </Link>

        <Link href="/" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors">
          <Icon icon="solar:alt-arrow-left-bold" class="w-4 h-4 text-slate-300" />
          <span>Kembali ke Portal Publik</span>
        </Link>
      </div>

      <!-- Center Hero Content -->
      <div class="relative z-10 my-auto py-10 max-w-2xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-slate-800 text-emerald-400 border border-slate-700 mb-6">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>REPOSITORI KAJIAN &amp; POLICY BRIEF</span>
        </div>

        <h1 class="text-3xl xl:text-4xl font-bold tracking-tight leading-snug text-white font-display mb-4">
          Wadah Publikasi Kebijakan Berbasis <br class="hidden xl:inline" />
          <span class="text-emerald-400">Data &amp; Riset Akademis.</span>
        </h1>

        <p class="text-slate-400 text-sm leading-relaxed mb-8">
          Aplikasi Sistem Informasi Kajian dan Riset (SIKAJIAN) memfasilitasi transparansi publikasi hasil penelitian ilmiah, naskah akademis, dan kajian strategis pembangunan Pemerintah Kota Samarinda.
        </p>

        <!-- Featured Kajian Showcase Grid -->
        <div class="space-y-3">
          <div class="flex items-center justify-between text-xs text-slate-400 font-mono uppercase tracking-wider mb-1">
            <span>♦ Sorotan Kajian Terbaru</span>
            <span>Samarinda Pusat Peradaban</span>
          </div>

          <div class="grid grid-cols-1 gap-3">
            <div 
              v-for="item in featuredKajians" 
              :key="item.id"
              class="p-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 transition-colors cursor-default group"
            >
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800/80 text-emerald-400 flex items-center justify-center shrink-0 shadow-sm">
                  <Icon :icon="item.icon" class="w-6 h-6 text-emerald-400" />
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 mb-1">
                    <span :class="['px-2 py-0.5 rounded text-[10px] font-semibold border', item.badgeColor]">{{ item.bidang }}</span>
                    <span class="text-[10px] text-slate-400 font-mono">{{ item.tahun }}</span>
                  </div>
                  <h4 class="text-xs font-medium text-slate-200 truncate group-hover:text-white transition-colors">
                    {{ item.judul }}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Footer Info & Metrics -->
      <div class="relative z-10 pt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <div class="flex items-center gap-6">
          <div>
            <span class="block text-base font-bold text-white font-mono">100+</span>
            <span class="text-[10px] uppercase font-mono tracking-wider text-slate-400">Kajian Terbit</span>
          </div>
          <div class="w-px h-8 bg-slate-800"></div>
          <div>
            <span class="block text-base font-bold text-white font-mono">10</span>
            <span class="text-[10px] uppercase font-mono tracking-wider text-slate-400">Rumpun Bidang</span>
          </div>
          <div class="w-px h-8 bg-slate-800"></div>
          <div>
            <span class="block text-base font-bold text-emerald-400 font-mono">100%</span>
            <span class="text-[10px] uppercase font-mono tracking-wider text-slate-400">Transparansi</span>
          </div>
        </div>

        <p class="text-[11px] text-slate-400 font-mono">
          &copy; 2026 BAPPERIDA Kota Samarinda
        </p>
      </div>

    </div>

    <!-- RIGHT PANEL: Flat Login & SSO Portal Authentication (lg:col-span-5) -->
    <div class="lg:col-span-5 xl:col-span-5 flex flex-col justify-between p-6 sm:p-10 xl:p-12 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative z-20 min-h-screen lg:min-h-0">
      
      <!-- Mobile Only Top Brand Header -->
      <div class="flex items-center justify-between lg:hidden mb-8">
        <Link href="/" class="flex items-center gap-3">
          <img src="/img/logo-samarinda.png" alt="Samarinda" class="w-8 h-8 object-contain" />
          <div class="leading-tight">
            <span class="font-bold text-base block text-slate-900 dark:text-white font-display">SIKAJIAN</span>
            <span class="text-[10px] text-slate-500 font-mono uppercase">BAPPERIDA SAMARINDA</span>
          </div>
        </Link>

        <Link href="/" class="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
          Portal Publik &rarr;
        </Link>
      </div>

      <!-- Login Content Container -->
      <div class="my-auto max-w-md w-full mx-auto">
        <!-- Title Header -->
        <div class="text-center mb-8">
          <div class="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Icon icon="solar:shield-check-bold" class="w-8 h-8 text-white" />
          </div>

          <h2 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight font-display">
            Autentikasi Pengguna
          </h2>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            Masuk ke portal SIKAJIAN menggunakan Single Sign On Pemkot Samarinda.
          </p>
        </div>

        <!-- Main SSO Login Button Card -->
        <div class="space-y-4">
          <a 
            :href="route('sso.login')"
            class="w-full py-4 px-6 bg-[#546B41] hover:bg-[#435634] text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-3 active:scale-[0.99] shadow-sm"
          >
            <Icon icon="solar:login-2-bold" class="w-5 h-5 text-white" />
            <span>Masuk dengan SSO Samarinda</span>
          </a>

          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
            <Icon icon="solar:info-circle-bold" class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <p class="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Aplikasi ini terhubung langsung dengan sistem SSO Terpadu Pemkot Samarinda. Satu akun untuk semua layanan digital.
            </p>
          </div>
        </div>

        <!-- Divider: Registration section -->
        <div class="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div class="text-center mb-4">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Belum Memiliki Akun SSO?
            </h3>
            <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              Daftar akun SSO Pemkot Samarinda secara mandiri melalui portal resmi:
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <!-- Registration Warga -->
            <a 
              href="https://sso.samarindakota.go.id/register?type=warga" 
              target="_blank"
              rel="noopener noreferrer"
              class="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-emerald-600 transition-colors text-center group"
            >
              <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mb-2.5 shadow-sm">
                <Icon icon="solar:users-group-two-rounded-bold" class="w-5 h-5 text-white" />
              </div>
              <span class="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">Daftar Warga</span>
              <span class="text-[10px] text-slate-400 mt-0.5">Masyarakat &amp; Peneliti</span>
            </a>

            <!-- Registration Internal -->
            <a 
              href="https://sso.samarindakota.go.id/register?type=ptt" 
              target="_blank"
              rel="noopener noreferrer"
              class="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 transition-colors text-center group"
            >
              <div class="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center mb-2.5 shadow-sm">
                <Icon icon="solar:case-minimalistic-bold" class="w-5 h-5 text-white" />
              </div>
              <span class="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">Daftar Internal</span>
              <span class="text-[10px] text-slate-400 mt-0.5">Pegawai ASN / PTT</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Page Link / Footer -->
      <div class="text-center pt-8 border-t border-slate-100 dark:border-slate-800 mt-8">
        <Link href="/" class="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors">
          <Icon icon="solar:alt-arrow-left-bold" class="w-4 h-4 text-slate-400" />
          <span>Kembali ke Beranda Utama Portal</span>
        </Link>
      </div>

    </div>
  </div>
</template>

<style scoped>
.shake {
 animation: shake 0.5s;
}
@keyframes shake {
 0%, 100% { transform: translateX(0); }
 10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
 20%, 40%, 60%, 80% { transform: translateX(5px); }
}
</style>
