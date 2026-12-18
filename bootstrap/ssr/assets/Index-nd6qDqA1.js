import { ref, resolveComponent, unref, withCtx, createTextVNode, createVNode, toDisplayString, withDirectives, withKeys, vModelText, openBlock, createBlock, createCommentVNode, Fragment, renderList, withModifiers, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { useForm, Head, Link, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-zSzCl-fx.js";
import { _ as _sfc_main$2 } from "./Pagination-DE6AvrVK.js";
import { _ as _sfc_main$3 } from "./ConfirmModal-C43yiw5v.js";
import { useToast } from "vue-toastification";
import "flowbite-vue";
import "./ApplicationLogo-DgMNk0rL.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@iconify/vue";
import "mitt";
const _sfc_main = {
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    bidangs: Object,
    filters: Object
  },
  setup(__props) {
    const toast = useToast();
    const props = __props;
    const search = ref(props.filters.search || "");
    const showModal = ref(false);
    const isEdit = ref(false);
    const currentId = ref(null);
    const form = useForm({ nama: "" });
    const handleSearch = () => {
      router.get(route("master.bidang.index"), { search: search.value }, { preserveState: true, preserveScroll: true });
    };
    const clearSearch = () => {
      search.value = "";
      handleSearch();
    };
    const openCreateModal = () => {
      isEdit.value = false;
      form.reset();
      form.clearErrors();
      showModal.value = true;
    };
    const openEditModal = (b) => {
      isEdit.value = true;
      currentId.value = b.id;
      form.nama = b.nama;
      form.clearErrors();
      showModal.value = true;
    };
    const closeModal = () => {
      showModal.value = false;
      form.reset();
    };
    const submit = () => {
      if (isEdit.value) {
        form.put(route("master.bidang.update", currentId.value), {
          onSuccess: () => closeModal(),
          onError: (errors) => Object.values(errors).forEach((err) => toast.error(err))
        });
      } else {
        form.post(route("master.bidang.store"), {
          onSuccess: () => closeModal(),
          onError: (errors) => Object.values(errors).forEach((err) => toast.error(err))
        });
      }
    };
    const showConfirmDelete = ref(false);
    const deleteTargetId = ref(null);
    const confirmDeleteBidang = (id) => {
      deleteTargetId.value = id;
      showConfirmDelete.value = true;
    };
    const executeDeleteBidang = () => {
      router.delete(route("master.bidang.destroy", deleteTargetId.value), {
        onSuccess: () => {
          showConfirmDelete.value = false;
        },
        onError: () => toast.error("Gagal menghapus bidang.")
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Master Bidang Kajian" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4 w-full"${_scopeId}><div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"${_scopeId}><div${_scopeId}><nav class="flex items-center gap-1.5 text-[11px] text-gray-400 mb-1"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("dashboard"),
              class: "hover:text-emerald-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Dashboard`);
                } else {
                  return [
                    createTextVNode("Dashboard")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<span${_scopeId}>/</span><span${_scopeId}>Master Data</span><span${_scopeId}>/</span><span class="text-gray-700 dark:text-gray-200 font-semibold"${_scopeId}>Bidang Kajian</span></nav><h3 class="text-lg font-bold text-gray-900 dark:text-white leading-tight"${_scopeId}>Master Bidang Kajian</h3><p class="text-xs text-gray-500 mt-0.5"${_scopeId}>Kelola rumpun bidang kajian dan unit pelaksana penelitian daerah.</p></div><button class="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-ink font-semibold rounded-lg text-xs shrink-0 shadow-sm hover:opacity-95"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:add-circle-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`Tambah Bidang </button></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3"${_scopeId}><div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-[10px] font-bold uppercase tracking-wider text-gray-400"${_scopeId}>Total Bidang</p><p class="text-xl font-bold text-gray-900 dark:text-white tabular-nums mt-0.5"${_scopeId}>${ssrInterpolate(__props.bidangs.total)}</p></div><div class="p-2 rounded-lg bg-[#EEF2EC] dark:bg-gray-800" style="${ssrRenderStyle({ "color": "var(--color-accent)" })}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:buildings-bold-duotone",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-[10px] font-bold uppercase tracking-wider text-gray-400"${_scopeId}>Ditampilkan</p><p class="text-xl font-bold text-emerald-600 tabular-nums mt-0.5"${_scopeId}>${ssrInterpolate(__props.bidangs.data.length)}</p></div><div class="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:list-check-bold-duotone",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`</div></div><div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-[10px] font-bold uppercase tracking-wider text-gray-400"${_scopeId}>Halaman Aktif</p><p class="text-xl font-bold text-blue-600 tabular-nums mt-0.5"${_scopeId}>${ssrInterpolate(__props.bidangs.current_page || 1)} / ${ssrInterpolate(__props.bidangs.last_page || 1)}</p></div><div class="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:document-bold-duotone",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div><div class="bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 shadow-sm overflow-hidden"${_scopeId}><div class="px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2"${_scopeId}><div class="relative w-full sm:max-w-xs"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:magnifer-linear",
              class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`<input type="text"${ssrRenderAttr("value", search.value)} placeholder="Cari bidang lalu Enter..." class="w-full text-xs pl-9 pr-8 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"${_scopeId}>`);
            if (search.value) {
              _push2(`<button class="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"${_scopeId}>×</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="text-[11px] text-gray-500"${_scopeId}>Menampilkan <strong class="text-gray-700 dark:text-gray-200"${_scopeId}>${ssrInterpolate(__props.bidangs.from || 0)}–${ssrInterpolate(__props.bidangs.to || 0)}</strong> dari <strong class="text-gray-700 dark:text-gray-200"${_scopeId}>${ssrInterpolate(__props.bidangs.total)}</strong> data</div></div><div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs"${_scopeId}><thead class="bg-gray-50 dark:bg-gray-800/60 text-gray-500 text-[10px] font-bold uppercase tracking-wider border-b border-gray-200/80 dark:border-gray-700"${_scopeId}><tr${_scopeId}><th class="px-4 py-2.5 w-12 text-center"${_scopeId}>#</th><th class="px-4 py-2.5"${_scopeId}>Nama Bidang</th><th class="px-4 py-2.5"${_scopeId}>Slug Referensi</th><th class="px-4 py-2.5 text-right w-28"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}>`);
            if (__props.bidangs.data.length === 0) {
              _push2(`<tr${_scopeId}><td colspan="4" class="px-4 py-8 text-center text-gray-400"${_scopeId}>Tidak ada data bidang kajian ditemukan.</td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(__props.bidangs.data, (item, idx) => {
              _push2(`<tr class="hover:bg-[#F7F9F6] dark:hover:bg-gray-800/50 transition-colors"${_scopeId}><td class="px-4 py-2.5 text-center font-mono text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate((__props.bidangs.from || 1) + idx)}</td><td class="px-4 py-2.5 font-semibold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(item.nama)}</td><td class="px-4 py-2.5"${_scopeId}><span class="inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700"${_scopeId}>${ssrInterpolate(item.slug)}</span></td><td class="px-4 py-2.5 text-right"${_scopeId}><div class="inline-flex items-center gap-1.5"${_scopeId}><button class="p-1.5 bg-gray-100 hover:bg-amber-50 text-gray-600 hover:text-amber-600 dark:bg-gray-800 dark:text-gray-300 rounded transition-colors" title="Edit"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:pen-bold",
                class: "w-3.5 h-3.5"
              }, null, _parent2, _scopeId));
              _push2(`</button><button class="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors" title="Hapus"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:trash-bin-trash-bold",
                class: "w-3.5 h-3.5"
              }, null, _parent2, _scopeId));
              _push2(`</button></div></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><div class="px-4 py-3 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2 bg-gray-50/40 dark:bg-gray-900"${_scopeId}><p class="text-[11px] text-gray-400"${_scopeId}>Gunakan tombol Tambah Bidang untuk menambah rumpun bidang baru.</p>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              links: __props.bidangs.links
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
            if (showModal.value) {
              _push2(`<div class="fixed inset-0 z-50 flex items-center justify-center p-4"${_scopeId}><div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"${_scopeId}></div><div class="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-5 space-y-4"${_scopeId}><div class="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3"${_scopeId}><h4 class="font-bold text-sm text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(isEdit.value ? "Edit Bidang Kajian" : "Tambah Bidang Kajian")}</h4><button class="text-gray-400 hover:text-gray-600"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:close-square-linear",
                class: "w-5 h-5"
              }, null, _parent2, _scopeId));
              _push2(`</button></div><form class="space-y-4"${_scopeId}><div${_scopeId}><label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5"${_scopeId}>Nama Bidang <span class="text-red-500"${_scopeId}>*</span></label><input type="text"${ssrRenderAttr("value", unref(form).nama)} required placeholder="Contoh: Bidang Sosial dan Pemerintahan" class="w-full text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white px-3.5 py-2"${_scopeId}></div><div class="flex justify-end gap-2 border-t border-gray-100 dark:border-gray-800 pt-3"${_scopeId}><button type="button" class="px-3.5 py-1.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-md"${_scopeId}>Batal</button><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="px-4 py-1.5 bg-accent text-accent-ink text-xs font-bold rounded-md"${_scopeId}>Simpan</button></div></form></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_sfc_main$3, {
              show: showConfirmDelete.value,
              title: "Hapus Bidang Kajian",
              message: "Apakah Anda yakin ingin menghapus bidang kajian ini? Tindakan ini tidak dapat dibatalkan.",
              "confirm-text": "Ya, Hapus",
              "cancel-text": "Batal",
              type: "danger",
              onConfirm: executeDeleteBidang,
              onCancel: ($event) => showConfirmDelete.value = false
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4 w-full" }, [
                createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-5 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" }, [
                  createVNode("div", null, [
                    createVNode("nav", { class: "flex items-center gap-1.5 text-[11px] text-gray-400 mb-1" }, [
                      createVNode(unref(Link), {
                        href: _ctx.route("dashboard"),
                        class: "hover:text-emerald-700"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("Dashboard")
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      createVNode("span", null, "/"),
                      createVNode("span", null, "Master Data"),
                      createVNode("span", null, "/"),
                      createVNode("span", { class: "text-gray-700 dark:text-gray-200 font-semibold" }, "Bidang Kajian")
                    ]),
                    createVNode("h3", { class: "text-lg font-bold text-gray-900 dark:text-white leading-tight" }, "Master Bidang Kajian"),
                    createVNode("p", { class: "text-xs text-gray-500 mt-0.5" }, "Kelola rumpun bidang kajian dan unit pelaksana penelitian daerah.")
                  ]),
                  createVNode("button", {
                    onClick: openCreateModal,
                    class: "inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-ink font-semibold rounded-lg text-xs shrink-0 shadow-sm hover:opacity-95"
                  }, [
                    createVNode(_component_Icon, {
                      icon: "solar:add-circle-bold",
                      class: "w-4 h-4"
                    }),
                    createTextVNode("Tambah Bidang ")
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-3 gap-3" }, [
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, "Total Bidang"),
                      createVNode("p", { class: "text-xl font-bold text-gray-900 dark:text-white tabular-nums mt-0.5" }, toDisplayString(__props.bidangs.total), 1)
                    ]),
                    createVNode("div", {
                      class: "p-2 rounded-lg bg-[#EEF2EC] dark:bg-gray-800",
                      style: { "color": "var(--color-accent)" }
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:buildings-bold-duotone",
                        class: "w-5 h-5"
                      })
                    ])
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, "Ditampilkan"),
                      createVNode("p", { class: "text-xl font-bold text-emerald-600 tabular-nums mt-0.5" }, toDisplayString(__props.bidangs.data.length), 1)
                    ]),
                    createVNode("div", { class: "p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:list-check-bold-duotone",
                        class: "w-5 h-5"
                      })
                    ])
                  ]),
                  createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 px-4 py-3 shadow-sm flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, "Halaman Aktif"),
                      createVNode("p", { class: "text-xl font-bold text-blue-600 tabular-nums mt-0.5" }, toDisplayString(__props.bidangs.current_page || 1) + " / " + toDisplayString(__props.bidangs.last_page || 1), 1)
                    ]),
                    createVNode("div", { class: "p-2 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:document-bold-duotone",
                        class: "w-5 h-5"
                      })
                    ])
                  ])
                ]),
                createVNode("div", { class: "bg-white dark:bg-gray-900 rounded-xl border border-gray-200/80 dark:border-gray-800 shadow-sm overflow-hidden" }, [
                  createVNode("div", { class: "px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, [
                    createVNode("div", { class: "relative w-full sm:max-w-xs" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:magnifer-linear",
                        class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"
                      }),
                      withDirectives(createVNode("input", {
                        type: "text",
                        "onUpdate:modelValue": ($event) => search.value = $event,
                        onKeyup: withKeys(handleSearch, ["enter"]),
                        placeholder: "Cari bidang lalu Enter...",
                        class: "w-full text-xs pl-9 pr-8 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                      }, null, 40, ["onUpdate:modelValue"]), [
                        [vModelText, search.value]
                      ]),
                      search.value ? (openBlock(), createBlock("button", {
                        key: 0,
                        onClick: clearSearch,
                        class: "absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                      }, "×")) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "text-[11px] text-gray-500" }, [
                      createTextVNode("Menampilkan "),
                      createVNode("strong", { class: "text-gray-700 dark:text-gray-200" }, toDisplayString(__props.bidangs.from || 0) + "–" + toDisplayString(__props.bidangs.to || 0), 1),
                      createTextVNode(" dari "),
                      createVNode("strong", { class: "text-gray-700 dark:text-gray-200" }, toDisplayString(__props.bidangs.total), 1),
                      createTextVNode(" data")
                    ])
                  ]),
                  createVNode("div", { class: "overflow-x-auto" }, [
                    createVNode("table", { class: "w-full text-left text-xs" }, [
                      createVNode("thead", { class: "bg-gray-50 dark:bg-gray-800/60 text-gray-500 text-[10px] font-bold uppercase tracking-wider border-b border-gray-200/80 dark:border-gray-700" }, [
                        createVNode("tr", null, [
                          createVNode("th", { class: "px-4 py-2.5 w-12 text-center" }, "#"),
                          createVNode("th", { class: "px-4 py-2.5" }, "Nama Bidang"),
                          createVNode("th", { class: "px-4 py-2.5" }, "Slug Referensi"),
                          createVNode("th", { class: "px-4 py-2.5 text-right w-28" }, "Aksi")
                        ])
                      ]),
                      createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                        __props.bidangs.data.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                          createVNode("td", {
                            colspan: "4",
                            class: "px-4 py-8 text-center text-gray-400"
                          }, "Tidak ada data bidang kajian ditemukan.")
                        ])) : createCommentVNode("", true),
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.bidangs.data, (item, idx) => {
                          return openBlock(), createBlock("tr", {
                            key: item.id,
                            class: "hover:bg-[#F7F9F6] dark:hover:bg-gray-800/50 transition-colors"
                          }, [
                            createVNode("td", { class: "px-4 py-2.5 text-center font-mono text-gray-400 tabular-nums" }, toDisplayString((__props.bidangs.from || 1) + idx), 1),
                            createVNode("td", { class: "px-4 py-2.5 font-semibold text-gray-900 dark:text-white" }, toDisplayString(item.nama), 1),
                            createVNode("td", { class: "px-4 py-2.5" }, [
                              createVNode("span", { class: "inline-block font-mono text-[11px] px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700" }, toDisplayString(item.slug), 1)
                            ]),
                            createVNode("td", { class: "px-4 py-2.5 text-right" }, [
                              createVNode("div", { class: "inline-flex items-center gap-1.5" }, [
                                createVNode("button", {
                                  onClick: ($event) => openEditModal(item),
                                  class: "p-1.5 bg-gray-100 hover:bg-amber-50 text-gray-600 hover:text-amber-600 dark:bg-gray-800 dark:text-gray-300 rounded transition-colors",
                                  title: "Edit"
                                }, [
                                  createVNode(_component_Icon, {
                                    icon: "solar:pen-bold",
                                    class: "w-3.5 h-3.5"
                                  })
                                ], 8, ["onClick"]),
                                createVNode("button", {
                                  onClick: ($event) => confirmDeleteBidang(item.id),
                                  class: "p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors",
                                  title: "Hapus"
                                }, [
                                  createVNode(_component_Icon, {
                                    icon: "solar:trash-bin-trash-bold",
                                    class: "w-3.5 h-3.5"
                                  })
                                ], 8, ["onClick"])
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "px-4 py-3 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2 bg-gray-50/40 dark:bg-gray-900" }, [
                    createVNode("p", { class: "text-[11px] text-gray-400" }, "Gunakan tombol Tambah Bidang untuk menambah rumpun bidang baru."),
                    createVNode(_sfc_main$2, {
                      links: __props.bidangs.links
                    }, null, 8, ["links"])
                  ])
                ]),
                showModal.value ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "fixed inset-0 z-50 flex items-center justify-center p-4"
                }, [
                  createVNode("div", {
                    class: "absolute inset-0 bg-slate-900/40 backdrop-blur-sm",
                    onClick: closeModal
                  }),
                  createVNode("div", { class: "relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl p-5 space-y-4" }, [
                    createVNode("div", { class: "flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3" }, [
                      createVNode("h4", { class: "font-bold text-sm text-gray-900 dark:text-white" }, toDisplayString(isEdit.value ? "Edit Bidang Kajian" : "Tambah Bidang Kajian"), 1),
                      createVNode("button", {
                        onClick: closeModal,
                        class: "text-gray-400 hover:text-gray-600"
                      }, [
                        createVNode(_component_Icon, {
                          icon: "solar:close-square-linear",
                          class: "w-5 h-5"
                        })
                      ])
                    ]),
                    createVNode("form", {
                      onSubmit: withModifiers(submit, ["prevent"]),
                      class: "space-y-4"
                    }, [
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5" }, [
                          createTextVNode("Nama Bidang "),
                          createVNode("span", { class: "text-red-500" }, "*")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).nama = $event,
                          required: "",
                          placeholder: "Contoh: Bidang Sosial dan Pemerintahan",
                          class: "w-full text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white px-3.5 py-2"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).nama]
                        ])
                      ]),
                      createVNode("div", { class: "flex justify-end gap-2 border-t border-gray-100 dark:border-gray-800 pt-3" }, [
                        createVNode("button", {
                          type: "button",
                          onClick: closeModal,
                          class: "px-3.5 py-1.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-md"
                        }, "Batal"),
                        createVNode("button", {
                          type: "submit",
                          disabled: unref(form).processing,
                          class: "px-4 py-1.5 bg-accent text-accent-ink text-xs font-bold rounded-md"
                        }, "Simpan", 8, ["disabled"])
                      ])
                    ], 32)
                  ])
                ])) : createCommentVNode("", true),
                createVNode(_sfc_main$3, {
                  show: showConfirmDelete.value,
                  title: "Hapus Bidang Kajian",
                  message: "Apakah Anda yakin ingin menghapus bidang kajian ini? Tindakan ini tidak dapat dibatalkan.",
                  "confirm-text": "Ya, Hapus",
                  "cancel-text": "Batal",
                  type: "danger",
                  onConfirm: executeDeleteBidang,
                  onCancel: ($event) => showConfirmDelete.value = false
                }, null, 8, ["show", "onCancel"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Backend/Master/Bidang/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
