<script setup>
import { ref, computed } from 'vue';
import { Head, useForm, usePage } from '@inertiajs/vue3';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { useToast } from 'vue-toastification';

const toast = useToast();
const page = usePage();

const props = defineProps({
  user: Object,
  bidangs: Array,
  isProfileComplete: Boolean,
  missingFields: { type: Array, default: () => [] },
});

const opdMode = ref(props.user.id_opd ? 'select' : (props.user.institution_name ? 'manual' : 'select'));

const photoPreview = ref(props.user.photo_url_path || null);
const photoInput = ref(null);

const initialName = /^\d{8,}$/.test((props.user.name || '').trim()) ? '' : (props.user.name || '');
const initialEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((props.user.email || '').trim()) ? (props.user.email || '') : '';

const form = useForm({
  name: initialName,
  email: initialEmail,
  phone: props.user.phone || '',
  address: props.user.address || '',
  id_opd: props.user.id_opd || '',
  institution_name: props.user.institution_name || '',
  photo: null,
});

const bidangOptions = computed(() => (props.bidangs || []).map(b => ({ label: b.nama, value: b.id })));

const checklist = computed(() => [
  { label: 'Nama Lengkap (bukan NIP)', done: form.name.trim().length >= 3 && !/^\d{8,}$/.test(form.name.trim()) },
  { label: 'Alamat Email valid', done: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) },
  { label: 'No. Handphone / WA', done: form.phone.trim().length >= 8 },
  { label: 'Alamat Tinggal', done: form.address.trim().length >= 5 },
  { label: 'Asal Instansi / OPD', done: opdMode.value === 'select' ? !!form.id_opd : form.institution_name.trim().length > 0 },
]);

const completedCount = computed(() => checklist.value.filter(i => i.done).length);
const completionPercent = computed(() => Math.round((completedCount.value / checklist.value.length) * 100));

const setOpdMode = (mode) => {
  opdMode.value = mode;
  if (mode === 'select') {
    form.institution_name = '';
  } else {
    form.id_opd = '';
  }
};

const handlePhotoChange = (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    toast.error('Ukuran foto maksimal 2 MB.');
    return;
  }
  form.photo = file;
  photoPreview.value = URL.createObjectURL(file);
};

const triggerPhotoPick = () => {
  photoInput.value?.click();
};

const updateProfile = () => {
  form.post(route('profile.update'), {
    forceFormData: true,
    preserveScroll: true,
    onSuccess: () => {
      form.photo = null;
      toast.success('Profil berhasil disimpan.');
    },
    onError: (errors) => {
      Object.values(errors).forEach(msg => toast.error(msg));
    },
  });
};
</script>

<template>
  <Head title="Profil Saya" />

  <AuthenticatedLayout>
    <div class="space-y-4">
      <!-- Warning banner when profile is incomplete -->
      <div
        v-if="!isProfileComplete"
        class="p-4 rounded-card border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 flex items-start gap-3"
      >
        <Icon icon="solar:shield-warning-bold" class="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div class="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
          <strong class="font-bold block">Lengkapi Profil Anda Terlebih Dahulu</strong>
          Sebelum mengakses menu lain di SIKAJIAN, silakan isi semua informasi pribadi wajib berikut dengan benar:
          <span class="font-semibold">{{ missingFields.join(', ') }}</span>.
        </div>
      </div>

      <!-- Compact 2-Column Layout (items-start prevents wasted blank space!) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Left Profile Summary & Avatar Upload (Compact) -->
        <div
          class="lg:col-span-4 rounded-card p-5 space-y-5"
          :style="{ backgroundColor: 'var(--color-paper)', border: '1px solid var(--color-rule)' }"
        >
          <div class="flex flex-col items-center text-center">
            <div class="relative group">
              <div
                class="w-28 h-28 rounded-full overflow-hidden border-2 flex items-center justify-center"
                :style="{ borderColor: 'var(--color-accent)', backgroundColor: 'var(--color-paper-2)' }"
              >
                <img
                  v-if="photoPreview"
                  :src="photoPreview"
                  alt="Foto Profil"
                  class="w-full h-full object-cover"
                />
                <span v-else class="text-3xl font-bold" :style="{ color: 'var(--color-accent)' }">
                  {{ (form.name || user.name || 'U').charAt(0).toUpperCase() }}
                </span>
              </div>
              <button
                type="button"
                @click="triggerPhotoPick"
                class="absolute bottom-0 right-0 w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 border-white dark:border-gray-900 transition hover:scale-105"
                :style="{ backgroundColor: 'var(--color-accent)', color: 'var(--color-accent-ink)' }"
                title="Ubah Foto Profil"
              >
                <Icon icon="solar:camera-bold" class="w-4 h-4" />
              </button>
              <input
                ref="photoInput"
                type="file"
                class="hidden"
                accept="image/jpeg,image/png,image/jpg,image/webp"
                @change="handlePhotoChange"
              />
            </div>

            <h3 class="text-base font-bold mt-3 break-words w-full" :style="{ color: 'var(--color-ink)' }">
              {{ form.name || user.name }}
            </h3>
            <p class="text-xs break-all" :style="{ color: 'var(--color-ink-2)' }">
              {{ form.email || user.email }}
            </p>

            <button
              type="button"
              @click="triggerPhotoPick"
              class="mt-3 px-3.5 py-1.5 rounded-sm text-xs font-semibold border transition hover:opacity-80 inline-flex items-center gap-1.5"
              :style="{ backgroundColor: 'var(--color-paper-2)', borderColor: 'var(--color-rule)', color: 'var(--color-ink)' }"
            >
              <Icon icon="solar:upload-minimalistic-bold" class="w-3.5 h-3.5" />
              Upload Foto Profil
            </button>
            <p class="text-[10px] mt-1.5" :style="{ color: 'var(--color-ink-2)' }">JPG, PNG, WEBP &middot; Maks 2 MB</p>
            <span v-if="form.errors.photo" class="text-[11px] text-red-500 mt-1">{{ form.errors.photo }}</span>
          </div>

          <!-- Completion Progress & Checklist (uses space meaningfully!) -->
          <div class="pt-4 border-t space-y-3" :style="{ borderColor: 'var(--color-rule)' }">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold" :style="{ color: 'var(--color-ink)' }">Kelengkapan Profil</span>
              <span class="font-bold tabular-nums" :style="{ color: completionPercent === 100 ? '#10B981' : 'var(--color-accent)' }">
                {{ completionPercent }}%
              </span>
            </div>
            <div class="h-2 rounded-full overflow-hidden" :style="{ backgroundColor: 'var(--color-paper-2)' }">
              <div
                class="h-full rounded-full transition-all duration-300"
                :style="{
                  width: completionPercent + '%',
                  backgroundColor: completionPercent === 100 ? '#10B981' : 'var(--color-accent)',
                }"
              ></div>
            </div>
            <ul class="space-y-1.5 text-xs">
              <li
                v-for="item in checklist"
                :key="item.label"
                class="flex items-center gap-2"
              >
                <Icon
                  :icon="item.done ? 'solar:check-circle-bold' : 'solar:close-circle-linear'"
                  class="w-4 h-4 shrink-0"
                  :style="{ color: item.done ? '#10B981' : 'var(--color-ink-2)' }"
                />
                <span :style="{ color: item.done ? 'var(--color-ink)' : 'var(--color-ink-2)' }">{{ item.label }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right Edit Profile Form (No password section!) -->
        <div
          class="lg:col-span-8 rounded-card p-6"
          :style="{ backgroundColor: 'var(--color-paper)', border: '1px solid var(--color-rule)' }"
        >
          <div class="flex items-center justify-between pb-3 mb-5 border-b" :style="{ borderColor: 'var(--color-rule)' }">
            <div>
              <h4 class="text-sm font-bold uppercase tracking-wider" :style="{ color: 'var(--color-ink)' }">
                Informasi Pribadi
              </h4>
              <p class="text-xs mt-0.5" :style="{ color: 'var(--color-ink-2)' }">
                Seluruh kolom bertanda bintang (*) wajib diisi dengan data yang benar.
              </p>
            </div>
            <span
              class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0"
              :style="isProfileComplete
                ? { backgroundColor: 'rgba(16,185,129,0.12)', color: '#10B981' }
                : { backgroundColor: 'rgba(245,158,11,0.15)', color: '#B45309' }"
            >
              {{ isProfileComplete ? 'Lengkap' : 'Belum Lengkap' }}
            </span>
          </div>

          <form @submit.prevent="updateProfile" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-xs font-bold uppercase tracking-wider mb-1.5" :style="{ color: 'var(--color-ink-2)' }">
                  Nama Lengkap <span class="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  v-model="form.name"
                  required
                  placeholder="Masukkan nama lengkap beserta gelar (jika ada)"
                  class="w-full text-sm px-3.5 py-2.5 border rounded-sm"
                />
                <span v-if="form.errors.name" class="text-[11px] text-red-500 mt-1 block">{{ form.errors.name }}</span>
              </div>

              <div class="md:col-span-2">
                <label class="block text-xs font-bold uppercase tracking-wider mb-1.5" :style="{ color: 'var(--color-ink-2)' }">
                  Alamat Email <span class="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  v-model="form.email"
                  required
                  placeholder="nama@instansi.go.id"
                  class="w-full text-sm px-3.5 py-2.5 border rounded-sm"
                />
                <span v-if="form.errors.email" class="text-[11px] text-red-500 mt-1 block">{{ form.errors.email }}</span>
              </div>

              <div class="md:col-span-2">
                <label class="block text-xs font-bold uppercase tracking-wider mb-1.5" :style="{ color: 'var(--color-ink-2)' }">
                  No. Handphone / WA <span class="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  v-model="form.phone"
                  required
                  placeholder="0812xxxxxxxx"
                  class="w-full text-sm px-3.5 py-2.5 border rounded-sm"
                />
                <span v-if="form.errors.phone" class="text-[11px] text-red-500 mt-1 block">{{ form.errors.phone }}</span>
              </div>

              <div class="md:col-span-2">
                <label class="block text-xs font-bold uppercase tracking-wider mb-1.5" :style="{ color: 'var(--color-ink-2)' }">
                  Alamat Lengkap <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="form.address"
                  rows="3"
                  required
                  placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota Samarinda..."
                  class="w-full text-sm px-3.5 py-2.5 border rounded-sm resize-y"
                />
                <span v-if="form.errors.address" class="text-[11px] text-red-500 mt-1 block">{{ form.errors.address }}</span>
              </div>

              <div class="md:col-span-2 space-y-2.5">
                <label class="block text-xs font-bold uppercase tracking-wider" :style="{ color: 'var(--color-ink-2)' }">
                  Asal Instansi / OPD <span class="text-red-500">*</span>
                </label>
                <div class="inline-flex rounded-sm border p-0.5 gap-1" :style="{ backgroundColor: 'var(--color-paper-2)', borderColor: 'var(--color-rule)' }">
                  <button
                    type="button"
                    @click="setOpdMode('select')"
                    class="px-3.5 py-1.5 rounded-sm text-xs font-semibold transition"
                    :style="opdMode === 'select'
                      ? { backgroundColor: 'var(--color-accent)', color: 'var(--color-accent-ink)' }
                      : { color: 'var(--color-ink-2)' }"
                  >
                    Pilih dari OPD
                  </button>
                  <button
                    type="button"
                    @click="setOpdMode('manual')"
                    class="px-3.5 py-1.5 rounded-sm text-xs font-semibold transition"
                    :style="opdMode === 'manual'
                      ? { backgroundColor: 'var(--color-accent)', color: 'var(--color-accent-ink)' }
                      : { color: 'var(--color-ink-2)' }"
                  >
                    Tulis Manual
                  </button>
                </div>

                <div v-if="opdMode === 'select'">
                  <SearchSelect
                    v-model="form.id_opd"
                    :options="bidangOptions"
                    placeholder="Pilih OPD / Instansi"
                  />
                  <span v-if="form.errors.id_opd" class="text-[11px] text-red-500 mt-1 block">{{ form.errors.id_opd }}</span>
                </div>
                <div v-else>
                  <input
                    type="text"
                    v-model="form.institution_name"
                    placeholder="Contoh: Universitas Mulawarman / Masyarakat Umum"
                    class="w-full text-sm px-3.5 py-2.5 border rounded-sm"
                  />
                  <span v-if="form.errors.institution_name" class="text-[11px] text-red-500 mt-1 block">{{ form.errors.institution_name }}</span>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-end gap-3 pt-4 border-t" :style="{ borderColor: 'var(--color-rule)' }">
              <button
                type="submit"
                :disabled="form.processing"
                class="px-5 py-2.5 rounded-sm text-xs font-bold inline-flex items-center gap-2 transition hover:opacity-90 disabled:opacity-50"
                :style="{ backgroundColor: 'var(--color-accent)', color: 'var(--color-accent-ink)' }"
              >
                <Icon v-if="form.processing" icon="svg-spinners:ring-resize" class="w-4 h-4 animate-spin" />
                <Icon v-else icon="solar:diskette-bold" class="w-4 h-4" />
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </AuthenticatedLayout>
</template>
