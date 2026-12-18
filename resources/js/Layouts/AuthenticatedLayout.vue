<script setup>
import Navbar from "@/Layouts/Partials/Navbar.vue";
import Sidebar from "@/Layouts/Partials/Sidebar.vue";
import Footer from "@/Layouts/Partials/Footer.vue";
import { ref, onMounted, onUnmounted } from "vue";
import { eventBus } from "@/utils/eventBus";

const isCollapsed = ref(JSON.parse(localStorage.getItem("sidebarCollapsed") || "false"));

const handleSidebar = (state) => {
 isCollapsed.value = state;
};

onMounted(() => {
 eventBus.on('toggle-sidebar', handleSidebar);

 // Set theme on mount
 const isDark = localStorage.getItem('darkMode') === 'true';
 document.documentElement.classList.toggle('dark', isDark);
});

onUnmounted(() => {
 eventBus.off('toggle-sidebar', handleSidebar);
});
</script>

<template>
 <div class="min-h-screen flex flex-col bg-[#F3F5F2] dark:bg-gray-950 text-gray-900 dark:text-gray-100">
  <Navbar />

  <div class="flex flex-1 pt-14">
   <Sidebar />

   <div
    class="flex flex-col flex-1 min-w-0 transition-[padding] duration-300"
    :class="isCollapsed ? 'pl-16' : 'pl-64'"
   >
    <main class="flex-1 p-4 sm:p-5">
     <div class="w-full max-w-[1600px] mx-auto">
      <slot />
     </div>
    </main>

    <Footer />
   </div>
  </div>
 </div>
</template>
