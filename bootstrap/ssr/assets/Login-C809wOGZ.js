import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { Head, Link } from "@inertiajs/vue3";
import { Icon } from "@iconify/vue";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "Login",
  __ssrInlineRender: true,
  setup(__props) {
    const featuredKajians = [
      {
        id: 1,
        bidang: "Perencanaan & Tata Ruang",
        judul: "Kajian Dampak Statistika & Penataan Wilayah Kecamatan Samarinda Kota",
        tahun: "2025",
        icon: "solar:pie-chart-2-bold-duotone",
        badgeColor: "bg-emerald-950 text-emerald-300 border-emerald-800"
      },
      {
        id: 2,
        bidang: "Ekonomi & Kemasyarakatan",
        judul: "Analisis Valuasi & Potensi Perikanan Kecamatan Loa Janan Ilir",
        tahun: "2025",
        icon: "solar:shop-2-bold-duotone",
        badgeColor: "bg-blue-950 text-blue-300 border-blue-800"
      },
      {
        id: 3,
        bidang: "Infrastruktur & Lingkungan",
        judul: "Studi Efektivitas Pengembangan Pertamanan & RTH Kecamatan Palaran",
        tahun: "2024",
        icon: "solar:leaf-bold-duotone",
        badgeColor: "bg-teal-950 text-teal-300 border-teal-800"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Autentikasi SSO - SIKAJIAN Samarinda" }, null, _parent));
      _push(`<div class="min-h-screen grid grid-cols-1 lg:grid-cols-12 font-sans bg-slate-900 text-slate-100 overflow-hidden" data-v-69ba7cfb><div class="hidden lg:flex lg:col-span-7 xl:col-span-7 relative flex-col justify-between p-10 xl:p-14 overflow-hidden border-r border-slate-800 bg-slate-900" data-v-69ba7cfb><div class="relative z-10 flex items-center justify-between" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: "flex items-center gap-3.5 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 p-2 flex items-center justify-center shadow-sm" data-v-69ba7cfb${_scopeId}><img src="/img/logo-samarinda.png" alt="Lambang Kota Samarinda" class="w-full h-full object-contain" data-v-69ba7cfb${_scopeId}></div><div data-v-69ba7cfb${_scopeId}><div class="flex items-center gap-2" data-v-69ba7cfb${_scopeId}><span class="font-bold text-lg tracking-tight text-white font-display" data-v-69ba7cfb${_scopeId}>SIKAJIAN</span><span class="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-bold bg-emerald-950 text-emerald-400 border border-emerald-800" data-v-69ba7cfb${_scopeId}>Official</span></div><span class="block text-[11px] text-slate-400 font-medium tracking-wide" data-v-69ba7cfb${_scopeId}>BAPPERIDA Kota Samarinda</span></div>`);
          } else {
            return [
              createVNode("div", { class: "w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 p-2 flex items-center justify-center shadow-sm" }, [
                createVNode("img", {
                  src: "/img/logo-samarinda.png",
                  alt: "Lambang Kota Samarinda",
                  class: "w-full h-full object-contain"
                })
              ]),
              createVNode("div", null, [
                createVNode("div", { class: "flex items-center gap-2" }, [
                  createVNode("span", { class: "font-bold text-lg tracking-tight text-white font-display" }, "SIKAJIAN"),
                  createVNode("span", { class: "px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-bold bg-emerald-950 text-emerald-400 border border-emerald-800" }, "Official")
                ]),
                createVNode("span", { class: "block text-[11px] text-slate-400 font-medium tracking-wide" }, "BAPPERIDA Kota Samarinda")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Icon), {
              icon: "solar:alt-arrow-left-bold",
              class: "w-4 h-4 text-slate-300"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-69ba7cfb${_scopeId}>Kembali ke Portal Publik</span>`);
          } else {
            return [
              createVNode(unref(Icon), {
                icon: "solar:alt-arrow-left-bold",
                class: "w-4 h-4 text-slate-300"
              }),
              createVNode("span", null, "Kembali ke Portal Publik")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="relative z-10 my-auto py-10 max-w-2xl" data-v-69ba7cfb><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-slate-800 text-emerald-400 border border-slate-700 mb-6" data-v-69ba7cfb><span class="w-2 h-2 rounded-full bg-emerald-500" data-v-69ba7cfb></span><span data-v-69ba7cfb>REPOSITORI KAJIAN &amp; POLICY BRIEF</span></div><h1 class="text-3xl xl:text-4xl font-bold tracking-tight leading-snug text-white font-display mb-4" data-v-69ba7cfb> Wadah Publikasi Kebijakan Berbasis <br class="hidden xl:inline" data-v-69ba7cfb><span class="text-emerald-400" data-v-69ba7cfb>Data &amp; Riset Akademis.</span></h1><p class="text-slate-400 text-sm leading-relaxed mb-8" data-v-69ba7cfb> Aplikasi Sistem Informasi Kajian dan Riset (SIKAJIAN) memfasilitasi transparansi publikasi hasil penelitian ilmiah, naskah akademis, dan kajian strategis pembangunan Pemerintah Kota Samarinda. </p><div class="space-y-3" data-v-69ba7cfb><div class="flex items-center justify-between text-xs text-slate-400 font-mono uppercase tracking-wider mb-1" data-v-69ba7cfb><span data-v-69ba7cfb>♦ Sorotan Kajian Terbaru</span><span data-v-69ba7cfb>Samarinda Pusat Peradaban</span></div><div class="grid grid-cols-1 gap-3" data-v-69ba7cfb><!--[-->`);
      ssrRenderList(featuredKajians, (item) => {
        _push(`<div class="p-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 transition-colors cursor-default group" data-v-69ba7cfb><div class="flex items-start gap-3.5" data-v-69ba7cfb><div class="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800/80 text-emerald-400 flex items-center justify-center shrink-0 shadow-sm" data-v-69ba7cfb>`);
        _push(ssrRenderComponent(unref(Icon), {
          icon: item.icon,
          class: "w-6 h-6 text-emerald-400"
        }, null, _parent));
        _push(`</div><div class="flex-1 min-w-0" data-v-69ba7cfb><div class="flex items-center gap-2 mb-1" data-v-69ba7cfb><span class="${ssrRenderClass(["px-2 py-0.5 rounded text-[10px] font-semibold border", item.badgeColor])}" data-v-69ba7cfb>${ssrInterpolate(item.bidang)}</span><span class="text-[10px] text-slate-400 font-mono" data-v-69ba7cfb>${ssrInterpolate(item.tahun)}</span></div><h4 class="text-xs font-medium text-slate-200 truncate group-hover:text-white transition-colors" data-v-69ba7cfb>${ssrInterpolate(item.judul)}</h4></div></div></div>`);
      });
      _push(`<!--]--></div></div></div><div class="relative z-10 pt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400" data-v-69ba7cfb><div class="flex items-center gap-6" data-v-69ba7cfb><div data-v-69ba7cfb><span class="block text-base font-bold text-white font-mono" data-v-69ba7cfb>100+</span><span class="text-[10px] uppercase font-mono tracking-wider text-slate-400" data-v-69ba7cfb>Kajian Terbit</span></div><div class="w-px h-8 bg-slate-800" data-v-69ba7cfb></div><div data-v-69ba7cfb><span class="block text-base font-bold text-white font-mono" data-v-69ba7cfb>10</span><span class="text-[10px] uppercase font-mono tracking-wider text-slate-400" data-v-69ba7cfb>Rumpun Bidang</span></div><div class="w-px h-8 bg-slate-800" data-v-69ba7cfb></div><div data-v-69ba7cfb><span class="block text-base font-bold text-emerald-400 font-mono" data-v-69ba7cfb>100%</span><span class="text-[10px] uppercase font-mono tracking-wider text-slate-400" data-v-69ba7cfb>Transparansi</span></div></div><p class="text-[11px] text-slate-400 font-mono" data-v-69ba7cfb> © 2026 BAPPERIDA Kota Samarinda </p></div></div><div class="lg:col-span-5 xl:col-span-5 flex flex-col justify-between p-6 sm:p-10 xl:p-12 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative z-20 min-h-screen lg:min-h-0" data-v-69ba7cfb><div class="flex items-center justify-between lg:hidden mb-8" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: "flex items-center gap-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img src="/img/logo-samarinda.png" alt="Samarinda" class="w-8 h-8 object-contain" data-v-69ba7cfb${_scopeId}><div class="leading-tight" data-v-69ba7cfb${_scopeId}><span class="font-bold text-base block text-slate-900 dark:text-white font-display" data-v-69ba7cfb${_scopeId}>SIKAJIAN</span><span class="text-[10px] text-slate-500 font-mono uppercase" data-v-69ba7cfb${_scopeId}>BAPPERIDA SAMARINDA</span></div>`);
          } else {
            return [
              createVNode("img", {
                src: "/img/logo-samarinda.png",
                alt: "Samarinda",
                class: "w-8 h-8 object-contain"
              }),
              createVNode("div", { class: "leading-tight" }, [
                createVNode("span", { class: "font-bold text-base block text-slate-900 dark:text-white font-display" }, "SIKAJIAN"),
                createVNode("span", { class: "text-[10px] text-slate-500 font-mono uppercase" }, "BAPPERIDA SAMARINDA")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: "text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Portal Publik → `);
          } else {
            return [
              createTextVNode(" Portal Publik → ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="my-auto max-w-md w-full mx-auto" data-v-69ba7cfb><div class="text-center mb-8" data-v-69ba7cfb><div class="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-4 shadow-sm" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:shield-check-bold",
        class: "w-8 h-8 text-white"
      }, null, _parent));
      _push(`</div><h2 class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight font-display" data-v-69ba7cfb> Autentikasi Pengguna </h2><p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed" data-v-69ba7cfb> Masuk ke portal SIKAJIAN menggunakan Single Sign On Pemkot Samarinda. </p></div><div class="space-y-4" data-v-69ba7cfb><a${ssrRenderAttr("href", _ctx.route("sso.login"))} class="w-full py-4 px-6 bg-[#546B41] hover:bg-[#435634] text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-3 active:scale-[0.99] shadow-sm" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:login-2-bold",
        class: "w-5 h-5 text-white"
      }, null, _parent));
      _push(`<span data-v-69ba7cfb>Masuk dengan SSO Samarinda</span></a><div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:info-circle-bold",
        class: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
      }, null, _parent));
      _push(`<p class="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed" data-v-69ba7cfb> Aplikasi ini terhubung langsung dengan sistem SSO Terpadu Pemkot Samarinda. Satu akun untuk semua layanan digital. </p></div></div><div class="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800" data-v-69ba7cfb><div class="text-center mb-4" data-v-69ba7cfb><h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400" data-v-69ba7cfb> Belum Memiliki Akun SSO? </h3><p class="text-[11px] text-slate-400 dark:text-slate-500 mt-1" data-v-69ba7cfb> Daftar akun SSO Pemkot Samarinda secara mandiri melalui portal resmi: </p></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3" data-v-69ba7cfb><a href="https://sso.samarindakota.go.id/register?type=warga" target="_blank" rel="noopener noreferrer" class="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-emerald-600 transition-colors text-center group" data-v-69ba7cfb><div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mb-2.5 shadow-sm" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:users-group-two-rounded-bold",
        class: "w-5 h-5 text-white"
      }, null, _parent));
      _push(`</div><span class="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" data-v-69ba7cfb>Daftar Warga</span><span class="text-[10px] text-slate-400 mt-0.5" data-v-69ba7cfb>Masyarakat &amp; Peneliti</span></a><a href="https://sso.samarindakota.go.id/register?type=ptt" target="_blank" rel="noopener noreferrer" class="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-600 transition-colors text-center group" data-v-69ba7cfb><div class="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center mb-2.5 shadow-sm" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:case-minimalistic-bold",
        class: "w-5 h-5 text-white"
      }, null, _parent));
      _push(`</div><span class="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400" data-v-69ba7cfb>Daftar Internal</span><span class="text-[10px] text-slate-400 mt-0.5" data-v-69ba7cfb>Pegawai ASN / PTT</span></a></div></div></div><div class="text-center pt-8 border-t border-slate-100 dark:border-slate-800 mt-8" data-v-69ba7cfb>`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: "inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Icon), {
              icon: "solar:alt-arrow-left-bold",
              class: "w-4 h-4 text-slate-400"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-69ba7cfb${_scopeId}>Kembali ke Beranda Utama Portal</span>`);
          } else {
            return [
              createVNode(unref(Icon), {
                icon: "solar:alt-arrow-left-bold",
                class: "w-4 h-4 text-slate-400"
              }),
              createVNode("span", null, "Kembali ke Beranda Utama Portal")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Frontend/Auth/Login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Login = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-69ba7cfb"]]);
export {
  Login as default
};
