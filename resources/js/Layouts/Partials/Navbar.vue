<script setup>
import { ref, computed, watchEffect, onMounted, onUnmounted } from 'vue';
import { FwbAvatar } from 'flowbite-vue';
import { Link, router } from '@inertiajs/vue3';
import ApplicationLogo from '@/Components/ApplicationLogo.vue';
import { Icon } from '@iconify/vue';
import { eventBus } from '@/utils/eventBus';

const searchQuery = ref('');
const isCollapsed = ref(localStorage.getItem('sidebarCollapsed') === 'true');
const isDarkMode = ref(localStorage.getItem('darkMode') === 'true');
const isDropdownOpen = ref(false);

const isMobile = ref(window.innerWidth <= 640);
const updateMobileState = () => {
 isMobile.value = window.innerWidth <= 640;
};

const formattedDate = computed(() =>
 new Date().toLocaleDateString('id-ID', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
 })
);

const toggleDropdown = () => (isDropdownOpen.value = !isDropdownOpen.value);

const logout = () => router.post(route('logout'));

const toggleDarkMode = () => {
 isDarkMode.value = !isDarkMode.value;
 localStorage.setItem('darkMode', isDarkMode.value);
 document.documentElement.classList.toggle('dark', isDarkMode.value);
};

watchEffect(() => {
 document.documentElement.classList.toggle('dark', isDarkMode.value);
});

const getInitials = (name) => {
 if (!name) return 'US';
 const names = name.split(' ').filter((n) => n);
 return names.length > 1
  ? (names[0][0] + names[1][0]).toUpperCase()
  : names[0][0].toUpperCase();
};

const handleSearch = () => {
 if (searchQuery.value.trim() !== '') {
  router.visit(route('kajian.index', { search: searchQuery.value }));
 }
};

const toggleSidebar = () => {
 isCollapsed.value = !isCollapsed.value;
 localStorage.setItem('sidebarCollapsed', JSON.stringify(isCollapsed.value));
 eventBus.emit('toggle-sidebar', isCollapsed.value);
};

onMounted(() => {
 updateMobileState();
 window.addEventListener('resize', updateMobileState);

 if (isMobile.value && localStorage.getItem('sidebarCollapsed') === null) {
  isCollapsed.value = true;
  localStorage.setItem('sidebarCollapsed', 'true');
  eventBus.emit('toggle-sidebar', true);
 }
});

onUnmounted(() => {
 window.removeEventListener('resize', updateMobileState);
});
</script>

<template>
 <nav class="fixed top-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-gray-900/95 backdrop-blur border-b border-gray-200/80 dark:border-gray-800 transition-colors">
  <div class="flex items-center justify-between h-full px-3 sm:px-4 gap-3">
   <!-- Left: Logo + Toggle -->
   <div class="flex items-center gap-2.5 shrink-0">
    <Link :href="route('dashboard')" class="flex-shrink-0">
     <ApplicationLogo />
    </Link>
    <button
     type="button"
     @click="toggleSidebar"
     class="p-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
     title="Toggle Sidebar"
    >
     <Icon :icon="isCollapsed ? 'solar:hamburger-menu-bold-duotone' : 'solar:double-alt-arrow-left-bold-duotone'" class="w-4 h-4" />
    </button>
   </div>

   <!-- Center: Quick Search -->
   <div class="hidden md:flex flex-1 max-w-md mx-2">
    <form @submit.prevent="handleSearch" class="w-full">
     <div class="relative">
      <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
       <Icon icon="solar:magnifer-linear" class="w-4 h-4" />
      </div>
      <input
       type="search"
       v-model="searchQuery"
       class="block w-full pl-9 pr-12 py-1.5 text-xs rounded-md border border-gray-200 dark:border-gray-700 bg-[#F3F5F2] dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition"
       placeholder="Cari judul kajian, PJ, koordinator, lokasi..."
      />
      <kbd class="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-gray-400 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded absolute right-2 top-1/2 -translate-y-1/2">
       Enter
      </kbd>
     </div>
    </form>
   </div>

   <!-- Right: Date + Actions + Profile -->
   <div class="flex items-center gap-2 shrink-0">
    <span class="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 rounded-md">
     <Icon icon="solar:calendar-linear" class="w-3.5 h-3.5" />
     {{ formattedDate }}
    </span>

    <Link
     href="/"
     class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
     :style="{ color: 'var(--color-accent)' }"
    >
     <Icon icon="solar:globus-bold-duotone" class="w-4 h-4" />
     <span>Portal Publik</span>
    </Link>

    <Link
     :href="route('notifikasi.index')"
     class="relative p-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
     title="Notifikasi"
    >
     <Icon icon="solar:bell-bold-duotone" class="w-4 h-4" />
     <span
      v-if="$page.props.auth.unread_notifications_count > 0"
      class="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white dark:border-gray-900"
     >
      {{ $page.props.auth.unread_notifications_count }}
     </span>
    </Link>

    <button
     type="button"
     @click="toggleDarkMode"
     class="p-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
     title="Ganti Tema"
    >
     <Icon :icon="isDarkMode ? 'solar:sun-2-bold-duotone' : 'solar:moon-bold-duotone'" class="w-4 h-4" :style="{ color: 'var(--color-accent)' }" />
    </button>

    <!-- User profile dropdown -->
    <div class="relative pl-1 border-l border-gray-200 dark:border-gray-700">
     <div @click="toggleDropdown" class="flex items-center gap-2 cursor-pointer px-1.5 py-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
      <fwb-avatar size="xs" :initials="getInitials($page.props.auth.user.name)" rounded />
      <div v-if="!isMobile" class="flex flex-col items-start pr-1">
       <span class="font-bold text-xs leading-tight text-gray-900 dark:text-white">
        {{ $page.props.auth.user.name }}
       </span>
       <span class="text-[10px] capitalize text-gray-500 dark:text-gray-400 leading-tight">
        {{ $page.props.auth.role }}
       </span>
      </div>
      <Icon v-if="!isMobile" icon="solar:alt-arrow-down-linear" class="w-3.5 h-3.5 text-gray-400" />
     </div>

     <div
      v-if="isDropdownOpen"
      class="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 py-1.5 divide-y divide-gray-100 dark:divide-gray-800"
     >
      <div class="px-3.5 py-2">
       <span class="block text-xs font-bold truncate text-gray-900 dark:text-white">{{ $page.props.auth.user.name }}</span>
       <span class="block text-[10px] truncate mt-0.5 text-gray-500">{{ $page.props.auth.user.email }}</span>
      </div>
      <div class="py-1">
       <Link :href="route('profile.edit')" @click="isDropdownOpen = false" class="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
        <Icon icon="solar:user-bold-duotone" class="w-4 h-4" :style="{ color: 'var(--color-accent)' }" />
        <span>Edit Profil</span>
       </Link>
       <Link
        v-if="$page.props.auth.role === 'superadmin' || $page.props.auth.role === 'admin'"
        :href="route('settings.users.index')"
        @click="isDropdownOpen = false"
        class="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
       >
        <Icon icon="solar:settings-bold-duotone" class="w-4 h-4" :style="{ color: 'var(--color-accent)' }" />
        <span>Pengaturan Sistem</span>
       </Link>
      </div>
      <div class="py-1">
       <button @click="logout" class="flex items-center justify-between w-full px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30">
        <span>Keluar Aplikasi</span>
        <Icon icon="solar:power-bold-duotone" class="w-4 h-4" />
       </button>
      </div>
     </div>

     <div v-if="isDropdownOpen" class="fixed inset-0 z-40" @click="isDropdownOpen = false"></div>
    </div>
   </div>
  </div>
 </nav>
</template>
