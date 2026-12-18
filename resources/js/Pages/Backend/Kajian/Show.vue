<script setup>
import { computed, ref } from 'vue';
import { Head, Link, router, useForm, usePage } from '@inertiajs/vue3';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import ConfirmModal from '@/Components/ConfirmModal.vue';
import { useToast } from 'vue-toastification';

const toast = useToast();

const props = defineProps({
 kajian: Object,
 publishMissing: { type: Array, default: () => [] },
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

const page = usePage();
const roles = computed(() => page.props.auth.roles || []);
const isAdmin = computed(() => roles.value.some(r => ['superadmin', 'admin'].includes(r)));

const getFile = (type) => {
 if (!props.kajian.files) return null;
 return props.kajian.files.find(f => f.tipe === type);
};

const filePdf = computed(() => getFile('pdf'));
const fileRingkasanEksekutif = computed(() => getFile('ringkasan_eksekutif'));
const filePresentasi = computed(() => getFile('presentasi'));
const fileCover = computed(() => getFile('cover'));
const hasAnyFiles = computed(() => filePdf.value || fileRingkasanEksekutif.value || filePresentasi.value || fileCover.value);

const getFileUrl = (file) => {
 if (!file) return null;
 return file.file_url || `/storage/${file.file_path}`;
};

const getGalleryUrl = (item) => {
 if (!item) return null;
 return item.file_url || `/storage/${item.file_path}`;
};

const formatSize = (bytes) => {
 if (!bytes || isNaN(bytes)) return '-';
 const k = 1024;
 const sizes = ['Bytes', 'KB', 'MB', 'GB'];
 const i = Math.floor(Math.log(bytes) / Math.log(k));
 return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const formatDate = (value) => {
 if (!value) return '-';
 return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const getVersionDescription = (ver) => {
 if (!ver) return 'Update data kajian';
 if (ver.changes_summary && typeof ver.changes_summary === 'object') {
  return ver.changes_summary.description || 'Update data kajian';
 }
 if (typeof ver.changes_summary === 'string') {
  try {
   const parsed = JSON.parse(ver.changes_summary);
   return parsed.description || ver.changes_summary;
  } catch {
   return ver.changes_summary;
  }
 }
 return ver.description || 'Update data kajian';
};

// Confirm Modal
const showConfirmModal = ref(false);
const confirmModalConfig = ref({
 title: '',
 message: '',
 confirmText: '',
 type: 'danger',
 onConfirm: () => {}
});

const openConfirm = (title, message, confirmText, type, onConfirm) => {
 confirmModalConfig.value = { title, message, confirmText, type, onConfirm };
 showConfirmModal.value = true;
};

// Review & Revision
const showRevisionModal = ref(false);
const revisionForm = useForm({
 review_note: '',
});

const submitReview = () => {
 openConfirm(
  'Ajukan untuk Review',
  'Kajian akan dikirim ke Admin Bapperida untuk diverifikasi sebelum dipublikasikan. Lanjutkan?',
  'Ya, Ajukan Review',
  'info',
  () => {
   router.post(route('kajian.submit-review', props.kajian.uuid), {}, {
    onSuccess: () => { showConfirmModal.value = false; },
    onError: () => toast.error('Gagal mengajukan review.')
   });
  }
 );
};

const sendRevision = () => {
 revisionForm.post(route('kajian.request-revision', props.kajian.uuid), {
  preserveScroll: true,
  onSuccess: () => {
   showRevisionModal.value = false;
   revisionForm.reset();
  },
 });
};

const publishKajian = () => {
 openConfirm(
  'Publikasikan Kajian',
  'Apakah Anda yakin ingin mempublikasikan kajian ini?',
  'Ya, Publikasikan',
  'success',
  () => {
   router.post(route('kajian.publish', props.kajian.uuid), {}, {
    onSuccess: () => { showConfirmModal.value = false; },
    onError: () => toast.error('Gagal mempublikasikan kajian.')
   });
  }
 );
};

const archiveKajian = () => {
 openConfirm(
  'Arsipkan Kajian',
  'Apakah Anda yakin ingin mengarsipkan kajian ini?',
  'Ya, Arsipkan',
  'warning',
  () => {
   router.post(route('kajian.archive', props.kajian.uuid), {}, {
    onSuccess: () => { showConfirmModal.value = false; },
    onError: () => toast.error('Gagal mengarsipkan kajian.')
   });
  }
 );
};

const toDraftKajian = () => {
 openConfirm(
  'Kembalikan ke Draft',
  'Apakah Anda yakin ingin mengembalikan status kajian ini ke draft?',
  'Ya, Set ke Draft',
  'warning',
  () => {
   router.post(route('kajian.draft', props.kajian.uuid), {}, {
    onSuccess: () => { showConfirmModal.value = false; },
    onError: () => toast.error('Gagal memproses.')
   });
  }
 );
};

const deleteKajian = () => {
 openConfirm(
  'Hapus Kajian',
  'Apakah Anda yakin ingin menghapus kajian ini? Tindakan ini tidak dapat dibatalkan.',
  'Ya, Hapus',
  'danger',
  () => {
   router.delete(route('kajian.destroy', props.kajian.uuid), {
    onSuccess: () => { showConfirmModal.value = false; },
    onError: () => toast.error('Gagal menghapus kajian.')
   });
  }
 );
};

// File Visibility Toggle
const toggleVisibility = (file) => {
 router.post(route('kajian.toggle-file-visibility', { uuid: props.kajian.uuid, fileId: file.id }), {}, {
  preserveScroll: true,
  onError: () => toast.error('Gagal mengubah akses berkas.'),
 });
};

// Tindak Lanjut Rekomendasi Kebijakan
const followUpForm = useForm({
 tindak_lanjut_status: props.kajian.tindak_lanjut_status || 'belum',
 tindak_lanjut_catatan: props.kajian.tindak_lanjut_catatan || '',
});

const saveFollowUp = () => {
 followUpForm.post(route('kajian.follow-up', props.kajian.uuid), {
  preserveScroll: true,
  onError: () => toast.error('Gagal menyimpan tindak lanjut rekomendasi.'),
 });
};

// Galeri Dokumentasi Kegiatan
const galleryInputRef = ref(null);
const galleryForm = useForm({
 file: null,
 caption: '',
});

const onGalleryFileChange = (e) => {
 const file = e.target.files?.[0];
 if (file) {
  galleryForm.file = file;
 }
};

const uploadGallery = () => {
 if (!galleryForm.file) {
  toast.warning('Pilih foto dokumentasi terlebih dahulu.');
  return;
 }
 galleryForm.post(route('kajian.upload-gallery', props.kajian.uuid), {
  preserveScroll: true,
  forceFormData: true,
  onSuccess: () => {
   galleryForm.reset();
   if (galleryInputRef.value) galleryInputRef.value.value = '';
  },
 });
};

const deleteGalleryItem = (item) => {
 openConfirm(
  'Hapus Foto Dokumentasi',
  'Apakah Anda yakin ingin menghapus foto dokumentasi ini?',
  'Ya, Hapus',
  'danger',
  () => {
   router.delete(route('kajian.delete-gallery', { uuid: props.kajian.uuid, galleryId: item.id }), {
    preserveScroll: true,
    onSuccess: () => { showConfirmModal.value = false; },
    onError: () => toast.error('Gagal menghapus foto.'),
   });
  }
 );
};

const previewImage = ref(null);
</script>

<template>
 <Head :title="kajian.judul" />
 
 <AuthenticatedLayout>
 <div class="space-y-6">
 <!-- Header bar with Breadcrumb -->
 <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 ">
 <div class="flex items-center gap-3">
 <Link :href="route('kajian.index')" class="p-2.5 bg-gray-50 dark:bg-gray-700 dark:text-gray-300 hover:bg-paper-2 hover:text-blue-600 rounded-sm transition-colors duration-150">
 <Icon icon="solar:arrow-left-outline" class="w-5 h-5" />
 </Link>
 <div>
 <span class="text-xs font-semibold text-blue-600 dark:text-blue-400 capitalize bg-paper-2 dark:bg-blue-900/30 px-2.5 py-1 rounded-full border border-blue-100 dark:border-blue-800">
 {{ kajian.jenis_kajian?.nama }}
 </span>
 <h3 class="text-lg font-bold text-gray-900 dark:text-white mt-2 max-w-2xl line-clamp-1" :title="kajian.judul">
 {{ kajian.judul }}
 </h3>
 </div>
 </div>

 <!-- Action group -->
 <div class="flex flex-wrap gap-2">
 <Link 
 :href="route('kajian.edit', kajian.uuid)"
 class="px-4 py-2.5 bg-gray-100 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-200 text-gray-700 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
 >
 <Icon icon="solar:pen-bold" class="w-4 h-4" />
 Edit
 </Link>

 <button 
 v-if="kajian.status === 'draft' && !isAdmin"
 @click="submitReview"
 :disabled="publishMissing.length > 0"
 class="px-4 py-2.5 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
 :title="publishMissing.length > 0 ? 'Lengkapi semua 6 tahapan dan berkas PDF terlebih dahulu' : 'Ajukan ke Admin untuk direview'"
 >
 <Icon icon="solar:plain-2-bold" class="w-4 h-4" />
 Ajukan Review
 </button>

 <button 
 v-if="['draft', 'review'].includes(kajian.status) && isAdmin"
 @click="showRevisionModal = true"
 class="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
 >
 <Icon icon="solar:chat-round-dots-bold" class="w-4 h-4" />
 Minta Revisi
 </button>

 <button 
 v-if="['draft', 'review'].includes(kajian.status) && isAdmin"
 @click="publishKajian"
 :disabled="publishMissing.length > 0"
 class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
 :title="publishMissing.length > 0 ? 'Lengkapi semua 6 tahapan dan berkas PDF terlebih dahulu' : 'Publikasikan kajian'"
 >
 <Icon icon="solar:check-square-bold" class="w-4 h-4" />
 Publish
 </button>

 <button 
 v-if="kajian.status === 'published' && isAdmin"
 @click="archiveKajian"
 class="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
 >
 <Icon icon="solar:archive-down-bold" class="w-4 h-4" />
 Arsipkan
 </button>

 <button 
 v-if="['published', 'archived', 'review'].includes(kajian.status)"
 @click="toDraftKajian"
 class="px-4 py-2.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2 border border-indigo-100 dark:border-indigo-800"
 >
 <Icon icon="solar:notes-bold" class="w-4 h-4" />
 Kembalikan ke Draft
 </button>

 <button 
 v-if="isAdmin"
 @click="deleteKajian"
 class="px-4 py-2.5 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 hover:bg-red-100 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2 border border-red-100 dark:border-red-900/50"
 >
 <Icon icon="solar:trash-bin-trash-bold" class="w-4 h-4" />
 Hapus
 </button>
 </div>
 </div>

 <!-- Review Note / Catatan Revisi Banner -->
 <div v-if="kajian.review_note" class="p-4 rounded-card border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 space-y-1.5">
  <div class="flex items-center justify-between gap-2">
   <div class="flex items-center gap-2 text-xs font-bold text-rose-900 dark:text-rose-200">
    <Icon icon="solar:danger-circle-bold" class="w-4 h-4 text-rose-600 shrink-0" />
    <span>Catatan Revisi dari Admin</span>
   </div>
   <span v-if="kajian.reviewer || kajian.reviewed_at" class="text-[11px] text-rose-700 dark:text-rose-300">
    {{ kajian.reviewer?.name || 'Admin' }} &bull; {{ formatDate(kajian.reviewed_at) }}
   </span>
  </div>
  <p class="text-xs text-rose-800 dark:text-rose-200 leading-relaxed whitespace-pre-line pl-6">
   {{ kajian.review_note }}
  </p>
 </div>

 <!-- Checklist syarat publikasi -->
 <div v-if="['draft', 'review'].includes(kajian.status) && publishMissing.length > 0" class="p-4 rounded-card border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 space-y-2">
  <div class="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
   <Icon icon="solar:shield-warning-bold" class="w-4 h-4 text-amber-600 shrink-0" />
   <span>Kajian belum memenuhi syarat publikasi ({{ publishMissing.length }} item belum lengkap):</span>
  </div>
  <ul class="list-disc list-inside text-[11px] text-amber-800 dark:text-amber-300 space-y-0.5 pl-1">
   <li v-for="(msg, i) in publishMissing" :key="i">{{ msg }}</li>
  </ul>
 </div>

 <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
 <!-- Left Grid: Kajian detail fields -->
 <div class="lg:col-span-2 space-y-6">
 <div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6">
 <div class="flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 pb-4">
 <h4 class="font-bold text-gray-800 dark:text-white">Rincian Dokumen</h4>
 <span 
 class="ml-auto px-2.5 py-0.5 rounded-full text-xs font-bold border capitalize"
 :class="{
 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800': kajian.status === 'published',
 'bg-paper-2 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800': kajian.status === 'draft',
 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800': kajian.status === 'review',
 'bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-950/30 dark:text-gray-400 dark:border-gray-800': kajian.status === 'archived',
 }"
 >
 Status: {{ kajian.status }}
 </span>
 </div>

 <!-- Metadata Table -->
 <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tahun Terbit</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ kajian.tahun?.tahun }}</span>
 </div>
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Bidang</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ kajian.bidang?.nama }}</span>
 </div>
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tanggal Mulai</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ formatDate(kajian.tanggal_mulai) }}</span>
 </div>
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tanggal Selesai</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ formatDate(kajian.tanggal_selesai || kajian.tanggal) }}</span>
 </div>
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Lokasi Kajian</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ kajian.lokasi || '-' }}</span>
 </div>
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Penanggung Jawab</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ kajian.penanggung_jawab || '-' }}</span>
 </div>
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Koordinator</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ kajian.koordinator || '-' }}</span>
 </div>
 <div>
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Mitra Kerja</span>
 <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block">{{ kajian.mitra || '-' }}</span>
 </div>
 </div>

 <!-- Tim Pelaksana -->
 <div v-if="Array.isArray(kajian.tim) && kajian.tim.length > 0" class="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tim Pelaksana</span>
 <div class="flex flex-wrap gap-2">
 <span v-for="(member, idx) in kajian.tim" :key="idx" class="text-xs font-medium px-3 py-1 rounded-full border" style="background-color: var(--color-paper-2); color: var(--color-ink); border-color: var(--color-rule);">
 {{ formatMember(member) }}
 </span>
 </div>
 </div>

 <!-- Abstract / Summary -->
 <div v-if="kajian.ringkasan" class="space-y-2 pt-4 border-t border-gray-100 dark:border-gray-700">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Ringkasan Eksekutif (Abstrak)</span>
 <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-light whitespace-pre-line">
 {{ kajian.ringkasan }}
 </p>
 </div>

 <!-- Research parameters -->
 <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100 dark:border-gray-700">
 <div v-if="kajian.tujuan" class="space-y-1">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Tujuan Kajian</span>
 <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{{ kajian.tujuan }}</p>
 </div>
 <div v-if="kajian.latar_belakang" class="space-y-1">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Latar Belakang Singkat</span>
 <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{{ kajian.latar_belakang }}</p>
 </div>
 <div v-if="kajian.metodologi" class="space-y-1 md:col-span-2">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Metodologi Kajian</span>
 <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{{ kajian.metodologi }}</p>
 </div>
 </div>

 <!-- Results/Conclusion -->
 <div class="grid grid-cols-1 gap-6 pt-4 border-t border-gray-100 dark:border-gray-700">
 <div v-if="kajian.temuan" class="space-y-1">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Hasil Utama / Temuan</span>
 <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{{ kajian.temuan }}</p>
 </div>
 <div v-if="kajian.rekomendasi" class="space-y-1">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Rekomendasi Kebijakan</span>
 <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{{ kajian.rekomendasi }}</p>
 </div>
 <div v-if="kajian.implikasi" class="space-y-1">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Implikasi terhadap Pembangunan Daerah</span>
 <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{{ kajian.implikasi }}</p>
 </div>
 </div>

 <!-- Keywords tags -->
 <div v-if="kajian.keywords && kajian.keywords.length > 0" class="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2">
 <span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Kata Kunci</span>
 <div class="flex flex-wrap gap-2">
 <span 
 v-for="kw in kajian.keywords" 
 :key="kw.id"
 class="text-xs bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium px-3 py-1 rounded-sm border border-gray-100 dark:border-gray-600"
 >
 {{ kw.nama }}
 </span>
 </div>
 </div>

 <!-- System Metadata -->
 <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-[11px] text-gray-500">
  <div>
   <span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold">Tanggal Upload</span>
   <span class="font-medium text-gray-700 dark:text-gray-300">{{ formatDate(kajian.created_at) }}</span>
  </div>
  <div>
   <span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold">Admin Pengunggah</span>
   <span class="font-medium text-gray-700 dark:text-gray-300">{{ kajian.creator?.name || '-' }}</span>
  </div>
  <div>
   <span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold">Dilihat</span>
   <span class="font-medium text-gray-700 dark:text-gray-300">{{ kajian.view_count || 0 }} kali</span>
  </div>
  <div>
   <span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold">Diunduh</span>
   <span class="font-medium text-gray-700 dark:text-gray-300">{{ kajian.download_count || 0 }} kali</span>
  </div>
 </div>
 </div>

 <!-- Pelacak Tindak Lanjut Rekomendasi Kebijakan -->
 <div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-4">
  <div class="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
   <div>
    <h4 class="font-bold text-gray-800 dark:text-white text-sm">Pelacak Tindak Lanjut Rekomendasi</h4>
    <p class="text-[11px] text-gray-500 mt-0.5">Catat progres adopsi rekomendasi kajian dalam kebijakan daerah.</p>
   </div>
   <span
    class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border capitalize"
    :class="{
     'bg-emerald-50 text-emerald-700 border-emerald-200': followUpForm.tindak_lanjut_status === 'diadopsi',
     'bg-amber-50 text-amber-700 border-amber-200': followUpForm.tindak_lanjut_status === 'proses',
     'bg-gray-50 text-gray-600 border-gray-200': followUpForm.tindak_lanjut_status === 'belum',
    }"
   >
    {{ followUpForm.tindak_lanjut_status === 'diadopsi' ? 'Diadopsi' : (followUpForm.tindak_lanjut_status === 'proses' ? 'Dalam Proses' : 'Belum Ditindaklanjuti') }}
   </span>
  </div>

  <form @submit.prevent="saveFollowUp" class="space-y-3">
   <div>
    <label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Status Tindak Lanjut</label>
    <div class="flex flex-wrap gap-2">
     <button
      type="button"
      v-for="opt in [
       { val: 'belum', label: 'Belum' },
       { val: 'proses', label: 'Dalam Proses' },
       { val: 'diadopsi', label: 'Diadopsi Kebijakan' },
      ]"
      :key="opt.val"
      @click="followUpForm.tindak_lanjut_status = opt.val"
      class="px-3 py-1.5 rounded-sm text-xs font-semibold border transition-colors"
      :class="followUpForm.tindak_lanjut_status === opt.val ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700'"
     >
      {{ opt.label }}
     </button>
    </div>
   </div>

   <div>
    <label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Catatan / Bukti Tindak Lanjut</label>
    <textarea
     v-model="followUpForm.tindak_lanjut_catatan"
     rows="3"
     placeholder="Contoh: Sudah masuk rencana aksi RPJMD atau Perwali Nomor..."
     class="w-full text-xs rounded-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"
    ></textarea>
   </div>

   <div class="flex justify-end">
    <button
     type="submit"
     :disabled="followUpForm.processing"
     class="px-4 py-2 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 text-white text-xs font-bold rounded-sm transition-colors"
    >
     {{ followUpForm.processing ? 'Menyimpan...' : 'Simpan Tindak Lanjut' }}
    </button>
   </div>
  </form>
 </div>

 <!-- Galeri Dokumentasi Kegiatan -->
 <div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-5">
  <div class="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
   <div>
    <h4 class="font-bold text-gray-800 dark:text-white text-sm">Galeri Dokumentasi Kegiatan</h4>
    <p class="text-[11px] text-gray-500 mt-0.5">Unggah foto FGD, survei lapangan, atau ekspose hasil kajian (maks. 5 MB/foto).</p>
   </div>
   <span class="text-[11px] font-semibold text-gray-500">{{ (kajian.galleries || []).length }} Foto</span>
  </div>

  <!-- Upload Form -->
  <form @submit.prevent="uploadGallery" class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-gray-50 dark:bg-gray-900/40 p-4 rounded-md border border-gray-100 dark:border-gray-700">
   <div class="md:col-span-5">
    <label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">Pilih Foto (JPG/PNG/WEBP)</label>
    <input
     ref="galleryInputRef"
     type="file"
     accept="image/jpeg,image/png,image/jpg,image/webp"
     @change="onGalleryFileChange"
     class="w-full text-xs text-gray-600 dark:text-gray-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-gray-900 file:text-white hover:file:bg-gray-800"
    />
   </div>
   <div class="md:col-span-5">
    <label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1">Keterangan Foto</label>
    <input
     type="text"
     v-model="galleryForm.caption"
     placeholder="Contoh: FGD bersama OPD terkait"
     class="w-full text-xs rounded-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"
    />
   </div>
   <div class="md:col-span-2">
    <button
     type="submit"
     :disabled="galleryForm.processing"
     class="w-full px-3 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-sm transition-colors inline-flex items-center justify-center gap-1"
    >
     <Icon icon="solar:upload-minimalistic-bold" class="w-4 h-4" />
     Unggah
    </button>
   </div>
  </form>

  <!-- Gallery Grid -->
  <div v-if="!kajian.galleries || kajian.galleries.length === 0" class="text-center py-8 text-xs text-gray-400">
   Belum ada foto dokumentasi kegiatan yang diunggah.
  </div>
  <div v-else class="grid grid-cols-2 sm:grid-cols-3 gap-4">
   <div
    v-for="item in kajian.galleries"
    :key="item.id"
    class="group border border-gray-100 dark:border-gray-700 rounded-md overflow-hidden bg-white dark:bg-gray-900"
   >
    <div class="aspect-[4/3] bg-gray-100 dark:bg-gray-800 relative overflow-hidden cursor-pointer" @click="previewImage = item">
     <img :src="getGalleryUrl(item)" :alt="item.caption || 'Dokumentasi'" class="w-full h-full object-cover" />
     <button
      type="button"
      @click.stop="deleteGalleryItem(item)"
      class="absolute top-2 right-2 p-1.5 bg-white/90 hover:bg-red-600 text-red-600 hover:text-white rounded-sm shadow-sm transition-colors opacity-0 group-hover:opacity-100"
      title="Hapus Foto"
     >
      <Icon icon="solar:trash-bin-trash-bold" class="w-3.5 h-3.5" />
     </button>
    </div>
    <div class="p-2.5">
     <p class="text-[11px] text-gray-600 dark:text-gray-300 line-clamp-2">{{ item.caption || 'Dokumentasi kegiatan' }}</p>
    </div>
   </div>
  </div>
 </div>
 </div>

 <!-- Right Grid: Files and version history -->
 <div class="space-y-6">
 <div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-6">
 <h4 class="font-bold text-gray-800 dark:text-white text-sm border-b border-gray-50 dark:border-gray-700 pb-3">Cover & Lampiran Berkas</h4>
 
 <div v-if="!hasAnyFiles" class="text-center py-8">
  <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
   <Icon icon="solar:folder-open-bold-duotone" class="w-8 h-8 text-gray-400 dark:text-gray-500" />
  </div>
  <p class="text-xs font-semibold text-gray-400">Belum ada berkas</p>
  <p class="text-[10px] text-gray-300 dark:text-gray-600 mt-1">Dokumen cover, laporan, ringkasan eksekutif, dan presentasi belum tersedia.</p>
 </div>

 <template v-else>
  <div class="aspect-[4/3] bg-gray-100 dark:bg-gray-900 rounded-card overflow-hidden border border-gray-200 dark:border-gray-700 relative flex items-center justify-center">
   <img 
    v-if="fileCover" 
    :src="getFileUrl(fileCover)" 
    alt="Cover"
    class="w-full h-full object-cover" 
   />
   <div v-else class="text-center p-6 text-gray-300">
    <Icon icon="solar:gallery-bold" class="w-12 h-12 mx-auto mb-2" />
    <span class="text-xs">Tidak ada cover</span>
   </div>
  </div>

  <div class="space-y-3">
   <div v-for="entry in [
    { file: filePdf, label: 'Laporan Lengkap', icon: 'solar:file-text-bold', box: 'bg-red-50 text-red-500', extra: ' • PDF' },
    { file: fileRingkasanEksekutif, label: 'Ringkasan Eksekutif', icon: 'solar:document-text-bold', box: 'bg-emerald-50 text-emerald-500', extra: '' },
    { file: filePresentasi, label: 'Bahan Presentasi / Slide', icon: 'solar:play-bold', box: 'bg-amber-50 text-amber-500', extra: '' },
   ].filter(e => e.file)" :key="entry.file.id" class="p-3 border border-gray-100 dark:border-gray-700 rounded-sm space-y-2">
    <a 
     :href="getFileUrl(entry.file)" 
     target="_blank"
     class="w-full flex items-center gap-3 hover:opacity-80 transition-opacity"
    >
     <div :class="['p-2 rounded-sm shrink-0', entry.box]">
      <Icon :icon="entry.icon" class="w-5 h-5" />
     </div>
     <div class="min-w-0 flex-1">
      <span class="block text-xs font-bold text-gray-800 dark:text-gray-200 truncate">{{ entry.label }}</span>
      <span class="text-[10px] text-gray-400 block mt-0.5">{{ formatSize(entry.file.file_size) }}{{ entry.extra }}</span>
     </div>
     <Icon icon="solar:download-bold" class="w-4 h-4 text-gray-400" />
    </a>
    <div class="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
     <span
      class="text-[10px] font-bold inline-flex items-center gap-1"
      :class="entry.file.is_public === false ? 'text-amber-700 dark:text-amber-400' : 'text-emerald-700 dark:text-emerald-400'"
     >
      <Icon :icon="entry.file.is_public === false ? 'solar:lock-bold' : 'solar:globus-bold'" class="w-3.5 h-3.5" />
      {{ entry.file.is_public === false ? 'Terbatas (Wajib Login)' : 'Publik (Terbuka)' }}
     </span>
     <button
      type="button"
      @click="toggleVisibility(entry.file)"
      class="text-[10px] font-semibold px-2 py-1 rounded-sm border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
     >
      Ubah ke {{ entry.file.is_public === false ? 'Publik' : 'Terbatas' }}
     </button>
    </div>
   </div>

   <div v-if="!filePdf && !fileRingkasanEksekutif && !filePresentasi" class="flex items-center gap-2.5 p-3 rounded-lg bg-gray-50 dark:bg-gray-900">
    <Icon icon="solar:info-circle-bold" class="w-4 h-4 shrink-0 text-gray-400" />
    <span class="text-[11px] text-gray-400">Laporan, ringkasan eksekutif, dan presentasi belum tersedia.</span>
   </div>
  </div>
 </template>
 </div>

 <!-- Version Control snaps -->
 <div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-6">
 <h4 class="font-bold text-gray-800 dark:text-white text-sm border-b border-gray-50 dark:border-gray-700 pb-3 flex items-center justify-between">
 <span>Riwayat Versi</span>
 <span class="bg-paper-2 text-blue-600 dark:bg-blue-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full">v{{ kajian.version }}</span>
 </h4>

 <div class="space-y-4 max-h-[300px] overflow-y-auto">
 <div v-if="!kajian.versions || kajian.versions.length === 0" class="text-center text-xs text-gray-400 py-6">
 Belum ada riwayat perubahan terekam.
 </div>
 <div 
 v-for="ver in kajian.versions" 
 :key="ver.id"
 class="relative pl-5 border-l-2 border-gray-100 dark:border-gray-700 pb-4 last:pb-0"
 >
 <div class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-paper-20"></div>
 <div class="flex items-center justify-between">
 <span class="text-[10px] font-bold text-blue-600 bg-paper-2 dark:bg-blue-900/30 px-2 py-0.5 rounded">
 Versi {{ ver.version_number }}
 </span>
 <span class="text-[9px] text-gray-400">{{ new Date(ver.created_at).toLocaleDateString('id-ID') }}</span>
 </div>
 <p class="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium leading-relaxed">
 {{ getVersionDescription(ver) }}
 </p>
 <span class="text-[9px] text-gray-400 mt-1 block">Oleh: {{ ver.creator?.name || 'Sistem' }}</span>
 </div>
 </div>
 </div>
 </div>
 </div>

 <!-- Modal Minta Revisi -->
 <div v-if="showRevisionModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" @click.self="showRevisionModal = false">
  <div class="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 max-w-md w-full p-6 space-y-4">
   <div class="flex items-center justify-between">
    <h4 class="font-bold text-gray-900 dark:text-white text-sm">Minta Revisi Kajian</h4>
    <button type="button" @click="showRevisionModal = false" class="text-gray-400 hover:text-gray-600">
     <Icon icon="solar:close-circle-bold" class="w-5 h-5" />
    </button>
   </div>
   <p class="text-xs text-gray-500">
    Kajian akan dikembalikan ke status draft dan pengunggah akan menerima notifikasi berisi catatan Anda.
   </p>
   <form @submit.prevent="sendRevision" class="space-y-3">
    <div>
     <label class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Catatan Revisi</label>
     <textarea
      v-model="revisionForm.review_note"
      rows="4"
      required
      placeholder="Jelaskan bagian mana yang perlu diperbaiki..."
      class="w-full text-xs rounded-sm border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"
     ></textarea>
     <p v-if="revisionForm.errors.review_note" class="text-[11px] text-red-600 mt-1">{{ revisionForm.errors.review_note }}</p>
    </div>
    <div class="flex justify-end gap-2 pt-2">
     <button type="button" @click="showRevisionModal = false" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-sm">
      Batal
     </button>
     <button type="submit" :disabled="revisionForm.processing" class="px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold rounded-sm">
      {{ revisionForm.processing ? 'Mengirim...' : 'Kirim Catatan Revisi' }}
     </button>
    </div>
   </form>
  </div>
 </div>

 <!-- Lightbox Foto Galeri -->
 <div v-if="previewImage" class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" @click.self="previewImage = null">
  <div class="max-w-3xl w-full bg-white dark:bg-gray-900 rounded-md overflow-hidden">
   <img :src="getGalleryUrl(previewImage)" :alt="previewImage.caption || 'Dokumentasi'" class="w-full max-h-[75vh] object-contain bg-black" />
   <div class="p-4 flex items-center justify-between gap-4">
    <p class="text-xs text-gray-700 dark:text-gray-200">{{ previewImage.caption || 'Dokumentasi kegiatan' }}</p>
    <button type="button" @click="previewImage = null" class="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold rounded-sm">
     Tutup
    </button>
   </div>
  </div>
 </div>

 <ConfirmModal 
 :show="showConfirmModal"
 :title="confirmModalConfig.title"
 :message="confirmModalConfig.message"
 :confirm-text="confirmModalConfig.confirmText"
 :type="confirmModalConfig.type"
 @confirm="confirmModalConfig.onConfirm"
 @cancel="showConfirmModal = false"
 />
 </div>
 </AuthenticatedLayout>
</template>
