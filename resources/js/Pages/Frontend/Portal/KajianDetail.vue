<!-- Hallmark · genre: modern-minimal · macrostructure: Content-Detail (2/3+1/3) · theme: Samarinda civic green · design-system: design.md · designed-as-app -->
<script setup>
import { computed } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import FrontendLayout from '@/Layouts/FrontendLayout.vue';
import axios from 'axios';
import { useToast } from 'vue-toastification';

const toast = useToast();
const page = usePage();
const isAuthenticated = computed(() => Boolean(page.props.auth?.user));

const props = defineProps({
 kajian: Object,
 relatedKajians: Array,
});

const formatMember = (member) => {
 if (!member) return '';
 if (typeof member === 'object') {
  const nama = member.nama || member.name || '';
  const peran = member.peran || member.role || '';
  return peran ? `${nama} (${peran})` : nama;
 }
 return String(member);
};

const getFile = (type) => {
 if (!props.kajian.files) return null;
 return props.kajian.files.find(f => f.tipe === type);
};

const filePdf = computed(() => getFile('pdf'));
const fileRingkasanEksekutif = computed(() => getFile('ringkasan_eksekutif'));
const filePresentasi = computed(() => getFile('presentasi'));
const fileCover = computed(() => getFile('cover'));
const hasAnyFiles = computed(() => filePdf.value || fileRingkasanEksekutif.value || filePresentasi.value || fileCover.value);

const fileCards = computed(() => [
 { file: filePdf.value, label: 'Laporan Lengkap', icon: 'solar:file-text-bold', extra: ' · PDF' },
 { file: fileRingkasanEksekutif.value, label: 'Ringkasan Eksekutif', icon: 'solar:document-text-bold', extra: '' },
 { file: filePresentasi.value, label: 'Bahan Presentasi / Slide', icon: 'solar:play-bold', extra: '' },
].filter(c => c.file));

const isLockedForGuest = (file) => {
 return file && file.is_public === false && !isAuthenticated.value;
};

const getFileUrl = (file) => {
 if (!file) return null;
 return file.file_url || `/storage/${file.file_path}`;
};

const formatSize = (bytes) => {
 if (!bytes || isNaN(bytes)) return 'Dokumen';
 const k = 1024;
 const sizes = ['Bytes', 'KB', 'MB', 'GB'];
 const i = Math.floor(Math.log(bytes) / Math.log(k));
 return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const formatDate = (value) => {
 if (!value) return '-';
 return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const ogDescription = computed(() => {
 const raw = props.kajian.ringkasan || props.kajian.tujuan || 'Hasil kajian resmi Bapperida Kota Samarinda.';
 return raw.length > 160 ? raw.slice(0, 157) + '...' : raw;
});

const ogImage = computed(() => {
 return fileCover.value ? getFileUrl(fileCover.value) : '/logo.png';
});

const currentUrl = computed(() => {
 if (typeof window !== 'undefined') return window.location.href;
 return '';
});

const apaCitation = computed(() => {
 const author = props.kajian.penanggung_jawab || props.kajian.bidang?.nama || 'Bapperida Kota Samarinda';
 const year = props.kajian.tahun?.tahun || new Date(props.kajian.published_at || props.kajian.created_at || Date.now()).getFullYear();
 const title = props.kajian.judul || 'Dokumen Kajian';
 const jenis = props.kajian.jenis_kajian?.nama || 'Laporan Kajian';
 return `${author}. (${year}). ${title}. ${jenis}. Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah Kota Samarinda.`;
});

const copyCitation = () => {
 navigator.clipboard.writeText(apaCitation.value).then(() => {
  toast.success('Sitasi APA berhasil disalin ke clipboard.');
 }).catch(() => {
  toast.error('Gagal menyalin sitasi.');
 });
};

const triggerDownload = (file) => {
 if (!file) return;
 if (isLockedForGuest(file)) {
  toast.warning('Berkas ini bersifat terbatas. Silakan login terlebih dahulu.');
  return;
 }
 toast.info('Memulai unduhan berkas...');
 axios.post(route('portal.download', props.kajian.slug), {
  file_uuid: file.uuid
 }, {
  responseType: 'blob'
 }).then((response) => {
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', file.file_name);
  document.body.appendChild(link);
  link.click();
  link.remove();
  toast.success('Unduhan berhasil.');
 }).catch(err => {
  if (err.response?.status === 403) {
   toast.warning('Akses terbatas. Silakan login untuk mengunduh berkas ini.');
  } else {
   toast.error('Gagal mengunduh berkas.');
  }
  console.error(err);
 });
};

const shareLink = (platform) => {
 const url = window.location.href;
 const text = `Baca kajian Bapperida: "${props.kajian.judul}"`;

 let shareUrl = '';
 if (platform === 'whatsapp') {
  shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + ' ' + url)}`;
 } else if (platform === 'facebook') {
  shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
 } else if (platform === 'twitter') {
  shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
 } else if (platform === 'copy') {
  navigator.clipboard.writeText(url);
  toast.success('Link tautan disalin ke clipboard.');
  return;
 }
 window.open(shareUrl, '_blank');
};
</script>

<template>
 <Head :title="kajian.judul">
  <meta name="description" :content="ogDescription" />
  <meta property="og:type" content="article" />
  <meta property="og:title" :content="kajian.judul" />
  <meta property="og:description" :content="ogDescription" />
  <meta property="og:image" :content="ogImage" />
  <meta v-if="currentUrl" property="og:url" :content="currentUrl" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" :content="kajian.judul" />
  <meta name="twitter:description" :content="ogDescription" />
 </Head>
 
 <FrontendLayout>
 <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
 <div class="mb-8 flex items-center gap-2">
 <Link :href="route('portal.kajian')" class="text-xs font-semibold transition-colors flex items-center gap-1" style="color: var(--color-ink-2);">
 <Icon icon="solar:arrow-left-linear" class="w-4 h-4" />
 Kembali ke Daftar Kajian
 </Link>
 </div>

 <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
 <!-- Left 2/3 -->
 <div class="lg:col-span-2 space-y-8">
 <div class="space-y-4">
 <span class="inline-block text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full" style="background-color: var(--color-paper-2); color: var(--color-accent); border: 1px solid var(--color-rule);">
 {{ kajian.jenis_kajian?.nama }}
 </span>
 <h1 class="text-2xl sm:text-3xl font-semibold leading-relaxed" style="color: var(--color-ink);">
 {{ kajian.judul }}
 </h1>
 <p class="text-xs font-medium" style="color: var(--color-ink-2);">
 Dipublikasikan pada: {{ formatDate(kajian.published_at || kajian.created_at) }}
 &middot; Dilihat {{ kajian.view_count || 0 }}x
 &middot; Diunduh {{ kajian.download_count || 0 }}x
 </p>
 </div>

 <!-- Metadata Grid -->
 <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 rounded-xl text-xs" style="background-color: var(--color-paper); border: 1px solid var(--color-rule);">
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Tahun</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ kajian.tahun?.tahun }}</span>
 </div>
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Bidang</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ kajian.bidang?.nama }}</span>
 </div>
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Tanggal Mulai</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ formatDate(kajian.tanggal_mulai) }}</span>
 </div>
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Tanggal Selesai</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ formatDate(kajian.tanggal_selesai || kajian.tanggal) }}</span>
 </div>
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Lokasi Kajian</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ kajian.lokasi || '-' }}</span>
 </div>
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Penanggung Jawab</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ kajian.penanggung_jawab || '-' }}</span>
 </div>
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Koordinator</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ kajian.koordinator || '-' }}</span>
 </div>
 <div>
 <span class="text-[9px] font-semibold uppercase tracking-wider block" style="color: var(--color-ink-2);">Mitra Kerja</span>
 <span class="font-semibold mt-1 block" style="color: var(--color-ink);">{{ kajian.mitra || '-' }}</span>
 </div>
 </div>

 <!-- Tim Pelaksana -->
 <div v-if="Array.isArray(kajian.tim) && kajian.tim.length > 0" class="space-y-3">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Tim Pelaksana</h5>
 <div class="flex flex-wrap gap-2">
 <span v-for="(member, idx) in kajian.tim" :key="idx" class="text-xs font-medium px-3 py-1 rounded-full" style="background-color: var(--color-paper-2); color: var(--color-ink); border: 1px solid var(--color-rule);">
 {{ formatMember(member) }}
 </span>
 </div>
 </div>

 <!-- Abstract / Summary -->
 <div v-if="kajian.ringkasan" class="space-y-3">
 <h4 class="font-semibold text-sm uppercase tracking-wider" style="color: var(--color-ink);">Ringkasan Eksekutif</h4>
 <p class="text-sm leading-relaxed font-light whitespace-pre-line" style="color: var(--color-ink-2);">
 {{ kajian.ringkasan }}
 </p>
 </div>

 <!-- Goals, Methodology and background -->
 <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6" style="border-top: 1px solid var(--color-rule);">
 <div v-if="kajian.tujuan" class="space-y-2">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Tujuan Kajian</h5>
 <p class="text-xs leading-relaxed whitespace-pre-line" style="color: var(--color-ink-2);">{{ kajian.tujuan }}</p>
 </div>
 <div v-if="kajian.latar_belakang" class="space-y-2">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Latar Belakang Singkat</h5>
 <p class="text-xs leading-relaxed whitespace-pre-line" style="color: var(--color-ink-2);">{{ kajian.latar_belakang }}</p>
 </div>
 <div v-if="kajian.metodologi" class="space-y-2 md:col-span-2 pt-4" style="border-top: 1px solid var(--color-rule);">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Metodologi Kajian</h5>
 <p class="text-xs leading-relaxed whitespace-pre-line" style="color: var(--color-ink-2);">{{ kajian.metodologi }}</p>
 </div>
 </div>

 <!-- Findings / recommendations / implications -->
 <div class="grid grid-cols-1 gap-6 pt-6" style="border-top: 1px solid var(--color-rule);">
 <div v-if="kajian.temuan" class="space-y-2">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Hasil Utama / Temuan</h5>
 <p class="text-xs leading-relaxed whitespace-pre-line" style="color: var(--color-ink-2);">{{ kajian.temuan }}</p>
 </div>
 <div v-if="kajian.rekomendasi" class="space-y-2">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Rekomendasi Kebijakan</h5>
 <p class="text-xs leading-relaxed whitespace-pre-line" style="color: var(--color-ink-2);">{{ kajian.rekomendasi }}</p>
 </div>
 <div v-if="kajian.implikasi" class="space-y-2">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Implikasi terhadap Pembangunan Daerah</h5>
 <p class="text-xs leading-relaxed whitespace-pre-line" style="color: var(--color-ink-2);">{{ kajian.implikasi }}</p>
 </div>
 </div>

 <!-- Keywords tags -->
 <div v-if="kajian.keywords && kajian.keywords.length > 0" class="pt-6 space-y-3" style="border-top: 1px solid var(--color-rule);">
 <h5 class="font-semibold text-xs uppercase tracking-wider" style="color: var(--color-ink);">Kata Kunci</h5>
 <div class="flex flex-wrap gap-2">
 <span 
 v-for="kw in kajian.keywords" 
 :key="kw.id"
 class="text-xs font-semibold px-3 py-1 rounded-sm"
 style="background-color: var(--color-paper-2); color: var(--color-ink-2); border: 1px solid var(--color-rule);"
 >
 {{ kw.nama }}
 </span>
 </div>
 </div>
 </div>

 <!-- Right 1/3 -->
 <div class="space-y-8">
 <div class="p-6 rounded-xl space-y-6" style="background-color: var(--color-paper); border: 1px solid var(--color-rule);">
 <h4 class="font-semibold text-sm pb-3" style="color: var(--color-ink); border-bottom: 1px solid var(--color-rule);">Cover & Lampiran Berkas</h4>
 
 <div v-if="!hasAnyFiles" class="text-center py-8">
  <div class="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center" style="background-color: var(--color-paper-2);">
   <Icon icon="solar:folder-open-bold-duotone" class="w-8 h-8" style="color: var(--color-ink-2);" />
  </div>
  <p class="text-xs font-semibold" style="color: var(--color-ink-2);">Belum ada berkas</p>
  <p class="text-[10px] mt-1" style="color: var(--color-ink-2);">Dokumen cover, laporan, ringkasan eksekutif, dan presentasi belum tersedia.</p>
 </div>

 <template v-else>
  <div class="aspect-[4/3] rounded-xl overflow-hidden relative flex items-center justify-center" style="background-color: var(--color-paper-2); border: 1px solid var(--color-rule);">
   <img v-if="fileCover" :src="getFileUrl(fileCover)" alt="Cover File" class="w-full h-full object-cover" />
   <div v-else class="text-center p-6" style="color: var(--color-ink-2);">
    <Icon icon="solar:gallery-bold" class="w-12 h-12 mx-auto mb-2" />
    <span class="text-xs">Tidak ada cover</span>
   </div>
  </div>

  <div class="space-y-3">
   <div v-for="entry in fileCards" :key="entry.file.id" class="p-3.5 rounded-xl border space-y-3" style="border-color: var(--color-rule); background-color: var(--color-paper-2);">
    <div class="flex items-center gap-3">
     <div class="p-2 rounded-lg shrink-0" style="background-color: var(--color-paper); color: var(--color-accent);">
      <Icon :icon="entry.icon" class="w-5 h-5" />
     </div>
     <div class="min-w-0 flex-grow">
      <div class="flex items-center justify-between gap-2">
       <span class="block text-xs font-bold truncate" style="color: var(--color-ink);">{{ entry.label }}</span>
       <span
        v-if="entry.file.is_public === false"
        class="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-1 shrink-0"
       >
        <Icon icon="solar:lock-bold" class="w-3 h-3" />
        Login
       </span>
      </div>
      <span class="text-[10px] block mt-0.5" style="color: var(--color-ink-2);">{{ formatSize(entry.file.file_size) }}{{ entry.extra }}</span>
     </div>
    </div>

    <div v-if="isLockedForGuest(entry.file)" class="pt-2 border-t flex items-center justify-between gap-2" style="border-color: var(--color-rule);">
     <span class="text-[10px] text-amber-800 font-medium">Akses terbatas. Wajib login.</span>
     <Link
      :href="route('login')"
      class="px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors"
      style="background-color: var(--color-accent); color: var(--color-accent-ink);"
     >
      Masuk
     </Link>
    </div>

    <div v-else class="grid grid-cols-2 gap-2 pt-2 border-t" style="border-color: var(--color-rule);">
     <a :href="route('portal.preview', { slug: kajian.slug, file_uuid: entry.file.uuid })" target="_blank" class="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors" style="background-color: var(--color-paper); color: var(--color-accent); border: 1px solid var(--color-rule);">
      <Icon icon="solar:eye-bold" class="w-4 h-4" /><span>Baca</span>
     </a>
     <button @click="triggerDownload(entry.file)" class="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors" style="background-color: var(--color-accent); color: var(--color-accent-ink);">
      <Icon icon="solar:download-bold" class="w-4 h-4" /><span>Unduh</span>
     </button>
    </div>
   </div>

   <div v-if="!filePdf && !fileRingkasanEksekutif && !filePresentasi" class="flex items-center gap-2.5 p-3 rounded-lg" style="background-color: var(--color-paper-2);">
    <Icon icon="solar:info-circle-bold" class="w-4 h-4 shrink-0" style="color: var(--color-ink-2);" />
    <span class="text-[11px]" style="color: var(--color-ink-2);">Laporan, ringkasan eksekutif, dan presentasi belum tersedia.</span>
   </div>
  </div>
 </template>
 </div>

 <!-- Sitasi (APA) -->
 <div class="p-6 rounded-xl space-y-3" style="background-color: var(--color-paper); border: 1px solid var(--color-rule);">
  <h4 class="font-semibold text-sm pb-3" style="color: var(--color-ink); border-bottom: 1px solid var(--color-rule);">Sitasi (Format APA)</h4>
  <p class="text-[11px] leading-relaxed p-3 rounded-lg" style="background-color: var(--color-paper-2); color: var(--color-ink-2); border: 1px solid var(--color-rule);">
   {{ apaCitation }}
  </p>
  <button
   type="button"
   @click="copyCitation"
   class="w-full py-2 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
   style="background-color: var(--color-accent); color: var(--color-accent-ink);"
  >
   <Icon icon="solar:copy-bold" class="w-4 h-4" />
   Salin Sitasi APA
  </button>
 </div>

 <!-- Share Platform -->
 <div class="p-6 rounded-xl space-y-4" style="background-color: var(--color-paper); border: 1px solid var(--color-rule);">
 <h4 class="font-semibold text-sm pb-3" style="color: var(--color-ink); border-bottom: 1px solid var(--color-rule);">Bagikan Dokumen</h4>
 <div class="flex items-center gap-3">
 <button @click="shareLink('whatsapp')" class="p-3 rounded-xl transition-colors flex-1 flex justify-center" style="background-color: var(--color-paper-2); color: var(--color-accent);" title="WhatsApp">
 <Icon icon="solar:phone-calling-rounded-bold" class="w-5 h-5" />
 </button>
 <button @click="shareLink('facebook')" class="p-3 rounded-xl transition-colors flex-1 flex justify-center" style="background-color: var(--color-paper-2); color: var(--color-accent);" title="Facebook">
 <Icon icon="solar:share-circle-bold" class="w-5 h-5" />
 </button>
 <button @click="shareLink('twitter')" class="p-3 rounded-xl transition-colors flex-1 flex justify-center" style="background-color: var(--color-paper-2); color: var(--color-accent);" title="Twitter">
 <Icon icon="solar:globus-bold" class="w-5 h-5" />
 </button>
 <button @click="shareLink('copy')" class="p-3 rounded-xl transition-colors flex-1 flex justify-center" style="background-color: var(--color-paper-2); color: var(--color-ink-2);" title="Copy Link">
 <Icon icon="solar:copy-bold" class="w-5 h-5" />
 </button>
 </div>
 </div>

 <!-- Related items -->
 <div class="space-y-4">
 <h4 class="font-semibold text-sm pb-2" style="color: var(--color-ink); border-bottom: 1px solid var(--color-rule);">Rekomendasi Terkait</h4>
 <div v-if="relatedKajians.length === 0" class="text-xs" style="color: var(--color-ink-2);">
 Tidak ada kajian sejenis yang ditemukan.
 </div>
 <div v-for="rel in relatedKajians" :key="rel.id" class="p-4 rounded-xl transition-shadow flex items-start gap-3" style="background-color: var(--color-paper); border: 1px solid var(--color-rule);">
 <div class="p-2 rounded-sm shrink-0" style="background-color: var(--color-paper-2); color: var(--color-accent);">
 <Icon icon="solar:document-bold" class="w-5 h-5" />
 </div>
 <div class="min-w-0">
 <h5 class="text-xs font-semibold line-clamp-2 hover:underline" style="color: var(--color-ink);">
 <Link :href="route('portal.detail', rel.slug)">{{ rel.judul }}</Link>
 </h5>
 <span class="text-[9px] mt-1 block" style="color: var(--color-ink-2);">{{ rel.tahun?.tahun }} • {{ rel.bidang?.nama }}</span>
 </div>
 </div>
 </div>
 </div>
 </div>
 </div>
 </FrontendLayout>
</template>
