import { computed, resolveComponent, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { usePage, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-zSzCl-fx.js";
import Chart from "primevue/chart";
import "flowbite-vue";
import "./ApplicationLogo-DgMNk0rL.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@iconify/vue";
import "mitt";
const _sfc_main = {
  __name: "Dashboard",
  __ssrInlineRender: true,
  props: {
    summary: Object,
    charts: Object,
    popularKajians: Array,
    recentKajians: Array
  },
  setup(__props) {
    const props = __props;
    const page = usePage();
    const user = computed(() => page.props.auth.user);
    const formatNum = (val) => Number(val || 0).toLocaleString("id-ID");
    const yearBarData = computed(() => ({
      labels: (props.charts.per_tahun || []).map((item) => item.label),
      datasets: [
        {
          label: "Kajian Terbit",
          backgroundColor: "#5B6D49",
          hoverBackgroundColor: "#4A5A3B",
          data: (props.charts.per_tahun || []).map((item) => item.value),
          borderRadius: 6
        }
      ]
    }));
    const yearBarOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: "rgba(156, 163, 175, 0.15)", drawBorder: false }, ticks: { color: "#6B7280", precision: 0 } },
        x: { grid: { display: false }, ticks: { color: "#6B7280" } }
      }
    };
    const lineChartData = computed(() => ({
      labels: (props.charts.downloads_trend || []).map((item) => item.label),
      datasets: [
        {
          label: "Unduhan",
          data: (props.charts.downloads_trend || []).map((item) => item.value),
          fill: true,
          backgroundColor: "rgba(59, 130, 246, 0.08)",
          borderColor: "#3B82F6",
          tension: 0.4,
          pointBackgroundColor: "#3B82F6",
          pointHoverRadius: 5
        }
      ]
    }));
    const lineChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { mode: "index", intersect: false } },
      scales: {
        y: { grid: { color: "rgba(156, 163, 175, 0.15)", drawBorder: false }, ticks: { color: "#6B7280", precision: 0 } },
        x: { grid: { display: false }, ticks: { color: "#6B7280" } }
      }
    };
    const doughnutChartData = computed(() => ({
      labels: (props.charts.per_jenis || []).map((item) => item.label),
      datasets: [
        {
          data: (props.charts.per_jenis || []).map((item) => item.value),
          backgroundColor: ["#5B6D49", "#10B981", "#F59E0B", "#3B82F6", "#8B5CF6"],
          borderWidth: 0
        }
      ]
    }));
    const doughnutChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: "#6B7280", boxWidth: 10, font: { size: 11 } }
        }
      },
      cutout: "65%"
    };
    const barChartData = computed(() => ({
      labels: (props.charts.per_bidang || []).map((item) => item.label),
      datasets: [
        {
          label: "Jumlah Kajian",
          backgroundColor: "#10B981",
          hoverBackgroundColor: "#059669",
          data: (props.charts.per_bidang || []).map((item) => item.value),
          borderRadius: 6
        }
      ]
    }));
    const barChartOptions = {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: "rgba(156, 163, 175, 0.15)", drawBorder: false }, ticks: { color: "#6B7280", precision: 0 } },
        y: { grid: { display: false }, ticks: { color: "#6B7280", font: { size: 11 } } }
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Dashboard Admin" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><div class="rounded-xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm"${_scopeId}><div${_scopeId}><span class="font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "color": "var(--color-accent)", "border-color": "var(--color-rule)" })}"${_scopeId}> Panel Admin Bapperida </span><h2 class="text-xl font-bold mt-2 text-gray-900 dark:text-white"${_scopeId}>Selamat Datang, ${ssrInterpolate(user.value.name)}</h2><p class="text-xs mt-1 text-gray-500 dark:text-gray-400"${_scopeId}>Ringkasan data penelitian, riset, dan kajian strategis Pemerintah Kota Samarinda.</p></div><div class="flex flex-wrap gap-2 shrink-0"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("kajian.create"),
              class: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs transition-opacity hover:opacity-90",
              style: { "background-color": "var(--color-accent)", "color": "var(--color-accent-ink)" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    icon: "solar:add-circle-bold",
                    class: "w-4 h-4"
                  }, null, _parent3, _scopeId2));
                  _push3(` Tambah Kajian `);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      icon: "solar:add-circle-bold",
                      class: "w-4 h-4"
                    }),
                    createTextVNode(" Tambah Kajian ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("laporan.statistik"),
              class: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 font-bold text-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    icon: "solar:chart-square-bold",
                    class: "w-4 h-4"
                  }, null, _parent3, _scopeId2));
                  _push3(` Statistik Lengkap `);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      icon: "solar:chart-square-bold",
                      class: "w-4 h-4"
                    }),
                    createTextVNode(" Statistik Lengkap ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3"${_scopeId}><div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider"${_scopeId}>Total Kajian</span><div class="p-1.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:folder-open-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><p class="text-2xl font-bold text-gray-900 dark:text-white mt-2 tabular-nums"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_kajian))}</p><span class="text-[10px] text-gray-400"${_scopeId}>Draft: ${ssrInterpolate(formatNum(__props.summary.total_draft))} · Arsip: ${ssrInterpolate(formatNum(__props.summary.total_archived))}</span></div><div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider"${_scopeId}>Dipublikasikan</span><div class="p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:check-square-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><p class="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2 tabular-nums"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_published))}</p><span class="text-[10px] text-gray-400"${_scopeId}>${ssrInterpolate(__props.summary.openness_percent || 0)}% keterbukaan publik</span></div><div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider"${_scopeId}>Menunggu Review</span><div class="p-1.5 rounded-md bg-amber-50 dark:bg-amber-950/30 text-amber-500"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:clock-circle-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><p class="text-2xl font-bold text-amber-500 mt-2 tabular-nums"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_review))}</p><span class="text-[10px] text-gray-400"${_scopeId}>Perlu verifikasi admin</span></div><div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider"${_scopeId}>Total Kunjungan</span><div class="p-1.5 rounded-md bg-teal-50 dark:bg-teal-950/30 text-teal-600"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:eye-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><p class="text-2xl font-bold text-teal-600 dark:text-teal-400 mt-2 tabular-nums"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_views))}</p><span class="text-[10px] text-gray-400"${_scopeId}>Akumulasi tayang kajian</span></div><div class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-[11px] font-semibold text-gray-500 uppercase tracking-wider"${_scopeId}>Total Unduhan</span><div class="p-1.5 rounded-md bg-blue-50 dark:bg-blue-950/30 text-blue-600"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:download-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><p class="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2 tabular-nums"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_downloads))}</p><span class="text-[10px] text-gray-400"${_scopeId}>Akumulasi unduh berkas</span></div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-4"${_scopeId}><div class="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm"${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><div${_scopeId}><h4 class="font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>Kajian &amp; Riset per Tahun</h4><p class="text-[11px] text-gray-400"${_scopeId}>Distribusi jumlah publikasi terbit tiap tahun</p></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("master.tahun.index"),
              class: "text-[11px] font-semibold text-emerald-700 hover:underline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Kelola Tahun →`);
                } else {
                  return [
                    createTextVNode("Kelola Tahun →")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="h-60 relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "bar",
              data: yearBarData.value,
              options: yearBarOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm flex flex-col"${_scopeId}><div class="mb-3"${_scopeId}><h4 class="font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>Persentase Jenis Kajian</h4><p class="text-[11px] text-gray-400"${_scopeId}>Berdasarkan klasifikasi riset</p></div><div class="h-60 flex items-center justify-center relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "doughnut",
              data: doughnutChartData.value,
              options: doughnutChartOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-4"${_scopeId}><div class="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm"${_scopeId}><div class="mb-3"${_scopeId}><h4 class="font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>Kajian per Bidang</h4><p class="text-[11px] text-gray-400"${_scopeId}>Jumlah publikasi terbit per rumpun bidang</p></div><div class="h-60 relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "bar",
              data: barChartData.value,
              options: barChartOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm"${_scopeId}><div class="mb-3"${_scopeId}><h4 class="font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>Tren Aktivitas Unduhan</h4><p class="text-[11px] text-gray-400"${_scopeId}>Log unduhan 6 bulan terakhir</p></div><div class="h-60 relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "line",
              data: lineChartData.value,
              options: lineChartOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-4"${_scopeId}><div class="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm"${_scopeId}><div class="px-5 py-3.5 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/70 dark:bg-gray-800/50"${_scopeId}><div${_scopeId}><h4 class="font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>Unggahan Terbaru</h4><p class="text-[11px] text-gray-400"${_scopeId}>Daftar kajian yang baru dimasukkan sistem</p></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("kajian.index"),
              class: "text-xs font-bold text-emerald-700 hover:underline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Lihat Semua →`);
                } else {
                  return [
                    createTextVNode("Lihat Semua →")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs"${_scopeId}><thead class="bg-gray-50/70 dark:bg-gray-900/50 text-gray-400 text-[10px] font-bold uppercase tracking-wider border-b border-gray-100 dark:border-gray-800"${_scopeId}><tr${_scopeId}><th class="px-4 py-2.5"${_scopeId}>Judul Kajian</th><th class="px-4 py-2.5"${_scopeId}>Bidang</th><th class="px-4 py-2.5"${_scopeId}>Tahun</th><th class="px-4 py-2.5"${_scopeId}>Status</th><th class="px-4 py-2.5 text-right"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
            ssrRenderList(__props.recentKajians, (item) => {
              var _a, _b;
              _push2(`<tr class="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"${_scopeId}><td class="px-4 py-2.5 font-semibold text-gray-900 dark:text-white max-w-xs truncate"${_scopeId}>${ssrInterpolate(item.judul)}</td><td class="px-4 py-2.5 text-gray-500 truncate max-w-[160px]"${_scopeId}>${ssrInterpolate((_a = item.bidang) == null ? void 0 : _a.nama)}</td><td class="px-4 py-2.5 text-gray-500 font-mono"${_scopeId}>${ssrInterpolate((_b = item.tahun) == null ? void 0 : _b.tahun)}</td><td class="px-4 py-2.5"${_scopeId}><span class="${ssrRenderClass([{
                "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800": item.status === "published",
                "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800": item.status === "draft",
                "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800": item.status === "review",
                "bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-950/30 dark:text-gray-400 dark:border-gray-800": item.status === "archived"
              }, "px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize"])}"${_scopeId}>${ssrInterpolate(item.status)}</span></td><td class="px-4 py-2.5 text-right"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("kajian.show", item.uuid),
                class: "px-2.5 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-[11px] font-bold"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Detail `);
                  } else {
                    return [
                      createTextVNode(" Detail ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div></div><div class="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm flex flex-col"${_scopeId}><div class="mb-3 pb-2 border-b border-gray-100 dark:border-gray-800"${_scopeId}><h4 class="font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>Kajian Terpopuler</h4><p class="text-[11px] text-gray-400"${_scopeId}>Paling sering diunduh</p></div><div class="space-y-2.5 flex-1"${_scopeId}><!--[-->`);
            ssrRenderList(__props.popularKajians, (item, idx) => {
              var _a, _b;
              _push2(`<div class="flex items-start gap-2.5 pb-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0"${_scopeId}><span class="w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center shrink-0 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 tabular-nums"${_scopeId}>${ssrInterpolate(idx + 1)}</span><div class="min-w-0 flex-1"${_scopeId}><h5 class="text-xs font-semibold text-gray-800 dark:text-gray-200 line-clamp-1 hover:underline"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("kajian.show", item.uuid)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(item.judul)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(item.judul), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</h5><p class="text-[10px] text-gray-400 mt-0.5"${_scopeId}>${ssrInterpolate((_a = item.tahun) == null ? void 0 : _a.tahun)} · ${ssrInterpolate((_b = item.jenis_kajian) == null ? void 0 : _b.nama)}</p></div><span class="text-[11px] font-bold text-blue-600 dark:text-blue-400 flex items-center shrink-0 tabular-nums"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:download-bold",
                class: "w-3 h-3 mr-0.5"
              }, null, _parent2, _scopeId));
              _push2(`${ssrInterpolate(formatNum(item.download_count))}</span></div>`);
            });
            _push2(`<!--]--></div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("div", { class: "rounded-xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm" }, [
                  createVNode("div", null, [
                    createVNode("span", {
                      class: "font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border",
                      style: { "background-color": "var(--color-paper-2)", "color": "var(--color-accent)", "border-color": "var(--color-rule)" }
                    }, " Panel Admin Bapperida "),
                    createVNode("h2", { class: "text-xl font-bold mt-2 text-gray-900 dark:text-white" }, "Selamat Datang, " + toDisplayString(user.value.name), 1),
                    createVNode("p", { class: "text-xs mt-1 text-gray-500 dark:text-gray-400" }, "Ringkasan data penelitian, riset, dan kajian strategis Pemerintah Kota Samarinda.")
                  ]),
                  createVNode("div", { class: "flex flex-wrap gap-2 shrink-0" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("kajian.create"),
                      class: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs transition-opacity hover:opacity-90",
                      style: { "background-color": "var(--color-accent)", "color": "var(--color-accent-ink)" }
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          icon: "solar:add-circle-bold",
                          class: "w-4 h-4"
                        }),
                        createTextVNode(" Tambah Kajian ")
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    createVNode(unref(Link), {
                      href: _ctx.route("laporan.statistik"),
                      class: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 font-bold text-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          icon: "solar:chart-square-bold",
                          class: "w-4 h-4"
                        }),
                        createTextVNode(" Statistik Lengkap ")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3" }, [
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-[11px] font-semibold text-gray-500 uppercase tracking-wider" }, "Total Kajian"),
                      createVNode("div", { class: "p-1.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300" }, [
                        createVNode(_component_Icon, {
                          icon: "solar:folder-open-bold",
                          class: "w-4 h-4"
                        })
                      ])
                    ]),
                    createVNode("p", { class: "text-2xl font-bold text-gray-900 dark:text-white mt-2 tabular-nums" }, toDisplayString(formatNum(__props.summary.total_kajian)), 1),
                    createVNode("span", { class: "text-[10px] text-gray-400" }, "Draft: " + toDisplayString(formatNum(__props.summary.total_draft)) + " · Arsip: " + toDisplayString(formatNum(__props.summary.total_archived)), 1)
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-[11px] font-semibold text-gray-500 uppercase tracking-wider" }, "Dipublikasikan"),
                      createVNode("div", { class: "p-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600" }, [
                        createVNode(_component_Icon, {
                          icon: "solar:check-square-bold",
                          class: "w-4 h-4"
                        })
                      ])
                    ]),
                    createVNode("p", { class: "text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2 tabular-nums" }, toDisplayString(formatNum(__props.summary.total_published)), 1),
                    createVNode("span", { class: "text-[10px] text-gray-400" }, toDisplayString(__props.summary.openness_percent || 0) + "% keterbukaan publik", 1)
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-[11px] font-semibold text-gray-500 uppercase tracking-wider" }, "Menunggu Review"),
                      createVNode("div", { class: "p-1.5 rounded-md bg-amber-50 dark:bg-amber-950/30 text-amber-500" }, [
                        createVNode(_component_Icon, {
                          icon: "solar:clock-circle-bold",
                          class: "w-4 h-4"
                        })
                      ])
                    ]),
                    createVNode("p", { class: "text-2xl font-bold text-amber-500 mt-2 tabular-nums" }, toDisplayString(formatNum(__props.summary.total_review)), 1),
                    createVNode("span", { class: "text-[10px] text-gray-400" }, "Perlu verifikasi admin")
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-[11px] font-semibold text-gray-500 uppercase tracking-wider" }, "Total Kunjungan"),
                      createVNode("div", { class: "p-1.5 rounded-md bg-teal-50 dark:bg-teal-950/30 text-teal-600" }, [
                        createVNode(_component_Icon, {
                          icon: "solar:eye-bold",
                          class: "w-4 h-4"
                        })
                      ])
                    ]),
                    createVNode("p", { class: "text-2xl font-bold text-teal-600 dark:text-teal-400 mt-2 tabular-nums" }, toDisplayString(formatNum(__props.summary.total_views)), 1),
                    createVNode("span", { class: "text-[10px] text-gray-400" }, "Akumulasi tayang kajian")
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800 shadow-sm" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-[11px] font-semibold text-gray-500 uppercase tracking-wider" }, "Total Unduhan"),
                      createVNode("div", { class: "p-1.5 rounded-md bg-blue-50 dark:bg-blue-950/30 text-blue-600" }, [
                        createVNode(_component_Icon, {
                          icon: "solar:download-bold",
                          class: "w-4 h-4"
                        })
                      ])
                    ]),
                    createVNode("p", { class: "text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2 tabular-nums" }, toDisplayString(formatNum(__props.summary.total_downloads)), 1),
                    createVNode("span", { class: "text-[10px] text-gray-400" }, "Akumulasi unduh berkas")
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-3 gap-4" }, [
                  createVNode("div", { class: "lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm" }, [
                    createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                      createVNode("div", null, [
                        createVNode("h4", { class: "font-bold text-gray-900 dark:text-white text-sm" }, "Kajian & Riset per Tahun"),
                        createVNode("p", { class: "text-[11px] text-gray-400" }, "Distribusi jumlah publikasi terbit tiap tahun")
                      ]),
                      createVNode(unref(Link), {
                        href: _ctx.route("master.tahun.index"),
                        class: "text-[11px] font-semibold text-emerald-700 hover:underline"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Kelola Tahun →")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]),
                    createVNode("div", { class: "h-60 relative" }, [
                      createVNode(unref(Chart), {
                        type: "bar",
                        data: yearBarData.value,
                        options: yearBarOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm flex flex-col" }, [
                    createVNode("div", { class: "mb-3" }, [
                      createVNode("h4", { class: "font-bold text-gray-900 dark:text-white text-sm" }, "Persentase Jenis Kajian"),
                      createVNode("p", { class: "text-[11px] text-gray-400" }, "Berdasarkan klasifikasi riset")
                    ]),
                    createVNode("div", { class: "h-60 flex items-center justify-center relative" }, [
                      createVNode(unref(Chart), {
                        type: "doughnut",
                        data: doughnutChartData.value,
                        options: doughnutChartOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-3 gap-4" }, [
                  createVNode("div", { class: "lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm" }, [
                    createVNode("div", { class: "mb-3" }, [
                      createVNode("h4", { class: "font-bold text-gray-900 dark:text-white text-sm" }, "Kajian per Bidang"),
                      createVNode("p", { class: "text-[11px] text-gray-400" }, "Jumlah publikasi terbit per rumpun bidang")
                    ]),
                    createVNode("div", { class: "h-60 relative" }, [
                      createVNode(unref(Chart), {
                        type: "bar",
                        data: barChartData.value,
                        options: barChartOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm" }, [
                    createVNode("div", { class: "mb-3" }, [
                      createVNode("h4", { class: "font-bold text-gray-900 dark:text-white text-sm" }, "Tren Aktivitas Unduhan"),
                      createVNode("p", { class: "text-[11px] text-gray-400" }, "Log unduhan 6 bulan terakhir")
                    ]),
                    createVNode("div", { class: "h-60 relative" }, [
                      createVNode(unref(Chart), {
                        type: "line",
                        data: lineChartData.value,
                        options: lineChartOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-3 gap-4" }, [
                  createVNode("div", { class: "lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm" }, [
                    createVNode("div", { class: "px-5 py-3.5 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/70 dark:bg-gray-800/50" }, [
                      createVNode("div", null, [
                        createVNode("h4", { class: "font-bold text-gray-900 dark:text-white text-sm" }, "Unggahan Terbaru"),
                        createVNode("p", { class: "text-[11px] text-gray-400" }, "Daftar kajian yang baru dimasukkan sistem")
                      ]),
                      createVNode(unref(Link), {
                        href: _ctx.route("kajian.index"),
                        class: "text-xs font-bold text-emerald-700 hover:underline"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Lihat Semua →")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "w-full text-left text-xs" }, [
                        createVNode("thead", { class: "bg-gray-50/70 dark:bg-gray-900/50 text-gray-400 text-[10px] font-bold uppercase tracking-wider border-b border-gray-100 dark:border-gray-800" }, [
                          createVNode("tr", null, [
                            createVNode("th", { class: "px-4 py-2.5" }, "Judul Kajian"),
                            createVNode("th", { class: "px-4 py-2.5" }, "Bidang"),
                            createVNode("th", { class: "px-4 py-2.5" }, "Tahun"),
                            createVNode("th", { class: "px-4 py-2.5" }, "Status"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Aksi")
                          ])
                        ]),
                        createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.recentKajians, (item) => {
                            var _a, _b;
                            return openBlock(), createBlock("tr", {
                              key: item.id,
                              class: "hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors"
                            }, [
                              createVNode("td", { class: "px-4 py-2.5 font-semibold text-gray-900 dark:text-white max-w-xs truncate" }, toDisplayString(item.judul), 1),
                              createVNode("td", { class: "px-4 py-2.5 text-gray-500 truncate max-w-[160px]" }, toDisplayString((_a = item.bidang) == null ? void 0 : _a.nama), 1),
                              createVNode("td", { class: "px-4 py-2.5 text-gray-500 font-mono" }, toDisplayString((_b = item.tahun) == null ? void 0 : _b.tahun), 1),
                              createVNode("td", { class: "px-4 py-2.5" }, [
                                createVNode("span", {
                                  class: ["px-2 py-0.5 rounded-full text-[10px] font-bold border capitalize", {
                                    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800": item.status === "published",
                                    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800": item.status === "draft",
                                    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800": item.status === "review",
                                    "bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-950/30 dark:text-gray-400 dark:border-gray-800": item.status === "archived"
                                  }]
                                }, toDisplayString(item.status), 3)
                              ]),
                              createVNode("td", { class: "px-4 py-2.5 text-right" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("kajian.show", item.uuid),
                                  class: "px-2.5 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-[11px] font-bold"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(" Detail ")
                                  ]),
                                  _: 1
                                }, 8, ["href"])
                              ])
                            ]);
                          }), 128))
                        ])
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-5 shadow-sm flex flex-col" }, [
                    createVNode("div", { class: "mb-3 pb-2 border-b border-gray-100 dark:border-gray-800" }, [
                      createVNode("h4", { class: "font-bold text-gray-900 dark:text-white text-sm" }, "Kajian Terpopuler"),
                      createVNode("p", { class: "text-[11px] text-gray-400" }, "Paling sering diunduh")
                    ]),
                    createVNode("div", { class: "space-y-2.5 flex-1" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(__props.popularKajians, (item, idx) => {
                        var _a, _b;
                        return openBlock(), createBlock("div", {
                          key: item.id,
                          class: "flex items-start gap-2.5 pb-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0"
                        }, [
                          createVNode("span", { class: "w-5 h-5 rounded text-[10px] font-bold flex items-center justify-center shrink-0 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 tabular-nums" }, toDisplayString(idx + 1), 1),
                          createVNode("div", { class: "min-w-0 flex-1" }, [
                            createVNode("h5", { class: "text-xs font-semibold text-gray-800 dark:text-gray-200 line-clamp-1 hover:underline" }, [
                              createVNode(unref(Link), {
                                href: _ctx.route("kajian.show", item.uuid)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.judul), 1)
                                ]),
                                _: 2
                              }, 1032, ["href"])
                            ]),
                            createVNode("p", { class: "text-[10px] text-gray-400 mt-0.5" }, toDisplayString((_a = item.tahun) == null ? void 0 : _a.tahun) + " · " + toDisplayString((_b = item.jenis_kajian) == null ? void 0 : _b.nama), 1)
                          ]),
                          createVNode("span", { class: "text-[11px] font-bold text-blue-600 dark:text-blue-400 flex items-center shrink-0 tabular-nums" }, [
                            createVNode(_component_Icon, {
                              icon: "solar:download-bold",
                              class: "w-3 h-3 mr-0.5"
                            }),
                            createTextVNode(toDisplayString(formatNum(item.download_count)), 1)
                          ])
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Backend/Dashboard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
