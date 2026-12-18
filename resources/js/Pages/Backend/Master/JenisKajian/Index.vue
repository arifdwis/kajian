<script setup>
import { ref } from 'vue';
import { Head, Link, useForm, router } from '@inertiajs/vue3';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import Pagination from '@/Components/Pagination.vue';
import ConfirmModal from '@/Components/ConfirmModal.vue';
import { useToast } from 'vue-toastification';

const toast = useToast();

const props = defineProps({
 jenisKajians: Object,
 filters: Object,
});

const search = ref(props.filters.search || '');
const showModal = ref(false);
const isEdit = ref(false);
const currentId = ref(null);

const form = useForm({ nama: '' });

const handleSearch = () => {
 router.get(route('master.jenis-kajian.index'), { search: search.value }, {
  preserveState: true,
  preserveScroll: true,
 });
};

const clearSearch = () => {
 search.value = '';
 handleSearch();
};

const openCreateModal = () => {
 isEdit.value = false;
 form.reset();
 form.clearErrors();
 showModal.value = true;
};

const openEditModal = (jenis) => {
 isEdit.value = true;
 currentId.value = jenis.id;
 form.nama = jenis.nama;
 form.clearErrors();
 showModal.value = true;
};

const closeModal = () => {
 showModal.value = false;
 form.reset();
};

const submit = () => {
 if (isEdit.value) {
  form.put(route('master.jenis-kajian.update', currentId.value), {
   onSuccess: () => closeModal(),
   onError: (errors) => Object.values(errors).forEach(err => toast.error(err))
  });
 } else {
  form.post(route('master.jenis-kajian.store'), {
   onSuccess: () => closeModal(),
   onError: (errors) => Object.values(errors).forEach(err => toast.error(err))
  });
 }
};

const showConfirmDelete = ref(false);
const deleteTargetId = ref(null);

const confirmDeleteJenis = (id) => {
 deleteTargetId.value = id;
 showConfirmDelete.value = true;
};

const executeDeleteJenis = () => {
 router.delete(route('master.jenis-kajian.destroy', deleteTargetId.value), {
  onSuccess: () => { showConfirmDelete.value = false; },
  onError: () => toast.error('Gagal menghapus jenis kajian.')
 });
};
</script>

<template>
 <Head title="Master Jenis Kajian" />

 <AuthenticatedLayout>
  <div class="space-y-4 w-full">
   <!-- Header + Breadcrumb -->
   <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <div>
     <nav class="flex items-center gap-1.5 text-[11px] text-gray-400 mb-1">
      <Link :href="route('dashboard')" class="hover:text-emerald-700">Dashboard</Link>
      <span>/</span>
      <span>Master Data</span>
      <span>/</span>
      <span class="text-gray-700 dark:text-gray-200 font-semibold">Jenis Kajian</span>
     </nav>
     <h3 class="text-lg font-bold text-gray-900 dark:text-white leading-tight">Master Jenis Kajian</h3>
     <p class="text-xs text-gray-500 mt-0.5">Kelola jenis atau kategori klasifikasi dokumen hasil kajian &amp; riset daerah.</p>
    </div>
    <button
     @click="openCreateModal"
     class="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-ink font-semibold rounded-lg transition-colors text-xs shrink-0 shadow-sm hover:opacity-95"
    >
     <Icon icon="solar:add-circle-bold" class="w-4 h-4" />
     Tambah Jenis
    </button>
   </div>

   <!-- Compact KPI Summary Strip -->
   <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between">
     <div>
      <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Total Jenis Kajian</p>
      <p class="text-xl font-bold text-gray-900 dark:text-white tabular-nums mt-0.5">{{ jenisKajians.total }}</p>
     </div>
     <div class="p-2 rounded-lg bg-[#EEF2EC] dark:bg-gray-800" style="color: var(--color-accent);">
      <Icon icon="solar:layers-bold-duotone" class="w-5 h-5" />
     </div>
    </div>
    <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between">
     <div>
      <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Ditampilkan</p>
      <p class="text-xl font-bold text-emerald-600 tabular-nums mt-0.5">{{ jenisKajians.data.length }}</p>
     </div>
     <div class="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600">
      <Icon icon="solar:list-check-bold-duotone" class="w-5 h-5" />
     </div>
    </div>
    <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between">
     <div>
      <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Halaman Aktif</p>
      <p class="text-xl font-bold text-blue-600 tabular-nums mt-0.5">{{ jenisKajians.current_page || 1 }} / {{ jenisKajians.last_page || 1 }}</p>
     </div>
     <div class="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600">
      <Icon icon="solar:document-bold-duotone" class="w-5 h-5" />
     </div>
    </div>
   </div>

   <!-- Toolbar & Dense Table -->
   <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 shadow-sm overflow-hidden">
    <div class="px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
     <div class="relative w-full sm:max-w-xs">
      <Icon icon="solar:magnifer-linear" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
      <input
       type="text"
       v-model="search"
       @keyup.enter="handleSearch"
       placeholder="Cari jenis kajian lalu Enter..."
       class="w-full text-xs pl-9 pr-8 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
      />
      <button v-if="search" @click="clearSearch" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs">&times;</button>
     </div>
     <div class="text-[11px] text-gray-500">
      Menampilkan <strong class="text-gray-700 dark:text-gray-200">{{ jenisKajians.from || 0 }}–{{ jenisKajians.to || 0 }}</strong> dari <strong class="text-gray-700 dark:text-gray-200">{{ jenisKajians.total }}</strong> data
     </div>
    </div>

    <div class="overflow-x-auto">
     <table class="w-full text-left text-xs">
      <thead class="bg-gray-50 dark:bg-gray-800/60 text-gray-500 text-[10px] font-bold uppercase tracking-wider border-b border-gray-200/80 dark:border-gray-700">
       <tr>
        <th class="px-4 py-2.5 w-12 text-center">#</th>
        <th class="px-4 py-2.5">Nama Jenis</th>
        <th class="px-4 py-2.5">Slug Referensi</th>
        <th class="px-4 py-2.5 text-right w-28">Aksi</th>
       </tr>
      </thead>
      <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
       <tr v-if="jenisKajians.data.length === 0">
        <td colspan="4" class="px-4 py-8 text-center text-gray-400">
         Tidak ada data jenis kajian ditemukan.
        </td>
       </tr>
       <tr v-for="(item, idx) in jenisKajians.data" :key="item.id" class="hover:bg-[#F7F9F6] dark:hover:bg-gray-800/50 transition-colors">
        <td class="px-4 py-2.5 text-center font-mono text-gray-400 tabular-nums">
         {{ (jenisKajians.from || 1) + idx }}
        </td>
        <td class="px-4 py-2.5 font-semibold text-gray-900 dark:text-white">
         {{ item.nama }}
        </td>
        <td class="px-4 py-2.5">
         <span class="inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700">
          {{ item.slug }}
         </span>
        </td>
        <td class="px-4 py-2.5 text-right">
         <div class="inline-flex items-center gap-1.5">
          <button @click="openEditModal(item)" class="p-1.5 bg-gray-100 hover:bg-amber-50 text-gray-600 hover:text-amber-600 dark:bg-gray-800 dark:text-gray-300 rounded transition-colors" title="Edit">
           <Icon icon="solar:pen-bold" class="w-3.5 h-3.5" />
          </button>
          <button @click="confirmDeleteJenis(item.id)" class="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors" title="Hapus">
           <Icon icon="solar:trash-bin-trash-bold" class="w-3.5 h-3.5" />
          </button>
         </div>
        </td>
       </tr>
      </tbody>
     </table>
    </div>

    <div class="px-4 py-3 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2 bg-gray-50/40 dark:bg-gray-900">
     <p class="text-[11px] text-gray-400">Gunakan tombol Tambah Jenis untuk menambah kategori baru.</p>
     <Pagination :links="jenisKajians.links" />
    </div>
   </div>

   <!-- Modal -->
   <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="closeModal"></div>
    <div class="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-5 space-y-4">
     <div class="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3">
      <h4 class="font-bold text-sm text-gray-900 dark:text-white">{{ isEdit ? 'Edit Jenis Kajian' : 'Tambah Jenis Kajian' }}</h4>
      <button @click="closeModal" class="text-gray-400 hover:text-gray-600"><Icon icon="solar:close-square-linear" class="w-5 h-5" /></button>
     </div>
     <form @submit.prevent="submit" class="space-y-4">
      <div>
       <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Nama Jenis <span class="text-red-500">*</span></label>
       <input type="text" v-model="form.nama" required placeholder="Contoh: Kajian Kebijakan / Policy Brief" class="w-full text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white px-3.5 py-2" />
      </div>
      <div class="flex justify-end gap-2 border-t border-gray-100 dark:border-gray-800 pt-3">
       <button type="button" @click="closeModal" class="px-3.5 py-1.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-md">Batal</button>
       <button type="submit" :disabled="form.processing" class="px-4 py-1.5 bg-accent text-accent-ink text-xs font-bold rounded-md">Simpan</button>
      </div>
     </form>
    </div>
   </div>

   <ConfirmModal :show="showConfirmDelete" title="Hapus Jenis Kajian" message="Apakah Anda yakin ingin menghapus jenis kajian ini? Tindakan ini tidak dapat dibatalkan." confirm-text="Ya, Hapus" cancel-text="Batal" type="danger" @confirm="executeDeleteJenis" @cancel="showConfirmDelete = false" />
  </div>
 </AuthenticatedLayout>
</template>
