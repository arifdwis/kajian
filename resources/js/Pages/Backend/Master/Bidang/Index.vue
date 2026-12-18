<script setup>
import { ref } from 'vue';
import { Head, Link, useForm, router } from '@inertiajs/vue3';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import Pagination from '@/Components/Pagination.vue';
import ConfirmModal from '@/Components/ConfirmModal.vue';
import { useToast } from 'vue-toastification';

const toast = useToast();

const props = defineProps({
 bidangs: Object,
 filters: Object,
});

const search = ref(props.filters.search || '');
const showModal = ref(false);
const isEdit = ref(false);
const currentId = ref(null);

const form = useForm({ nama: '' });

const handleSearch = () => {
 router.get(route('master.bidang.index'), { search: search.value }, { preserveState: true, preserveScroll: true });
};

const clearSearch = () => { search.value = ''; handleSearch(); };
const openCreateModal = () => { isEdit.value = false; form.reset(); form.clearErrors(); showModal.value = true; };
const openEditModal = (b) => { isEdit.value = true; currentId.value = b.id; form.nama = b.nama; form.clearErrors(); showModal.value = true; };
const closeModal = () => { showModal.value = false; form.reset(); };

const submit = () => {
 if (isEdit.value) {
  form.put(route('master.bidang.update', currentId.value), {
   onSuccess: () => closeModal(),
   onError: (errors) => Object.values(errors).forEach(err => toast.error(err))
  });
 } else {
  form.post(route('master.bidang.store'), {
   onSuccess: () => closeModal(),
   onError: (errors) => Object.values(errors).forEach(err => toast.error(err))
  });
 }
};

const showConfirmDelete = ref(false);
const deleteTargetId = ref(null);
const confirmDeleteBidang = (id) => { deleteTargetId.value = id; showConfirmDelete.value = true; };
const executeDeleteBidang = () => {
 router.delete(route('master.bidang.destroy', deleteTargetId.value), {
  onSuccess: () => { showConfirmDelete.value = false; },
  onError: () => toast.error('Gagal menghapus bidang.')
 });
};
</script>

<template>
 <Head title="Master Bidang Kajian" />

 <AuthenticatedLayout>
  <div class="space-y-4 w-full">
   <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <div>
     <nav class="flex items-center gap-1.5 text-[11px] text-gray-400 mb-1">
      <Link :href="route('dashboard')" class="hover:text-emerald-700">Dashboard</Link>
      <span>/</span><span>Master Data</span><span>/</span>
      <span class="text-gray-700 dark:text-gray-200 font-semibold">Bidang Kajian</span>
     </nav>
     <h3 class="text-lg font-bold text-gray-900 dark:text-white leading-tight">Master Bidang Kajian</h3>
     <p class="text-xs text-gray-500 mt-0.5">Kelola rumpun bidang kajian dan unit pelaksana penelitian daerah.</p>
    </div>
    <button @click="openCreateModal" class="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-ink font-semibold rounded-lg text-xs shrink-0 shadow-sm hover:opacity-95">
     <Icon icon="solar:add-circle-bold" class="w-4 h-4" />Tambah Bidang
    </button>
   </div>

   <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between">
     <div><p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Total Bidang</p><p class="text-xl font-bold text-gray-900 dark:text-white tabular-nums mt-0.5">{{ bidangs.total }}</p></div>
     <div class="p-2 rounded-lg bg-[#EEF2EC] dark:bg-gray-800" style="color: var(--color-accent);"><Icon icon="solar:buildings-bold-duotone" class="w-5 h-5" /></div>
    </div>
    <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between">
     <div><p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Ditampilkan</p><p class="text-xl font-bold text-emerald-600 tabular-nums mt-0.5">{{ bidangs.data.length }}</p></div>
     <div class="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"><Icon icon="solar:list-check-bold-duotone" class="w-5 h-5" /></div>
    </div>
    <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between">
     <div><p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Halaman Aktif</p><p class="text-xl font-bold text-blue-600 tabular-nums mt-0.5">{{ bidangs.current_page || 1 }} / {{ bidangs.last_page || 1 }}</p></div>
     <div class="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600"><Icon icon="solar:document-bold-duotone" class="w-5 h-5" /></div>
    </div>
   </div>

   <div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 shadow-sm overflow-hidden">
    <div class="px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
     <div class="relative w-full sm:max-w-xs">
      <Icon icon="solar:magnifer-linear" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
      <input type="text" v-model="search" @keyup.enter="handleSearch" placeholder="Cari bidang lalu Enter..." class="w-full text-xs pl-9 pr-8 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white" />
      <button v-if="search" @click="clearSearch" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs">&times;</button>
     </div>
     <div class="text-[11px] text-gray-500">Menampilkan <strong class="text-gray-700 dark:text-gray-200">{{ bidangs.from || 0 }}–{{ bidangs.to || 0 }}</strong> dari <strong class="text-gray-700 dark:text-gray-200">{{ bidangs.total }}</strong> data</div>
    </div>
    <div class="overflow-x-auto">
     <table class="w-full text-left text-xs">
      <thead class="bg-gray-50 dark:bg-gray-800/60 text-gray-500 text-[10px] font-bold uppercase tracking-wider border-b border-gray-200/80 dark:border-gray-700">
       <tr><th class="px-4 py-2.5 w-12 text-center">#</th><th class="px-4 py-2.5">Nama Bidang</th><th class="px-4 py-2.5">Slug Referensi</th><th class="px-4 py-2.5 text-right w-28">Aksi</th></tr>
      </thead>
      <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
       <tr v-if="bidangs.data.length === 0"><td colspan="4" class="px-4 py-8 text-center text-gray-400">Tidak ada data bidang kajian ditemukan.</td></tr>
       <tr v-for="(item, idx) in bidangs.data" :key="item.id" class="hover:bg-[#F7F9F6] dark:hover:bg-gray-800/50 transition-colors">
        <td class="px-4 py-2.5 text-center font-mono text-gray-400 tabular-nums">{{ (bidangs.from || 1) + idx }}</td>
        <td class="px-4 py-2.5 font-semibold text-gray-900 dark:text-white">{{ item.nama }}</td>
        <td class="px-4 py-2.5"><span class="inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700">{{ item.slug }}</span></td>
        <td class="px-4 py-2.5 text-right">
         <div class="inline-flex items-center gap-1.5">
          <button @click="openEditModal(item)" class="p-1.5 bg-gray-100 hover:bg-amber-50 text-gray-600 hover:text-amber-600 dark:bg-gray-800 dark:text-gray-300 rounded transition-colors" title="Edit"><Icon icon="solar:pen-bold" class="w-3.5 h-3.5" /></button>
          <button @click="confirmDeleteBidang(item.id)" class="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors" title="Hapus"><Icon icon="solar:trash-bin-trash-bold" class="w-3.5 h-3.5" /></button>
         </div>
        </td>
       </tr>
      </tbody>
     </table>
    </div>
    <div class="px-4 py-3 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2 bg-gray-50/40 dark:bg-gray-900">
     <p class="text-[11px] text-gray-400">Gunakan tombol Tambah Bidang untuk menambah rumpun bidang baru.</p>
     <Pagination :links="bidangs.links" />
    </div>
   </div>

   <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" @click="closeModal"></div>
    <div class="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-5 space-y-4">
     <div class="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3">
      <h4 class="font-bold text-sm text-gray-900 dark:text-white">{{ isEdit ? 'Edit Bidang Kajian' : 'Tambah Bidang Kajian' }}</h4>
      <button @click="closeModal" class="text-gray-400 hover:text-gray-600"><Icon icon="solar:close-square-linear" class="w-5 h-5" /></button>
     </div>
     <form @submit.prevent="submit" class="space-y-4">
      <div><label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Nama Bidang <span class="text-red-500">*</span></label><input type="text" v-model="form.nama" required placeholder="Contoh: Bidang Sosial dan Pemerintahan" class="w-full text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white px-3.5 py-2" /></div>
      <div class="flex justify-end gap-2 border-t border-gray-100 dark:border-gray-800 pt-3">
       <button type="button" @click="closeModal" class="px-3.5 py-1.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-md">Batal</button>
       <button type="submit" :disabled="form.processing" class="px-4 py-1.5 bg-accent text-accent-ink text-xs font-bold rounded-md">Simpan</button>
      </div>
     </form>
    </div>
   </div>

   <ConfirmModal :show="showConfirmDelete" title="Hapus Bidang Kajian" message="Apakah Anda yakin ingin menghapus bidang kajian ini? Tindakan ini tidak dapat dibatalkan." confirm-text="Ya, Hapus" cancel-text="Batal" type="danger" @confirm="executeDeleteBidang" @cancel="showConfirmDelete = false" />
  </div>
 </AuthenticatedLayout>
</template>
