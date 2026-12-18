<script setup>
import { Link } from '@inertiajs/vue3';
</script>

<template>
 <footer class="py-3.5 px-5 text-[11px] bg-white dark:bg-gray-900 border-t border-gray-200/80 dark:border-gray-800 mt-auto">
  <div class="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-500 dark:text-gray-400">
   <p>&copy; {{ new Date().getFullYear() }} <span class="font-semibold text-gray-700 dark:text-gray-300">SIKAJIAN</span> — Sistem Informasi Hasil Kajian &amp; Riset Bapperida Kota Samarinda.</p>
   <div class="flex items-center gap-3">
    <Link href="/" class="hover:underline font-medium">Portal Publik</Link>
    <span class="text-gray-300 dark:text-gray-700">|</span>
    <span class="font-mono text-[10px]">v1.0 &middot; TA 2026</span>
   </div>
  </div>
 </footer>
</template>
