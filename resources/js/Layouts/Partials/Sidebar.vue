<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { usePage, Link, router } from '@inertiajs/vue3';
import { Icon } from "@iconify/vue";
import { eventBus } from '@/utils/eventBus';

const page = usePage();
const currentUrl = computed(() => page.url);
const authUser = computed(() => page.props.auth?.user || {});
const authRole = computed(() => page.props.auth?.role || 'Pengguna');
const unreadCount = computed(() => page.props.auth?.unread_notifications_count || 0);

const isCollapsed = ref(JSON.parse(localStorage.getItem('sidebarCollapsed') || 'false'));
const menuItems = computed(() => page.props.auth?.menu || []);
const openDropdowns = ref({});

const isActive = (routeName) => {
 if (!routeName) return false;
 if (routeName.startsWith('/')) {
  const normalizedRoute = routeName.replace(/\/$/, '');
  const normalizedCurrentUrl = currentUrl.value.split('?')[0].replace(/\/$/, '');
  return normalizedCurrentUrl === normalizedRoute || normalizedCurrentUrl.startsWith(normalizedRoute + '/');
 }
 try {
  return route().current(routeName + '*');
 } catch (e) {
  return false;
 }
};

const isExactActive = (routeName) => {
 if (!routeName) return false;
 try {
  return route().current(routeName);
 } catch (e) {
  return false;
 }
};

const hasActiveChild = (item) => {
 if (!item.children) return false;
 return item.children.some(child => isActive(child.route));
};

const toggleDropdown = (key) => {
 if (isCollapsed.value) return;
 openDropdowns.value[key] = !openDropdowns.value[key];
};

const getHref = (routeName) => {
 if (!routeName) return '#';
 if (routeName.startsWith('/')) return routeName;
 try {
  return route(routeName);
 } catch (e) {
  return '#';
 }
};

const getInitials = (name) => {
 if (!name) return 'SK';
 const parts = name.trim().split(/\s+/).filter(Boolean);
 return parts.length > 1
  ? (parts[0][0] + parts[1][0]).toUpperCase()
  : parts[0][0].toUpperCase();
};

const canCreateKajian = computed(() => {
 const perms = page.props.auth?.permissions || [];
 if (String(authRole.value).toLowerCase() === 'superadmin') return true;
 return perms.length === 0 || perms.includes('kajian.create');
});

const logout = () => router.post(route('logout'));

const handleSidebar = (state) => {
 isCollapsed.value = state;
};

onMounted(() => {
 eventBus.on('toggle-sidebar', handleSidebar);

 // Default: expand all parent menu groups so sidebar feels complete and easy to scan
 if (Array.isArray(menuItems.value)) {
  menuItems.value.forEach((item, index) => {
   if (item && item.children && item.children.length > 0) {
    openDropdowns.value[index] = true;
   }
  });
 }
});

onUnmounted(() => {
 eventBus.off('toggle-sidebar', handleSidebar);
});
</script>

<template>
 <aside
  class="fixed top-0 left-0 z-20 flex flex-col flex-shrink-0 h-full pt-14 transition-[width] duration-300 bg-white dark:bg-gray-900 border-r border-gray-200/80 dark:border-gray-800 shadow-[1px_0_0_rgba(0,0,0,0.02)]"
  :class="isCollapsed ? 'w-16' : 'w-64'"
  aria-label="Sidebar"
 >
  <div class="relative flex flex-col flex-1 min-h-0">
   <!-- Compact User Card -->
   <div v-if="!isCollapsed" class="px-3 pt-3 pb-2 border-b border-gray-100 dark:border-gray-800">
    <div class="flex items-center gap-2.5 p-2 rounded-lg bg-[#F3F5F2] dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60">
     <div
      class="w-8 h-8 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0"
      style="background-color: var(--color-accent); color: var(--color-accent-ink);"
     >
      {{ getInitials(authUser.name) }}
     </div>
     <div class="min-w-0 flex-1">
      <p class="text-xs font-bold text-gray-900 dark:text-white truncate leading-tight">{{ authUser.name || 'Pengguna' }}</p>
      <div class="flex items-center gap-1.5 mt-0.5">
       <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
       <span class="text-[10px] font-medium text-gray-500 dark:text-gray-400 truncate capitalize">{{ authRole }}</span>
      </div>
     </div>
    </div>
   </div>

   <!-- Scrollable Menu -->
   <div class="flex flex-col flex-1 py-2.5 overflow-y-auto overflow-x-hidden px-2.5 space-y-4">
    <!-- Main Dynamic Navigation -->
    <div>
     <p v-if="!isCollapsed" class="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
      Navigasi Utama
     </p>
     <ul class="space-y-1">
      <li v-for="(item, index) in menuItems" :key="item.id || index">
       <!-- Dropdown Parent -->
       <template v-if="item.children && item.children.length > 0">
        <button
         type="button"
         @click="toggleDropdown(index)"
         class="w-full flex items-center py-2 px-2.5 text-[13px] font-semibold rounded-md cursor-pointer transition-colors duration-150"
         :class="[
          isCollapsed ? 'justify-center' : 'justify-between',
          hasActiveChild(item)
           ? 'bg-[#EEF2EC] dark:bg-gray-800 text-gray-900 dark:text-white'
           : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-800/70'
         ]"
         :title="isCollapsed ? item.title : ''"
        >
         <div class="flex items-center min-w-0">
          <Icon
           class="w-[18px] h-[18px] shrink-0"
           :style="{ color: (hasActiveChild(item) || openDropdowns[index]) ? 'var(--color-accent)' : undefined }"
           :class="!(hasActiveChild(item) || openDropdowns[index]) ? 'text-gray-500 dark:text-gray-400' : ''"
           :icon="item.icon || 'solar:folder-bold-duotone'"
          />
          <span v-if="!isCollapsed" class="ml-2.5 truncate">{{ item.title }}</span>
         </div>
         <div v-if="!isCollapsed" class="flex items-center gap-1.5 shrink-0">
          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 tabular-nums">
           {{ item.children.length }}
          </span>
          <Icon
           icon="solar:alt-arrow-down-linear"
           class="w-3.5 h-3.5 text-gray-400 transition-transform duration-200"
           :class="{ 'rotate-180': openDropdowns[index] }"
          />
         </div>
        </button>

        <!-- Children -->
        <ul
         v-if="!isCollapsed"
         v-show="openDropdowns[index]"
         class="mt-1 mb-1.5 ml-4 pl-2.5 border-l border-gray-200 dark:border-gray-700 space-y-0.5"
        >
         <li v-for="child in item.children" :key="child.route">
          <Link
           :href="getHref(child.route)"
           class="flex items-center justify-between py-1.5 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150"
           :style="isActive(child.route) ? { backgroundColor: 'var(--color-paper-2)', color: 'var(--color-accent)' } : undefined"
           :class="isActive(child.route)
            ? 'font-semibold ring-1 ring-inset ring-black/5 dark:ring-white/10'
            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-gray-200'"
          >
           <span class="truncate">{{ child.title }}</span>
           <span
            v-if="isActive(child.route)"
            class="w-1.5 h-1.5 rounded-full shrink-0"
            style="background-color: var(--color-accent);"
           ></span>
          </Link>
         </li>
        </ul>
       </template>

       <!-- Single Item -->
       <template v-else>
        <Link
         :href="getHref(item.route)"
         class="flex items-center py-2 px-2.5 text-[13px] font-semibold rounded-md transition-colors duration-150 relative"
         :class="[
          isCollapsed ? 'justify-center' : '',
          isActive(item.route)
           ? 'text-white shadow-sm'
           : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-800/70'
         ]"
         :style="isActive(item.route) ? { backgroundColor: 'var(--color-accent)' } : undefined"
         :title="isCollapsed ? item.title : ''"
        >
         <Icon
          class="w-[18px] h-[18px] shrink-0"
          :class="!isActive(item.route) ? 'text-gray-500 dark:text-gray-400' : 'text-white'"
          :icon="item.icon || 'solar:widget-bold-duotone'"
         />
         <span v-if="!isCollapsed" class="ml-2.5 truncate">{{ item.title }}</span>
        </Link>
       </template>
      </li>
     </ul>
    </div>

    <!-- Quick Action & Complete Secondary Menu -->
    <div class="pt-3 border-t border-gray-100 dark:border-gray-800">
     <p v-if="!isCollapsed" class="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
      Akses Cepat & Akun
     </p>
     <ul class="space-y-1">
      <li v-if="canCreateKajian">
       <Link
        :href="route('kajian.create')"
        class="flex items-center py-2 px-2.5 text-[12.5px] font-semibold rounded-md transition-colors duration-150"
        :class="[
         isCollapsed ? 'justify-center' : '',
         isExactActive('kajian.create')
          ? 'text-white'
          : 'text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50 border border-emerald-200/60 dark:border-emerald-900/50'
        ]"
        :style="isExactActive('kajian.create') ? { backgroundColor: 'var(--color-accent)' } : undefined"
        :title="isCollapsed ? 'Tambah Kajian' : ''"
       >
        <Icon icon="solar:add-square-bold-duotone" class="w-[18px] h-[18px] shrink-0" />
        <span v-if="!isCollapsed" class="ml-2.5 truncate">Tambah Kajian Baru</span>
       </Link>
      </li>
      <li>
       <Link
        :href="route('notifikasi.index')"
        class="flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150"
        :class="[
         isCollapsed ? 'justify-center' : 'justify-between',
         isActive('notifikasi')
          ? 'bg-[#EEF2EC] dark:bg-gray-800 font-semibold text-gray-900 dark:text-white'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/70'
        ]"
        :title="isCollapsed ? 'Notifikasi' : ''"
       >
        <div class="flex items-center min-w-0">
         <Icon icon="solar:bell-bold-duotone" class="w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400" />
         <span v-if="!isCollapsed" class="ml-2.5 truncate">Notifikasi</span>
        </div>
        <span
         v-if="!isCollapsed && unreadCount > 0"
         class="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-500 text-white tabular-nums"
        >
         {{ unreadCount }}
        </span>
       </Link>
      </li>
      <li>
       <Link
        :href="route('profile.edit')"
        class="flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150"
        :class="[
         isCollapsed ? 'justify-center' : '',
         isActive('profile')
          ? 'bg-[#EEF2EC] dark:bg-gray-800 font-semibold text-gray-900 dark:text-white'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/70'
        ]"
        :title="isCollapsed ? 'Profil Saya' : ''"
       >
        <Icon icon="solar:user-circle-bold-duotone" class="w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400" />
        <span v-if="!isCollapsed" class="ml-2.5 truncate">Profil Saya</span>
       </Link>
      </li>
      <li>
       <Link
        href="/"
        class="flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150 text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/70"
        :class="isCollapsed ? 'justify-center' : ''"
        :title="isCollapsed ? 'Portal Publik' : ''"
       >
        <Icon icon="solar:globus-bold-duotone" class="w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400" />
        <span v-if="!isCollapsed" class="ml-2.5 truncate">Lihat Portal Publik</span>
       </Link>
      </li>
      <li>
       <button
        type="button"
        @click="logout"
        class="w-full flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
        :class="isCollapsed ? 'justify-center' : ''"
        :title="isCollapsed ? 'Keluar' : ''"
       >
        <Icon icon="solar:logout-2-bold-duotone" class="w-[18px] h-[18px] shrink-0" />
        <span v-if="!isCollapsed" class="ml-2.5 truncate">Keluar Aplikasi</span>
       </button>
      </li>
     </ul>
    </div>
   </div>

   <!-- Footer Branding -->
   <div v-if="!isCollapsed" class="px-3 py-2.5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900">
    <div class="flex items-center justify-between">
     <div class="flex items-center gap-2">
      <div class="w-5 h-5 rounded flex items-center justify-center text-[8px] font-black" style="background-color: var(--color-accent); color: var(--color-accent-ink);">SK</div>
      <span class="text-[10px] font-semibold text-gray-600 dark:text-gray-400">SIKAJIAN v1.0</span>
     </div>
     <span class="text-[9px] font-mono text-gray-400">Bapperida</span>
    </div>
   </div>
  </div>
 </aside>
</template>
