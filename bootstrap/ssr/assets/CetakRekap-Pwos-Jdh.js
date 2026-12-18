import { resolveComponent, unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { Head, Link } from "@inertiajs/vue3";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "CetakRekap",
  __ssrInlineRender: true,
  props: {
    data: { type: Array, default: () => [] },
    summary: { type: Object, default: () => ({ total_published: 0, total_views: 0, total_downloads: 0 }) },
    filterLabels: { type: Object, default: () => ({}) },
    printedAt: { type: String, default: "" },
    printedBy: { type: String, default: "" }
  },
  setup(__props) {
    const followUpLabel = (status) => {
      if (status === "diadopsi") return "Diadopsi";
      if (status === "proses") return "Proses";
      return "Belum";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Cetak Rekap Laporan Kajian" }, null, _parent));
      _push(`<div class="min-h-screen bg-gray-100 print:bg-white py-8 px-4 print:p-0" data-v-300fb71e><div class="max-w-5xl mx-auto mb-6 flex items-center justify-between gap-3 print:hidden" data-v-300fb71e>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("laporan.index"),
        class: "px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-md text-xs font-semibold inline-flex items-center gap-1.5"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:arrow-left-outline",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(` Kembali ke Laporan `);
          } else {
            return [
              createVNode(_component_Icon, {
                icon: "solar:arrow-left-outline",
                class: "w-4 h-4"
              }),
              createTextVNode(" Kembali ke Laporan ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button class="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md text-xs font-semibold inline-flex items-center gap-1.5" data-v-300fb71e>`);
      _push(ssrRenderComponent(_component_Icon, {
        icon: "solar:printer-bold",
        class: "w-4 h-4"
      }, null, _parent));
      _push(` Cetak / Simpan PDF </button></div><div class="max-w-5xl mx-auto bg-white border border-gray-200 print:border-0 p-8 md:p-10 text-gray-900 print-sheet" data-v-300fb71e><div class="flex items-center gap-4 border-b-2 border-gray-900 pb-4 mb-6" data-v-300fb71e><img src="/logo.png" alt="Logo Pemkot Samarinda" class="w-16 h-16 object-contain shrink-0" data-v-300fb71e><div class="flex-1 text-center" data-v-300fb71e><p class="text-xs font-semibold uppercase tracking-widest text-gray-600" data-v-300fb71e>Pemerintah Kota Samarinda</p><h1 class="text-lg font-bold uppercase tracking-wide text-gray-900 mt-0.5" data-v-300fb71e> Badan Perencanaan Pembangunan, Riset dan Inovasi Daerah </h1><p class="text-[11px] text-gray-500 mt-0.5" data-v-300fb71e> SIKAJIAN — Sistem Informasi Hasil Kajian &amp; Riset Bapperida Kota Samarinda </p></div><div class="w-16 shrink-0 hidden sm:block" data-v-300fb71e></div></div><div class="text-center mb-6" data-v-300fb71e><h2 class="text-base font-bold uppercase tracking-wide" data-v-300fb71e>Rekapitulasi Laporan Kajian Terbit</h2><p class="text-xs text-gray-500 mt-1" data-v-300fb71e> Bidang: <strong data-v-300fb71e>${ssrInterpolate(__props.filterLabels.bidang || "Semua Bidang")}</strong> • Jenis: <strong data-v-300fb71e>${ssrInterpolate(__props.filterLabels.jenis || "Semua Jenis")}</strong> • Tahun: <strong data-v-300fb71e>${ssrInterpolate(__props.filterLabels.tahun || "Semua Tahun")}</strong>`);
      if (__props.filterLabels.search) {
        _push(`<span data-v-300fb71e> • Kata Kunci: <strong data-v-300fb71e>${ssrInterpolate(__props.filterLabels.search)}</strong></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</p></div><div class="grid grid-cols-3 gap-4 mb-6" data-v-300fb71e><div class="border border-gray-200 rounded-md p-4 text-center" data-v-300fb71e><span class="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block" data-v-300fb71e>Kajian Terbit</span><span class="text-2xl font-bold text-gray-900 mt-1 block" data-v-300fb71e>${ssrInterpolate(__props.summary.total_published || 0)}</span></div><div class="border border-gray-200 rounded-md p-4 text-center" data-v-300fb71e><span class="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block" data-v-300fb71e>Total Kunjungan</span><span class="text-2xl font-bold text-gray-900 mt-1 block" data-v-300fb71e>${ssrInterpolate(__props.summary.total_views || 0)}</span></div><div class="border border-gray-200 rounded-md p-4 text-center" data-v-300fb71e><span class="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block" data-v-300fb71e>Total Unduhan</span><span class="text-2xl font-bold text-gray-900 mt-1 block" data-v-300fb71e>${ssrInterpolate(__props.summary.total_downloads || 0)}</span></div></div><table class="w-full border-collapse text-xs" data-v-300fb71e><thead data-v-300fb71e><tr class="bg-gray-100 text-gray-700 uppercase text-[10px] tracking-wider" data-v-300fb71e><th class="border border-gray-300 px-3 py-2 text-center w-10" data-v-300fb71e>No</th><th class="border border-gray-300 px-3 py-2 text-left" data-v-300fb71e>Judul Kajian</th><th class="border border-gray-300 px-3 py-2 text-left w-36" data-v-300fb71e>Bidang</th><th class="border border-gray-300 px-3 py-2 text-left w-28" data-v-300fb71e>Jenis</th><th class="border border-gray-300 px-3 py-2 text-center w-16" data-v-300fb71e>Tahun</th><th class="border border-gray-300 px-3 py-2 text-center w-24" data-v-300fb71e>Tindak Lanjut</th><th class="border border-gray-300 px-3 py-2 text-right w-16" data-v-300fb71e>Dilihat</th><th class="border border-gray-300 px-3 py-2 text-right w-16" data-v-300fb71e>Unduhan</th></tr></thead><tbody data-v-300fb71e>`);
      if (__props.data.length === 0) {
        _push(`<tr data-v-300fb71e><td colspan="8" class="border border-gray-300 px-4 py-8 text-center text-gray-500" data-v-300fb71e> Tidak ada data kajian terbit untuk filter yang dipilih. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(__props.data, (item, idx) => {
        var _a, _b, _c;
        _push(`<tr class="align-top" data-v-300fb71e><td class="border border-gray-300 px-3 py-2 text-center" data-v-300fb71e>${ssrInterpolate(idx + 1)}</td><td class="border border-gray-300 px-3 py-2 font-medium" data-v-300fb71e>${ssrInterpolate(item.judul)}</td><td class="border border-gray-300 px-3 py-2" data-v-300fb71e>${ssrInterpolate(((_a = item.bidang) == null ? void 0 : _a.nama) || "-")}</td><td class="border border-gray-300 px-3 py-2" data-v-300fb71e>${ssrInterpolate(((_b = item.jenis_kajian) == null ? void 0 : _b.nama) || "-")}</td><td class="border border-gray-300 px-3 py-2 text-center" data-v-300fb71e>${ssrInterpolate(((_c = item.tahun) == null ? void 0 : _c.tahun) || "-")}</td><td class="border border-gray-300 px-3 py-2 text-center" data-v-300fb71e>${ssrInterpolate(followUpLabel(item.tindak_lanjut_status))}</td><td class="border border-gray-300 px-3 py-2 text-right" data-v-300fb71e>${ssrInterpolate(item.view_count || 0)}</td><td class="border border-gray-300 px-3 py-2 text-right" data-v-300fb71e>${ssrInterpolate(item.download_count || 0)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table><div class="mt-8 pt-4 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500" data-v-300fb71e><span data-v-300fb71e>Dicetak oleh: <strong class="text-gray-700" data-v-300fb71e>${ssrInterpolate(__props.printedBy)}</strong></span><span data-v-300fb71e>Tanggal cetak: <strong class="text-gray-700" data-v-300fb71e>${ssrInterpolate(__props.printedAt)} WITA</strong></span></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Backend/Laporan/CetakRekap.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CetakRekap = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-300fb71e"]]);
export {
  CetakRekap as default
};
