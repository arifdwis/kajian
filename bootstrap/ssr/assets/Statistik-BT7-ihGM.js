import { ref, computed, resolveComponent, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrInterpolate, ssrRenderList, ssrRenderAttr } from "vue/server-renderer";
import { Head, Link, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./FrontendLayout-xWeMXlR8.js";
import Chart from "primevue/chart";
const _sfc_main = {
  __name: "Statistik",
  __ssrInlineRender: true,
  props: {
    summary: Object,
    charts: Object,
    topViewed: Array,
    topDownloaded: Array,
    bidangs: Array,
    tahuns: Array,
    filters: Object
  },
  setup(__props) {
    var _a, _b;
    const props = __props;
    const selectedTahun = ref(((_a = props.filters) == null ? void 0 : _a.tahun_id) || "");
    const selectedBidang = ref(((_b = props.filters) == null ? void 0 : _b.bidang_id) || "");
    const yearMetric = ref("value");
    const tahunOptions = computed(() => [
      { label: "Semua Tahun", value: "" },
      ...(props.tahuns || []).map((t) => ({ label: `Tahun ${t.tahun}`, value: String(t.id) }))
    ]);
    const bidangOptions = computed(() => [
      { label: "Semua Bidang", value: "" },
      ...(props.bidangs || []).map((b) => ({ label: b.nama, value: String(b.id) }))
    ]);
    const applyFilters = () => {
      router.get(
        route("portal.statistik"),
        {
          tahun_id: selectedTahun.value || void 0,
          bidang_id: selectedBidang.value || void 0
        },
        { preserveState: true, preserveScroll: true }
      );
    };
    const resetFilters = () => {
      selectedTahun.value = "";
      selectedBidang.value = "";
      applyFilters();
    };
    const formatNum = (val) => Number(val || 0).toLocaleString("id-ID");
    const yearMetricMeta = {
      value: { label: "Jumlah Kajian Terbit", color: "#5B6D49", hover: "#4A5A3B" },
      views: { label: "Total Kunjungan (Dilihat)", color: "#10B981", hover: "#059669" },
      downloads: { label: "Total Unduhan Berkas", color: "#3B82F6", hover: "#2563EB" }
    };
    const yearChartData = computed(() => {
      var _a2, _b2;
      const meta = yearMetricMeta[yearMetric.value];
      return {
        labels: (((_a2 = props.charts) == null ? void 0 : _a2.per_tahun) || []).map((item) => item.label),
        datasets: [
          {
            label: meta.label,
            backgroundColor: meta.color,
            hoverBackgroundColor: meta.hover,
            borderRadius: 6,
            data: (((_b2 = props.charts) == null ? void 0 : _b2.per_tahun) || []).map((item) => Number(item[yearMetric.value] || 0))
          }
        ]
      };
    });
    const barVerticalOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { mode: "index", intersect: false }
      },
      scales: {
        y: { beginAtZero: true, grid: { color: "rgba(156,163,175,0.16)", drawBorder: false }, ticks: { color: "#6B7280", precision: 0 } },
        x: { grid: { display: false }, ticks: { color: "#6B7280" } }
      }
    };
    const jenisChartData = computed(() => {
      var _a2, _b2;
      return {
        labels: (((_a2 = props.charts) == null ? void 0 : _a2.per_jenis) || []).map((item) => item.label),
        datasets: [
          {
            data: (((_b2 = props.charts) == null ? void 0 : _b2.per_jenis) || []).map((item) => Number(item.value || 0)),
            backgroundColor: ["#5B6D49", "#10B981", "#3B82F6", "#F59E0B", "#8B5CF6", "#EC4899", "#14B8A6"],
            borderWidth: 0
          }
        ]
      };
    });
    const doughnutOptions = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: "#6B7280", boxWidth: 10, padding: 12, font: { size: 11 } }
        }
      }
    };
    const bidangChartData = computed(() => {
      var _a2, _b2, _c;
      return {
        labels: (((_a2 = props.charts) == null ? void 0 : _a2.per_bidang) || []).map((item) => item.label),
        datasets: [
          {
            label: "Kajian Terbit",
            backgroundColor: "#10B981",
            hoverBackgroundColor: "#059669",
            borderRadius: 6,
            data: (((_b2 = props.charts) == null ? void 0 : _b2.per_bidang) || []).map((item) => Number(item.value || 0))
          },
          {
            label: "Unduhan",
            backgroundColor: "#3B82F6",
            hoverBackgroundColor: "#2563EB",
            borderRadius: 6,
            data: (((_c = props.charts) == null ? void 0 : _c.per_bidang) || []).map((item) => Number(item.downloads || 0))
          }
        ]
      };
    });
    const bidangChartOptions = {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "top", labels: { color: "#6B7280", boxWidth: 10, font: { size: 11 } } }
      },
      scales: {
        x: { beginAtZero: true, grid: { color: "rgba(156,163,175,0.16)", drawBorder: false }, ticks: { color: "#6B7280", precision: 0 } },
        y: { grid: { display: false }, ticks: { color: "#6B7280", font: { size: 11 } } }
      }
    };
    const trendChartData = computed(() => {
      var _a2, _b2, _c;
      return {
        labels: (((_a2 = props.charts) == null ? void 0 : _a2.trend) || []).map((item) => item.label),
        datasets: [
          {
            label: "Kunjungan (Log)",
            data: (((_b2 = props.charts) == null ? void 0 : _b2.trend) || []).map((item) => Number(item.views || 0)),
            borderColor: "#10B981",
            backgroundColor: "rgba(16,185,129,0.1)",
            fill: true,
            tension: 0.35,
            pointBackgroundColor: "#10B981"
          },
          {
            label: "Unduhan (Log)",
            data: (((_c = props.charts) == null ? void 0 : _c.trend) || []).map((item) => Number(item.downloads || 0)),
            borderColor: "#3B82F6",
            backgroundColor: "rgba(59,130,246,0.1)",
            fill: true,
            tension: 0.35,
            pointBackgroundColor: "#3B82F6"
          }
        ]
      };
    });
    const trendChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "top", labels: { color: "#6B7280", boxWidth: 10, font: { size: 11 } } },
        tooltip: { mode: "index", intersect: false }
      },
      scales: {
        y: { beginAtZero: true, grid: { color: "rgba(156,163,175,0.16)", drawBorder: false }, ticks: { color: "#6B7280", precision: 0 } },
        x: { grid: { display: false }, ticks: { color: "#6B7280" } }
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      const _component_SearchSelect = resolveComponent("SearchSelect");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Statistik Kajian & Riset" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="container mx-auto px-4 xl:px-0 py-10 space-y-6"${_scopeId}><div class="rounded-2xl border p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div${_scopeId}><span class="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border font-semibold inline-flex items-center gap-1.5" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)", "color": "var(--color-accent)" })}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:chart-2-bold-duotone",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(` Dashboard Statistik Publik </span><h1 class="text-2xl sm:text-3xl font-semibold mt-3" style="${ssrRenderStyle({ "font-family": "var(--font-display)", "color": "var(--color-ink)", "letter-spacing": "-0.02em" })}"${_scopeId}> Statistik &amp; Analitik <span style="${ssrRenderStyle({ "color": "var(--color-accent)" })}"${_scopeId}>Kajian Riset</span></h1><p class="text-xs sm:text-sm mt-1" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}> Visualisasi lengkap publikasi, distribusi per tahun, bidang, jenis kajian, serta aktivitas kunjungan &amp; unduhan berkas Bapperida Kota Samarinda. </p></div><div class="flex flex-wrap items-center gap-2 shrink-0 min-w-[320px]"${_scopeId}><div class="min-w-[155px]"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_SearchSelect, {
              modelValue: selectedTahun.value,
              "onUpdate:modelValue": ($event) => selectedTahun.value = $event,
              options: tahunOptions.value,
              placeholder: "Semua Tahun",
              onChange: applyFilters
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="min-w-[205px]"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_SearchSelect, {
              modelValue: selectedBidang.value,
              "onUpdate:modelValue": ($event) => selectedBidang.value = $event,
              options: bidangOptions.value,
              placeholder: "Semua Bidang",
              onChange: applyFilters
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            if (selectedTahun.value || selectedBidang.value) {
              _push2(`<button type="button" class="text-xs font-semibold px-3 py-2 rounded-sm border hover:opacity-80 transition" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)", "color": "var(--color-ink-2)" })}"${_scopeId}> Reset </button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3"${_scopeId}><div class="rounded-xl border p-4 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><span class="text-[10px] font-mono uppercase tracking-wider block" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Kajian Terbit</span><strong class="text-2xl font-bold block mt-1 tabular-nums" style="${ssrRenderStyle({ "color": "var(--color-accent)" })}"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_published))}</strong><span class="text-[10px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Dokumen publik</span></div><div class="rounded-xl border p-4 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><span class="text-[10px] font-mono uppercase tracking-wider block" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Total Kunjungan</span><strong class="text-2xl font-bold block mt-1 tabular-nums" style="${ssrRenderStyle({ "color": "#10B981" })}"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_views))}</strong><span class="text-[10px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Rata-rata ${ssrInterpolate(__props.summary.avg_views)}/kajian</span></div><div class="rounded-xl border p-4 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><span class="text-[10px] font-mono uppercase tracking-wider block" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Total Unduhan</span><strong class="text-2xl font-bold block mt-1 tabular-nums" style="${ssrRenderStyle({ "color": "#3B82F6" })}"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_downloads))}</strong><span class="text-[10px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Rata-rata ${ssrInterpolate(__props.summary.avg_downloads)}/kajian</span></div><div class="rounded-xl border p-4 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><span class="text-[10px] font-mono uppercase tracking-wider block" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Bidang Aktif</span><strong class="text-2xl font-bold block mt-1 tabular-nums" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_bidang))}</strong><span class="text-[10px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Rumpun penelitian</span></div><div class="rounded-xl border p-4 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><span class="text-[10px] font-mono uppercase tracking-wider block" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Jenis Kajian</span><strong class="text-2xl font-bold block mt-1 tabular-nums" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_jenis))}</strong><span class="text-[10px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Kategori dokumen</span></div><div class="rounded-xl border p-4 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><span class="text-[10px] font-mono uppercase tracking-wider block" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Tahun Data</span><strong class="text-2xl font-bold block mt-1 tabular-nums" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>${ssrInterpolate(formatNum(__props.summary.total_tahun))}</strong><span class="text-[10px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Periode tercatat</span></div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-4"${_scopeId}><div class="lg:col-span-2 rounded-xl border p-5 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4"${_scopeId}><div${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Kajian &amp; Riset per Tahun</h2><p class="text-[11px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Beralih metrik untuk membandingkan publikasi, kunjungan, dan unduhan tahunan</p></div><div class="inline-flex rounded-lg border p-0.5 gap-0.5" style="${ssrRenderStyle({ "border-color": "var(--color-rule)", "background-color": "var(--color-paper-2)" })}"${_scopeId}><button type="button" class="px-2.5 py-1 text-[11px] font-semibold rounded-md transition" style="${ssrRenderStyle(yearMetric.value === "value" ? { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" } : { color: "var(--color-ink-2)" })}"${_scopeId}> Kajian </button><button type="button" class="px-2.5 py-1 text-[11px] font-semibold rounded-md transition" style="${ssrRenderStyle(yearMetric.value === "views" ? { backgroundColor: "#10B981", color: "#fff" } : { color: "var(--color-ink-2)" })}"${_scopeId}> Dilihat </button><button type="button" class="px-2.5 py-1 text-[11px] font-semibold rounded-md transition" style="${ssrRenderStyle(yearMetric.value === "downloads" ? { backgroundColor: "#3B82F6", color: "#fff" } : { color: "var(--color-ink-2)" })}"${_scopeId}> Unduhan </button></div></div><div class="h-72 relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "bar",
              data: yearChartData.value,
              options: barVerticalOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="rounded-xl border p-5 shadow-sm flex flex-col" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="mb-4"${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Komposisi Jenis Kajian</h2><p class="text-[11px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Persentase dokumen menurut kategori</p></div><div class="h-72 flex items-center justify-center relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "doughnut",
              data: jenisChartData.value,
              options: doughnutOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-4"${_scopeId}><div class="rounded-xl border p-5 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="mb-4"${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Distribusi per Rumpun Bidang</h2><p class="text-[11px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Perbandingan jumlah kajian terbit dan total unduhan tiap bidang</p></div><div class="h-72 relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "bar",
              data: bidangChartData.value,
              options: bidangChartOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="rounded-xl border p-5 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="mb-4"${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Tren Aktivitas 6 Bulan Terakhir</h2><p class="text-[11px]" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Rekaman log kunjungan &amp; unduhan berkas per bulan</p></div><div class="h-72 relative"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Chart), {
              type: "line",
              data: trendChartData.value,
              options: trendChartOptions,
              class: "h-full w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-4"${_scopeId}><div class="rounded-xl border shadow-sm overflow-hidden" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="px-5 py-3.5 border-b" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)" })}"${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Rekapitulasi Tahunan</h2></div><div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs"${_scopeId}><thead class="text-[10px] font-mono uppercase tracking-wider border-b" style="${ssrRenderStyle({ "color": "var(--color-ink-2)", "border-color": "var(--color-rule)" })}"${_scopeId}><tr${_scopeId}><th class="px-4 py-2.5"${_scopeId}>Tahun</th><th class="px-4 py-2.5 text-right"${_scopeId}>Kajian</th><th class="px-4 py-2.5 text-right"${_scopeId}>Dilihat</th><th class="px-4 py-2.5 text-right"${_scopeId}>Unduh</th><th class="px-4 py-2.5 text-right"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y" style="${ssrRenderStyle({ "border-color": "var(--color-rule)" })}"${_scopeId}><!--[-->`);
            ssrRenderList(__props.charts.per_tahun, (item) => {
              _push2(`<tr${_scopeId}><td class="px-4 py-2.5 font-mono font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>${ssrInterpolate(item.label)}</td><td class="px-4 py-2.5 text-right font-bold tabular-nums" style="${ssrRenderStyle({ "color": "var(--color-accent)" })}"${_scopeId}>${ssrInterpolate(formatNum(item.value))}</td><td class="px-4 py-2.5 text-right tabular-nums" style="${ssrRenderStyle({ "color": "#10B981" })}"${_scopeId}>${ssrInterpolate(formatNum(item.views))}</td><td class="px-4 py-2.5 text-right tabular-nums" style="${ssrRenderStyle({ "color": "#3B82F6" })}"${_scopeId}>${ssrInterpolate(formatNum(item.downloads))}</td><td class="px-4 py-2.5 text-right"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("portal.kajian", { tahun_id: item.id }),
                class: "text-[11px] font-semibold hover:underline",
                style: { "color": "var(--color-accent)" }
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Lihat →`);
                  } else {
                    return [
                      createTextVNode("Lihat →")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div></div><div class="rounded-xl border shadow-sm overflow-hidden" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="px-5 py-3.5 border-b" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)" })}"${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Rekapitulasi per Bidang</h2></div><div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs"${_scopeId}><thead class="text-[10px] font-mono uppercase tracking-wider border-b" style="${ssrRenderStyle({ "color": "var(--color-ink-2)", "border-color": "var(--color-rule)" })}"${_scopeId}><tr${_scopeId}><th class="px-4 py-2.5"${_scopeId}>Bidang</th><th class="px-4 py-2.5 text-right"${_scopeId}>Kajian</th><th class="px-4 py-2.5 text-right"${_scopeId}>Dilihat</th><th class="px-4 py-2.5 text-right"${_scopeId}>Unduh</th><th class="px-4 py-2.5 text-right"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y" style="${ssrRenderStyle({ "border-color": "var(--color-rule)" })}"${_scopeId}><!--[-->`);
            ssrRenderList(__props.charts.per_bidang, (item) => {
              _push2(`<tr${_scopeId}><td class="px-4 py-2.5 font-semibold max-w-[200px] truncate" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${ssrRenderAttr("title", item.label)}${_scopeId}>${ssrInterpolate(item.label)}</td><td class="px-4 py-2.5 text-right font-bold tabular-nums" style="${ssrRenderStyle({ "color": "var(--color-accent)" })}"${_scopeId}>${ssrInterpolate(formatNum(item.value))}</td><td class="px-4 py-2.5 text-right tabular-nums" style="${ssrRenderStyle({ "color": "#10B981" })}"${_scopeId}>${ssrInterpolate(formatNum(item.views))}</td><td class="px-4 py-2.5 text-right tabular-nums" style="${ssrRenderStyle({ "color": "#3B82F6" })}"${_scopeId}>${ssrInterpolate(formatNum(item.downloads))}</td><td class="px-4 py-2.5 text-right"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("portal.kajian", { bidang_id: item.id }),
                class: "text-[11px] font-semibold hover:underline",
                style: { "color": "var(--color-accent)" }
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Lihat →`);
                  } else {
                    return [
                      createTextVNode("Lihat →")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div></div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-4"${_scopeId}><div class="rounded-xl border p-5 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="flex items-center justify-between pb-3 mb-3 border-b" style="${ssrRenderStyle({ "border-color": "var(--color-rule)" })}"${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Top 10 Paling Banyak Dilihat</h2>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:eye-bold-duotone",
              class: "w-4 h-4",
              style: { "color": "#10B981" }
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="space-y-2.5"${_scopeId}>`);
            if (__props.topViewed.length === 0) {
              _push2(`<div class="text-xs text-center py-6" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Belum ada data kajian.</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(__props.topViewed, (item, idx) => {
              var _a2, _b2;
              _push2(`<div class="flex items-start gap-3 pb-2.5 border-b last:border-0 last:pb-0" style="${ssrRenderStyle({ "border-color": "var(--color-rule)" })}"${_scopeId}><span class="w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "color": "var(--color-ink)" })}"${_scopeId}>${ssrInterpolate(idx + 1)}</span><div class="min-w-0 flex-1"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("portal.detail", item.slug),
                class: "text-xs font-semibold line-clamp-1 hover:underline",
                style: { "color": "var(--color-ink)" }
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
              _push2(`<p class="text-[10px] mt-0.5" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>${ssrInterpolate((_a2 = item.tahun) == null ? void 0 : _a2.tahun)} · ${ssrInterpolate((_b2 = item.bidang) == null ? void 0 : _b2.nama)}</p></div><span class="text-xs font-bold tabular-nums shrink-0" style="${ssrRenderStyle({ "color": "#10B981" })}"${_scopeId}>${ssrInterpolate(formatNum(item.view_count))}</span></div>`);
            });
            _push2(`<!--]--></div></div><div class="rounded-xl border p-5 shadow-sm" style="${ssrRenderStyle({ "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" })}"${_scopeId}><div class="flex items-center justify-between pb-3 mb-3 border-b" style="${ssrRenderStyle({ "border-color": "var(--color-rule)" })}"${_scopeId}><h2 class="text-sm font-bold" style="${ssrRenderStyle({ "color": "var(--color-ink)" })}"${_scopeId}>Top 10 Paling Banyak Diunduh</h2>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:download-bold-duotone",
              class: "w-4 h-4",
              style: { "color": "#3B82F6" }
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="space-y-2.5"${_scopeId}>`);
            if (__props.topDownloaded.length === 0) {
              _push2(`<div class="text-xs text-center py-6" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>Belum ada data kajian.</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(__props.topDownloaded, (item, idx) => {
              var _a2, _b2;
              _push2(`<div class="flex items-start gap-3 pb-2.5 border-b last:border-0 last:pb-0" style="${ssrRenderStyle({ "border-color": "var(--color-rule)" })}"${_scopeId}><span class="w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "color": "var(--color-ink)" })}"${_scopeId}>${ssrInterpolate(idx + 1)}</span><div class="min-w-0 flex-1"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("portal.detail", item.slug),
                class: "text-xs font-semibold line-clamp-1 hover:underline",
                style: { "color": "var(--color-ink)" }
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
              _push2(`<p class="text-[10px] mt-0.5" style="${ssrRenderStyle({ "color": "var(--color-ink-2)" })}"${_scopeId}>${ssrInterpolate((_a2 = item.tahun) == null ? void 0 : _a2.tahun)} · ${ssrInterpolate((_b2 = item.bidang) == null ? void 0 : _b2.nama)}</p></div><span class="text-xs font-bold tabular-nums shrink-0" style="${ssrRenderStyle({ "color": "#3B82F6" })}"${_scopeId}>${ssrInterpolate(formatNum(item.download_count))}</span></div>`);
            });
            _push2(`<!--]--></div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "container mx-auto px-4 xl:px-0 py-10 space-y-6" }, [
                createVNode("div", {
                  class: "rounded-2xl border p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5",
                  style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                }, [
                  createVNode("div", null, [
                    createVNode("span", {
                      class: "font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border font-semibold inline-flex items-center gap-1.5",
                      style: { "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)", "color": "var(--color-accent)" }
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:chart-2-bold-duotone",
                        class: "w-3.5 h-3.5"
                      }),
                      createTextVNode(" Dashboard Statistik Publik ")
                    ]),
                    createVNode("h1", {
                      class: "text-2xl sm:text-3xl font-semibold mt-3",
                      style: { "font-family": "var(--font-display)", "color": "var(--color-ink)", "letter-spacing": "-0.02em" }
                    }, [
                      createTextVNode(" Statistik & Analitik "),
                      createVNode("span", { style: { "color": "var(--color-accent)" } }, "Kajian Riset")
                    ]),
                    createVNode("p", {
                      class: "text-xs sm:text-sm mt-1",
                      style: { "color": "var(--color-ink-2)" }
                    }, " Visualisasi lengkap publikasi, distribusi per tahun, bidang, jenis kajian, serta aktivitas kunjungan & unduhan berkas Bapperida Kota Samarinda. ")
                  ]),
                  createVNode("div", { class: "flex flex-wrap items-center gap-2 shrink-0 min-w-[320px]" }, [
                    createVNode("div", { class: "min-w-[155px]" }, [
                      createVNode(_component_SearchSelect, {
                        modelValue: selectedTahun.value,
                        "onUpdate:modelValue": ($event) => selectedTahun.value = $event,
                        options: tahunOptions.value,
                        placeholder: "Semua Tahun",
                        onChange: applyFilters
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                    ]),
                    createVNode("div", { class: "min-w-[205px]" }, [
                      createVNode(_component_SearchSelect, {
                        modelValue: selectedBidang.value,
                        "onUpdate:modelValue": ($event) => selectedBidang.value = $event,
                        options: bidangOptions.value,
                        placeholder: "Semua Bidang",
                        onChange: applyFilters
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                    ]),
                    selectedTahun.value || selectedBidang.value ? (openBlock(), createBlock("button", {
                      key: 0,
                      type: "button",
                      onClick: resetFilters,
                      class: "text-xs font-semibold px-3 py-2 rounded-sm border hover:opacity-80 transition",
                      style: { "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)", "color": "var(--color-ink-2)" }
                    }, " Reset ")) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3" }, [
                  createVNode("div", {
                    class: "rounded-xl border p-4 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("span", {
                      class: "text-[10px] font-mono uppercase tracking-wider block",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Kajian Terbit"),
                    createVNode("strong", {
                      class: "text-2xl font-bold block mt-1 tabular-nums",
                      style: { "color": "var(--color-accent)" }
                    }, toDisplayString(formatNum(__props.summary.total_published)), 1),
                    createVNode("span", {
                      class: "text-[10px]",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Dokumen publik")
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-4 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("span", {
                      class: "text-[10px] font-mono uppercase tracking-wider block",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Total Kunjungan"),
                    createVNode("strong", {
                      class: "text-2xl font-bold block mt-1 tabular-nums",
                      style: { "color": "#10B981" }
                    }, toDisplayString(formatNum(__props.summary.total_views)), 1),
                    createVNode("span", {
                      class: "text-[10px]",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Rata-rata " + toDisplayString(__props.summary.avg_views) + "/kajian", 1)
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-4 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("span", {
                      class: "text-[10px] font-mono uppercase tracking-wider block",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Total Unduhan"),
                    createVNode("strong", {
                      class: "text-2xl font-bold block mt-1 tabular-nums",
                      style: { "color": "#3B82F6" }
                    }, toDisplayString(formatNum(__props.summary.total_downloads)), 1),
                    createVNode("span", {
                      class: "text-[10px]",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Rata-rata " + toDisplayString(__props.summary.avg_downloads) + "/kajian", 1)
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-4 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("span", {
                      class: "text-[10px] font-mono uppercase tracking-wider block",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Bidang Aktif"),
                    createVNode("strong", {
                      class: "text-2xl font-bold block mt-1 tabular-nums",
                      style: { "color": "var(--color-ink)" }
                    }, toDisplayString(formatNum(__props.summary.total_bidang)), 1),
                    createVNode("span", {
                      class: "text-[10px]",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Rumpun penelitian")
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-4 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("span", {
                      class: "text-[10px] font-mono uppercase tracking-wider block",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Jenis Kajian"),
                    createVNode("strong", {
                      class: "text-2xl font-bold block mt-1 tabular-nums",
                      style: { "color": "var(--color-ink)" }
                    }, toDisplayString(formatNum(__props.summary.total_jenis)), 1),
                    createVNode("span", {
                      class: "text-[10px]",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Kategori dokumen")
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-4 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("span", {
                      class: "text-[10px] font-mono uppercase tracking-wider block",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Tahun Data"),
                    createVNode("strong", {
                      class: "text-2xl font-bold block mt-1 tabular-nums",
                      style: { "color": "var(--color-ink)" }
                    }, toDisplayString(formatNum(__props.summary.total_tahun)), 1),
                    createVNode("span", {
                      class: "text-[10px]",
                      style: { "color": "var(--color-ink-2)" }
                    }, "Periode tercatat")
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-3 gap-4" }, [
                  createVNode("div", {
                    class: "lg:col-span-2 rounded-xl border p-5 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4" }, [
                      createVNode("div", null, [
                        createVNode("h2", {
                          class: "text-sm font-bold",
                          style: { "color": "var(--color-ink)" }
                        }, "Kajian & Riset per Tahun"),
                        createVNode("p", {
                          class: "text-[11px]",
                          style: { "color": "var(--color-ink-2)" }
                        }, "Beralih metrik untuk membandingkan publikasi, kunjungan, dan unduhan tahunan")
                      ]),
                      createVNode("div", {
                        class: "inline-flex rounded-lg border p-0.5 gap-0.5",
                        style: { "border-color": "var(--color-rule)", "background-color": "var(--color-paper-2)" }
                      }, [
                        createVNode("button", {
                          type: "button",
                          onClick: ($event) => yearMetric.value = "value",
                          class: "px-2.5 py-1 text-[11px] font-semibold rounded-md transition",
                          style: yearMetric.value === "value" ? { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" } : { color: "var(--color-ink-2)" }
                        }, " Kajian ", 12, ["onClick"]),
                        createVNode("button", {
                          type: "button",
                          onClick: ($event) => yearMetric.value = "views",
                          class: "px-2.5 py-1 text-[11px] font-semibold rounded-md transition",
                          style: yearMetric.value === "views" ? { backgroundColor: "#10B981", color: "#fff" } : { color: "var(--color-ink-2)" }
                        }, " Dilihat ", 12, ["onClick"]),
                        createVNode("button", {
                          type: "button",
                          onClick: ($event) => yearMetric.value = "downloads",
                          class: "px-2.5 py-1 text-[11px] font-semibold rounded-md transition",
                          style: yearMetric.value === "downloads" ? { backgroundColor: "#3B82F6", color: "#fff" } : { color: "var(--color-ink-2)" }
                        }, " Unduhan ", 12, ["onClick"])
                      ])
                    ]),
                    createVNode("div", { class: "h-72 relative" }, [
                      createVNode(unref(Chart), {
                        type: "bar",
                        data: yearChartData.value,
                        options: barVerticalOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-5 shadow-sm flex flex-col",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("h2", {
                        class: "text-sm font-bold",
                        style: { "color": "var(--color-ink)" }
                      }, "Komposisi Jenis Kajian"),
                      createVNode("p", {
                        class: "text-[11px]",
                        style: { "color": "var(--color-ink-2)" }
                      }, "Persentase dokumen menurut kategori")
                    ]),
                    createVNode("div", { class: "h-72 flex items-center justify-center relative" }, [
                      createVNode(unref(Chart), {
                        type: "doughnut",
                        data: jenisChartData.value,
                        options: doughnutOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-4" }, [
                  createVNode("div", {
                    class: "rounded-xl border p-5 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("h2", {
                        class: "text-sm font-bold",
                        style: { "color": "var(--color-ink)" }
                      }, "Distribusi per Rumpun Bidang"),
                      createVNode("p", {
                        class: "text-[11px]",
                        style: { "color": "var(--color-ink-2)" }
                      }, "Perbandingan jumlah kajian terbit dan total unduhan tiap bidang")
                    ]),
                    createVNode("div", { class: "h-72 relative" }, [
                      createVNode(unref(Chart), {
                        type: "bar",
                        data: bidangChartData.value,
                        options: bidangChartOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-5 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("h2", {
                        class: "text-sm font-bold",
                        style: { "color": "var(--color-ink)" }
                      }, "Tren Aktivitas 6 Bulan Terakhir"),
                      createVNode("p", {
                        class: "text-[11px]",
                        style: { "color": "var(--color-ink-2)" }
                      }, "Rekaman log kunjungan & unduhan berkas per bulan")
                    ]),
                    createVNode("div", { class: "h-72 relative" }, [
                      createVNode(unref(Chart), {
                        type: "line",
                        data: trendChartData.value,
                        options: trendChartOptions,
                        class: "h-full w-full"
                      }, null, 8, ["data"])
                    ])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-4" }, [
                  createVNode("div", {
                    class: "rounded-xl border shadow-sm overflow-hidden",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", {
                      class: "px-5 py-3.5 border-b",
                      style: { "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)" }
                    }, [
                      createVNode("h2", {
                        class: "text-sm font-bold",
                        style: { "color": "var(--color-ink)" }
                      }, "Rekapitulasi Tahunan")
                    ]),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "w-full text-left text-xs" }, [
                        createVNode("thead", {
                          class: "text-[10px] font-mono uppercase tracking-wider border-b",
                          style: { "color": "var(--color-ink-2)", "border-color": "var(--color-rule)" }
                        }, [
                          createVNode("tr", null, [
                            createVNode("th", { class: "px-4 py-2.5" }, "Tahun"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Kajian"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Dilihat"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Unduh"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Aksi")
                          ])
                        ]),
                        createVNode("tbody", {
                          class: "divide-y",
                          style: { "border-color": "var(--color-rule)" }
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.charts.per_tahun, (item) => {
                            return openBlock(), createBlock("tr", {
                              key: "t-" + item.label
                            }, [
                              createVNode("td", {
                                class: "px-4 py-2.5 font-mono font-bold",
                                style: { "color": "var(--color-ink)" }
                              }, toDisplayString(item.label), 1),
                              createVNode("td", {
                                class: "px-4 py-2.5 text-right font-bold tabular-nums",
                                style: { "color": "var(--color-accent)" }
                              }, toDisplayString(formatNum(item.value)), 1),
                              createVNode("td", {
                                class: "px-4 py-2.5 text-right tabular-nums",
                                style: { "color": "#10B981" }
                              }, toDisplayString(formatNum(item.views)), 1),
                              createVNode("td", {
                                class: "px-4 py-2.5 text-right tabular-nums",
                                style: { "color": "#3B82F6" }
                              }, toDisplayString(formatNum(item.downloads)), 1),
                              createVNode("td", { class: "px-4 py-2.5 text-right" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("portal.kajian", { tahun_id: item.id }),
                                  class: "text-[11px] font-semibold hover:underline",
                                  style: { "color": "var(--color-accent)" }
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("Lihat →")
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
                  createVNode("div", {
                    class: "rounded-xl border shadow-sm overflow-hidden",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", {
                      class: "px-5 py-3.5 border-b",
                      style: { "background-color": "var(--color-paper-2)", "border-color": "var(--color-rule)" }
                    }, [
                      createVNode("h2", {
                        class: "text-sm font-bold",
                        style: { "color": "var(--color-ink)" }
                      }, "Rekapitulasi per Bidang")
                    ]),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "w-full text-left text-xs" }, [
                        createVNode("thead", {
                          class: "text-[10px] font-mono uppercase tracking-wider border-b",
                          style: { "color": "var(--color-ink-2)", "border-color": "var(--color-rule)" }
                        }, [
                          createVNode("tr", null, [
                            createVNode("th", { class: "px-4 py-2.5" }, "Bidang"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Kajian"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Dilihat"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Unduh"),
                            createVNode("th", { class: "px-4 py-2.5 text-right" }, "Aksi")
                          ])
                        ]),
                        createVNode("tbody", {
                          class: "divide-y",
                          style: { "border-color": "var(--color-rule)" }
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.charts.per_bidang, (item) => {
                            return openBlock(), createBlock("tr", {
                              key: "b-" + item.id
                            }, [
                              createVNode("td", {
                                class: "px-4 py-2.5 font-semibold max-w-[200px] truncate",
                                style: { "color": "var(--color-ink)" },
                                title: item.label
                              }, toDisplayString(item.label), 9, ["title"]),
                              createVNode("td", {
                                class: "px-4 py-2.5 text-right font-bold tabular-nums",
                                style: { "color": "var(--color-accent)" }
                              }, toDisplayString(formatNum(item.value)), 1),
                              createVNode("td", {
                                class: "px-4 py-2.5 text-right tabular-nums",
                                style: { "color": "#10B981" }
                              }, toDisplayString(formatNum(item.views)), 1),
                              createVNode("td", {
                                class: "px-4 py-2.5 text-right tabular-nums",
                                style: { "color": "#3B82F6" }
                              }, toDisplayString(formatNum(item.downloads)), 1),
                              createVNode("td", { class: "px-4 py-2.5 text-right" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("portal.kajian", { bidang_id: item.id }),
                                  class: "text-[11px] font-semibold hover:underline",
                                  style: { "color": "var(--color-accent)" }
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("Lihat →")
                                  ]),
                                  _: 1
                                }, 8, ["href"])
                              ])
                            ]);
                          }), 128))
                        ])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-2 gap-4" }, [
                  createVNode("div", {
                    class: "rounded-xl border p-5 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", {
                      class: "flex items-center justify-between pb-3 mb-3 border-b",
                      style: { "border-color": "var(--color-rule)" }
                    }, [
                      createVNode("h2", {
                        class: "text-sm font-bold",
                        style: { "color": "var(--color-ink)" }
                      }, "Top 10 Paling Banyak Dilihat"),
                      createVNode(_component_Icon, {
                        icon: "solar:eye-bold-duotone",
                        class: "w-4 h-4",
                        style: { "color": "#10B981" }
                      })
                    ]),
                    createVNode("div", { class: "space-y-2.5" }, [
                      __props.topViewed.length === 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-xs text-center py-6",
                        style: { "color": "var(--color-ink-2)" }
                      }, "Belum ada data kajian.")) : createCommentVNode("", true),
                      (openBlock(true), createBlock(Fragment, null, renderList(__props.topViewed, (item, idx) => {
                        var _a2, _b2;
                        return openBlock(), createBlock("div", {
                          key: "tv-" + item.id,
                          class: "flex items-start gap-3 pb-2.5 border-b last:border-0 last:pb-0",
                          style: { "border-color": "var(--color-rule)" }
                        }, [
                          createVNode("span", {
                            class: "w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums",
                            style: { "background-color": "var(--color-paper-2)", "color": "var(--color-ink)" }
                          }, toDisplayString(idx + 1), 1),
                          createVNode("div", { class: "min-w-0 flex-1" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("portal.detail", item.slug),
                              class: "text-xs font-semibold line-clamp-1 hover:underline",
                              style: { "color": "var(--color-ink)" }
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.judul), 1)
                              ]),
                              _: 2
                            }, 1032, ["href"]),
                            createVNode("p", {
                              class: "text-[10px] mt-0.5",
                              style: { "color": "var(--color-ink-2)" }
                            }, toDisplayString((_a2 = item.tahun) == null ? void 0 : _a2.tahun) + " · " + toDisplayString((_b2 = item.bidang) == null ? void 0 : _b2.nama), 1)
                          ]),
                          createVNode("span", {
                            class: "text-xs font-bold tabular-nums shrink-0",
                            style: { "color": "#10B981" }
                          }, toDisplayString(formatNum(item.view_count)), 1)
                        ]);
                      }), 128))
                    ])
                  ]),
                  createVNode("div", {
                    class: "rounded-xl border p-5 shadow-sm",
                    style: { "background-color": "var(--color-paper)", "border-color": "var(--color-rule)" }
                  }, [
                    createVNode("div", {
                      class: "flex items-center justify-between pb-3 mb-3 border-b",
                      style: { "border-color": "var(--color-rule)" }
                    }, [
                      createVNode("h2", {
                        class: "text-sm font-bold",
                        style: { "color": "var(--color-ink)" }
                      }, "Top 10 Paling Banyak Diunduh"),
                      createVNode(_component_Icon, {
                        icon: "solar:download-bold-duotone",
                        class: "w-4 h-4",
                        style: { "color": "#3B82F6" }
                      })
                    ]),
                    createVNode("div", { class: "space-y-2.5" }, [
                      __props.topDownloaded.length === 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-xs text-center py-6",
                        style: { "color": "var(--color-ink-2)" }
                      }, "Belum ada data kajian.")) : createCommentVNode("", true),
                      (openBlock(true), createBlock(Fragment, null, renderList(__props.topDownloaded, (item, idx) => {
                        var _a2, _b2;
                        return openBlock(), createBlock("div", {
                          key: "td-" + item.id,
                          class: "flex items-start gap-3 pb-2.5 border-b last:border-0 last:pb-0",
                          style: { "border-color": "var(--color-rule)" }
                        }, [
                          createVNode("span", {
                            class: "w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums",
                            style: { "background-color": "var(--color-paper-2)", "color": "var(--color-ink)" }
                          }, toDisplayString(idx + 1), 1),
                          createVNode("div", { class: "min-w-0 flex-1" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("portal.detail", item.slug),
                              class: "text-xs font-semibold line-clamp-1 hover:underline",
                              style: { "color": "var(--color-ink)" }
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.judul), 1)
                              ]),
                              _: 2
                            }, 1032, ["href"]),
                            createVNode("p", {
                              class: "text-[10px] mt-0.5",
                              style: { "color": "var(--color-ink-2)" }
                            }, toDisplayString((_a2 = item.tahun) == null ? void 0 : _a2.tahun) + " · " + toDisplayString((_b2 = item.bidang) == null ? void 0 : _b2.nama), 1)
                          ]),
                          createVNode("span", {
                            class: "text-xs font-bold tabular-nums shrink-0",
                            style: { "color": "#3B82F6" }
                          }, toDisplayString(formatNum(item.download_count)), 1)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Frontend/Portal/Statistik.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
