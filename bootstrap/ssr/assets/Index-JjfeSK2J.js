import { ref, resolveComponent, unref, withCtx, createVNode, createTextVNode, withDirectives, withKeys, vModelText, openBlock, createBlock, createCommentVNode, Fragment, renderList, toDisplayString, withModifiers, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrIncludeBooleanAttr } from "vue/server-renderer";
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
    roles: Object,
    filters: Object
  },
  setup(__props) {
    const toast = useToast();
    const showUsersModal = ref(false);
    const usersModalLoading = ref(false);
    const usersModalRole = ref("");
    const usersModalUsers = ref([]);
    const openUsersModal = async (role) => {
      showUsersModal.value = true;
      usersModalLoading.value = true;
      usersModalRole.value = role.name;
      usersModalUsers.value = [];
      try {
        const res = await fetch(route("settings.roles.users", role.id));
        const data = await res.json();
        usersModalUsers.value = data.users || [];
      } catch {
        toast.error("Gagal memuat daftar pengguna.");
        showUsersModal.value = false;
      } finally {
        usersModalLoading.value = false;
      }
    };
    const props = __props;
    const search = ref(props.filters.search || "");
    const showModal = ref(false);
    const isEdit = ref(false);
    const currentId = ref(null);
    const form = useForm({
      name: ""
    });
    const handleSearch = () => {
      router.get(route("settings.roles.index"), { search: search.value }, {
        preserveState: true,
        preserveScroll: true
      });
    };
    const openCreateModal = () => {
      isEdit.value = false;
      form.reset();
      form.clearErrors();
      showModal.value = true;
    };
    const openEditModal = (role) => {
      isEdit.value = true;
      currentId.value = role.id;
      form.name = role.name;
      form.clearErrors();
      showModal.value = true;
    };
    const closeModal = () => {
      showModal.value = false;
      form.reset();
    };
    const submit = () => {
      if (isEdit.value) {
        form.put(route("settings.roles.update", currentId.value), {
          onSuccess: () => {
            closeModal();
          },
          onError: (errors) => {
            Object.values(errors).forEach((err) => toast.error(err));
          }
        });
      } else {
        form.post(route("settings.roles.store"), {
          onSuccess: () => {
            closeModal();
          },
          onError: (errors) => {
            Object.values(errors).forEach((err) => toast.error(err));
          }
        });
      }
    };
    const showConfirmDelete = ref(false);
    const deleteTargetId = ref(null);
    const confirmDeleteRole = (id) => {
      deleteTargetId.value = id;
      showConfirmDelete.value = true;
    };
    const executeDeleteRole = () => {
      router.delete(route("settings.roles.destroy", deleteTargetId.value), {
        onSuccess: () => {
          showConfirmDelete.value = false;
        },
        onError: (error) => toast.error("Gagal menghapus role.")
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Manajemen Role" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-6 w-full"${_scopeId}><div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700"${_scopeId}><div${_scopeId}><h3 class="text-xl font-bold text-gray-900 dark:text-white"${_scopeId}>Manajemen Role</h3><p class="text-xs text-gray-500 mt-1"${_scopeId}>Kelola peran otorisasi system SIKAJIAN dan setelan perizinan-nya.</p></div><button class="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-ink font-semibold rounded-card transition-colors duration-150 text-sm shrink-0"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:add-circle-bold",
              class: "w-5 h-5"
            }, null, _parent2, _scopeId));
            _push2(` Tambah Role </button></div><div class="bg-paper dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 overflow-hidden p-6 space-y-4"${_scopeId}><div class="flex justify-between items-center max-w-md"${_scopeId}><div class="relative w-full"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:magnifer-linear",
              class: "absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`<input type="text"${ssrRenderAttr("value", search.value)} placeholder="Cari role..." class="w-full text-xs pl-10 pr-4 py-2.5 rounded-sm border border-gray-300 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white"${_scopeId}></div></div><div class="overflow-x-auto border border-gray-100 dark:border-gray-700 rounded-card"${_scopeId}><table class="w-full text-left text-sm"${_scopeId}><thead class="bg-gray-50 dark:bg-gray-900/50 text-gray-400 text-xs font-semibold uppercase tracking-wider border-b border-gray-100 dark:border-gray-700"${_scopeId}><tr${_scopeId}><th class="px-6 py-4"${_scopeId}>Nama Role</th><th class="px-6 py-4"${_scopeId}>Slug</th><th class="px-6 py-4 text-center"${_scopeId}>Users</th><th class="px-6 py-4 text-right"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-gray-200 dark:divide-gray-700"${_scopeId}>`);
            if (__props.roles.data.length === 0) {
              _push2(`<tr${_scopeId}><td colspan="4" class="px-6 py-8 text-center text-gray-400"${_scopeId}> Tidak ada data role ditemukan. </td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(__props.roles.data, (item) => {
              _push2(`<tr class="hover:bg-gray-50/50 dark:hover:bg-gray-800 transition-colors"${_scopeId}><td class="px-6 py-4 font-semibold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(item.name)}</td><td class="px-6 py-4 text-gray-500 font-mono text-xs"${_scopeId}>${ssrInterpolate(item.slug)}</td><td class="px-6 py-4 text-center"${_scopeId}><button class="${ssrRenderClass([item.users_count > 0 ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30" : "bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500", "inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded-full cursor-pointer transition-colors duration-150 hover:scale-105"])}" title="Lihat pengguna"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:user-bold",
                class: "w-3 h-3"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(item.users_count)}</button></td><td class="px-6 py-4 text-right"${_scopeId}><div class="flex items-center justify-end gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("settings.roles.permission", item.id),
                class: "p-2 bg-paper-2 hover:bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 rounded-sm transition-colors duration-150",
                title: "Kelola Hak Akses"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_Icon, {
                      icon: "solar:shield-keyhole-bold",
                      class: "w-4 h-4"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_Icon, {
                        icon: "solar:shield-keyhole-bold",
                        class: "w-4 h-4"
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`<button class="p-2 bg-gray-50 hover:bg-amber-50 text-gray-600 hover:text-amber-600 dark:bg-gray-600 dark:text-gray-300 rounded-sm transition-colors duration-150" title="Edit"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:pen-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
              if (!["superadmin", "admin"].includes(item.slug)) {
                _push2(`<button class="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-sm transition-colors duration-150" title="Hapus"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "solar:trash-bin-trash-bold",
                  class: "w-4 h-4"
                }, null, _parent2, _scopeId));
                _push2(`</button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><div class="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2"${_scopeId}><p class="text-xs text-gray-400"${_scopeId}> Menampilkan ${ssrInterpolate(__props.roles.from || 0)} sampai ${ssrInterpolate(__props.roles.to || 0)} dari ${ssrInterpolate(__props.roles.total)} data </p>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              links: __props.roles.links
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
            if (showModal.value) {
              _push2(`<div class="fixed inset-0 z-50 flex items-center justify-center p-4"${_scopeId}><div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"${_scopeId}></div><div class="relative w-full max-w-md bg-paper dark:bg-paper-dark border border-rule dark:border-rule-dark rounded-card p-6 space-y-4"${_scopeId}><div class="flex justify-between items-center border-b dark:border-slate-800 pb-3"${_scopeId}><h4 class="font-bold text-slate-900 dark:text-white"${_scopeId}>${ssrInterpolate(isEdit.value ? "Edit Role" : "Tambah Role")}</h4><button class="text-slate-400 hover:text-slate-600"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:close-square-linear",
                class: "w-5 h-5"
              }, null, _parent2, _scopeId));
              _push2(`</button></div><form class="space-y-4"${_scopeId}><div${_scopeId}><label class="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2"${_scopeId}>Nama Role <span class="text-red-500"${_scopeId}>*</span></label><input type="text"${ssrRenderAttr("value", unref(form).name)} required placeholder="E.g., Akademisi" class="w-full text-sm rounded-sm border border-rule dark:border-rule-dark bg-paper dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20"${_scopeId}></div><div class="flex justify-end gap-2 border-t dark:border-slate-800 pt-4"${_scopeId}><button type="button" class="px-4 py-2 border border-rule dark:border-rule-dark text-slate-700 dark:text-slate-400 text-xs font-semibold rounded-sm"${_scopeId}> Batal </button><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="px-5 py-2 bg-accent text-accent-ink text-xs font-bold rounded-sm transition-colors duration-150"${_scopeId}> Simpan </button></div></form></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (showUsersModal.value) {
              _push2(`<div class="fixed inset-0 z-50 flex items-center justify-center p-4"${_scopeId}><div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"${_scopeId}></div><div class="relative w-full max-w-lg bg-paper dark:bg-paper-dark border border-rule dark:border-rule-dark rounded-card p-6 space-y-4"${_scopeId}><div class="flex justify-between items-center border-b dark:border-slate-800 pb-3"${_scopeId}><h4 class="font-bold text-slate-900 dark:text-white"${_scopeId}> Pengguna: ${ssrInterpolate(usersModalRole.value)}</h4><button class="text-slate-400 hover:text-slate-600"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:close-square-linear",
                class: "w-5 h-5"
              }, null, _parent2, _scopeId));
              _push2(`</button></div>`);
              if (usersModalLoading.value) {
                _push2(`<div class="py-8 text-center text-gray-400"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "solar:spinner-bold",
                  class: "w-6 h-6 animate-spin mx-auto mb-2"
                }, null, _parent2, _scopeId));
                _push2(` Memuat... </div>`);
              } else if (usersModalUsers.value.length === 0) {
                _push2(`<div class="py-8 text-center text-gray-400 text-sm"${_scopeId}> Tidak ada pengguna dengan role ini. </div>`);
              } else {
                _push2(`<div class="max-h-80 overflow-y-auto space-y-2"${_scopeId}><!--[-->`);
                ssrRenderList(usersModalUsers.value, (user) => {
                  var _a, _b;
                  _push2(`<div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"${_scopeId}><div class="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm shrink-0"${_scopeId}>${ssrInterpolate(((_b = (_a = user.name) == null ? void 0 : _a.charAt(0)) == null ? void 0 : _b.toUpperCase()) || "?")}</div><div class="min-w-0"${_scopeId}><p class="text-sm font-semibold text-gray-900 dark:text-white truncate"${_scopeId}>${ssrInterpolate(user.name)}</p><p class="text-xs text-gray-500 dark:text-gray-400 truncate"${_scopeId}>${ssrInterpolate(user.email)}</p></div></div>`);
                });
                _push2(`<!--]--></div>`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_sfc_main$3, {
              show: showConfirmDelete.value,
              title: "Hapus Role Otorisasi",
              message: "Apakah Anda yakin ingin menghapus role otorisasi ini? Tindakan ini dapat memengaruhi hak akses pengguna.",
              "confirm-text": "Ya, Hapus",
              "cancel-text": "Batal",
              type: "danger",
              onConfirm: executeDeleteRole,
              onCancel: ($event) => showConfirmDelete.value = false
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-6 w-full" }, [
                createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700" }, [
                  createVNode("div", null, [
                    createVNode("h3", { class: "text-xl font-bold text-gray-900 dark:text-white" }, "Manajemen Role"),
                    createVNode("p", { class: "text-xs text-gray-500 mt-1" }, "Kelola peran otorisasi system SIKAJIAN dan setelan perizinan-nya.")
                  ]),
                  createVNode("button", {
                    onClick: openCreateModal,
                    class: "inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-ink font-semibold rounded-card transition-colors duration-150 text-sm shrink-0"
                  }, [
                    createVNode(_component_Icon, {
                      icon: "solar:add-circle-bold",
                      class: "w-5 h-5"
                    }),
                    createTextVNode(" Tambah Role ")
                  ])
                ]),
                createVNode("div", { class: "bg-paper dark:bg-gray-800 rounded-card border border-gray-100 dark:border-gray-700 overflow-hidden p-6 space-y-4" }, [
                  createVNode("div", { class: "flex justify-between items-center max-w-md" }, [
                    createVNode("div", { class: "relative w-full" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:magnifer-linear",
                        class: "absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"
                      }),
                      withDirectives(createVNode("input", {
                        type: "text",
                        "onUpdate:modelValue": ($event) => search.value = $event,
                        onKeyup: withKeys(handleSearch, ["enter"]),
                        placeholder: "Cari role...",
                        class: "w-full text-xs pl-10 pr-4 py-2.5 rounded-sm border border-gray-300 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white"
                      }, null, 40, ["onUpdate:modelValue"]), [
                        [vModelText, search.value]
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "overflow-x-auto border border-gray-100 dark:border-gray-700 rounded-card" }, [
                    createVNode("table", { class: "w-full text-left text-sm" }, [
                      createVNode("thead", { class: "bg-gray-50 dark:bg-gray-900/50 text-gray-400 text-xs font-semibold uppercase tracking-wider border-b border-gray-100 dark:border-gray-700" }, [
                        createVNode("tr", null, [
                          createVNode("th", { class: "px-6 py-4" }, "Nama Role"),
                          createVNode("th", { class: "px-6 py-4" }, "Slug"),
                          createVNode("th", { class: "px-6 py-4 text-center" }, "Users"),
                          createVNode("th", { class: "px-6 py-4 text-right" }, "Aksi")
                        ])
                      ]),
                      createVNode("tbody", { class: "divide-y divide-gray-200 dark:divide-gray-700" }, [
                        __props.roles.data.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                          createVNode("td", {
                            colspan: "4",
                            class: "px-6 py-8 text-center text-gray-400"
                          }, " Tidak ada data role ditemukan. ")
                        ])) : createCommentVNode("", true),
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.roles.data, (item) => {
                          return openBlock(), createBlock("tr", {
                            key: item.id,
                            class: "hover:bg-gray-50/50 dark:hover:bg-gray-800 transition-colors"
                          }, [
                            createVNode("td", { class: "px-6 py-4 font-semibold text-gray-900 dark:text-white" }, toDisplayString(item.name), 1),
                            createVNode("td", { class: "px-6 py-4 text-gray-500 font-mono text-xs" }, toDisplayString(item.slug), 1),
                            createVNode("td", { class: "px-6 py-4 text-center" }, [
                              createVNode("button", {
                                onClick: ($event) => openUsersModal(item),
                                class: ["inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded-full cursor-pointer transition-colors duration-150 hover:scale-105", item.users_count > 0 ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30" : "bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500"],
                                title: "Lihat pengguna"
                              }, [
                                createVNode(_component_Icon, {
                                  icon: "solar:user-bold",
                                  class: "w-3 h-3"
                                }),
                                createTextVNode(" " + toDisplayString(item.users_count), 1)
                              ], 10, ["onClick"])
                            ]),
                            createVNode("td", { class: "px-6 py-4 text-right" }, [
                              createVNode("div", { class: "flex items-center justify-end gap-2" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("settings.roles.permission", item.id),
                                  class: "p-2 bg-paper-2 hover:bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 rounded-sm transition-colors duration-150",
                                  title: "Kelola Hak Akses"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_Icon, {
                                      icon: "solar:shield-keyhole-bold",
                                      class: "w-4 h-4"
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["href"]),
                                createVNode("button", {
                                  onClick: ($event) => openEditModal(item),
                                  class: "p-2 bg-gray-50 hover:bg-amber-50 text-gray-600 hover:text-amber-600 dark:bg-gray-600 dark:text-gray-300 rounded-sm transition-colors duration-150",
                                  title: "Edit"
                                }, [
                                  createVNode(_component_Icon, {
                                    icon: "solar:pen-bold",
                                    class: "w-4 h-4"
                                  })
                                ], 8, ["onClick"]),
                                !["superadmin", "admin"].includes(item.slug) ? (openBlock(), createBlock("button", {
                                  key: 0,
                                  onClick: ($event) => confirmDeleteRole(item.id),
                                  class: "p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-sm transition-colors duration-150",
                                  title: "Hapus"
                                }, [
                                  createVNode(_component_Icon, {
                                    icon: "solar:trash-bin-trash-bold",
                                    class: "w-4 h-4"
                                  })
                                ], 8, ["onClick"])) : createCommentVNode("", true)
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "flex flex-col sm:flex-row justify-between items-center gap-4 pt-2" }, [
                    createVNode("p", { class: "text-xs text-gray-400" }, " Menampilkan " + toDisplayString(__props.roles.from || 0) + " sampai " + toDisplayString(__props.roles.to || 0) + " dari " + toDisplayString(__props.roles.total) + " data ", 1),
                    createVNode(_sfc_main$2, {
                      links: __props.roles.links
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
                  createVNode("div", { class: "relative w-full max-w-md bg-paper dark:bg-paper-dark border border-rule dark:border-rule-dark rounded-card p-6 space-y-4" }, [
                    createVNode("div", { class: "flex justify-between items-center border-b dark:border-slate-800 pb-3" }, [
                      createVNode("h4", { class: "font-bold text-slate-900 dark:text-white" }, toDisplayString(isEdit.value ? "Edit Role" : "Tambah Role"), 1),
                      createVNode("button", {
                        onClick: closeModal,
                        class: "text-slate-400 hover:text-slate-600"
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
                        createVNode("label", { class: "block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2" }, [
                          createTextVNode("Nama Role "),
                          createVNode("span", { class: "text-red-500" }, "*")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).name = $event,
                          required: "",
                          placeholder: "E.g., Akademisi",
                          class: "w-full text-sm rounded-sm border border-rule dark:border-rule-dark bg-paper dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).name]
                        ])
                      ]),
                      createVNode("div", { class: "flex justify-end gap-2 border-t dark:border-slate-800 pt-4" }, [
                        createVNode("button", {
                          type: "button",
                          onClick: closeModal,
                          class: "px-4 py-2 border border-rule dark:border-rule-dark text-slate-700 dark:text-slate-400 text-xs font-semibold rounded-sm"
                        }, " Batal "),
                        createVNode("button", {
                          type: "submit",
                          disabled: unref(form).processing,
                          class: "px-5 py-2 bg-accent text-accent-ink text-xs font-bold rounded-sm transition-colors duration-150"
                        }, " Simpan ", 8, ["disabled"])
                      ])
                    ], 32)
                  ])
                ])) : createCommentVNode("", true),
                showUsersModal.value ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "fixed inset-0 z-50 flex items-center justify-center p-4"
                }, [
                  createVNode("div", {
                    class: "absolute inset-0 bg-slate-900/40 backdrop-blur-sm",
                    onClick: ($event) => showUsersModal.value = false
                  }, null, 8, ["onClick"]),
                  createVNode("div", { class: "relative w-full max-w-lg bg-paper dark:bg-paper-dark border border-rule dark:border-rule-dark rounded-card p-6 space-y-4" }, [
                    createVNode("div", { class: "flex justify-between items-center border-b dark:border-slate-800 pb-3" }, [
                      createVNode("h4", { class: "font-bold text-slate-900 dark:text-white" }, " Pengguna: " + toDisplayString(usersModalRole.value), 1),
                      createVNode("button", {
                        onClick: ($event) => showUsersModal.value = false,
                        class: "text-slate-400 hover:text-slate-600"
                      }, [
                        createVNode(_component_Icon, {
                          icon: "solar:close-square-linear",
                          class: "w-5 h-5"
                        })
                      ], 8, ["onClick"])
                    ]),
                    usersModalLoading.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "py-8 text-center text-gray-400"
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:spinner-bold",
                        class: "w-6 h-6 animate-spin mx-auto mb-2"
                      }),
                      createTextVNode(" Memuat... ")
                    ])) : usersModalUsers.value.length === 0 ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "py-8 text-center text-gray-400 text-sm"
                    }, " Tidak ada pengguna dengan role ini. ")) : (openBlock(), createBlock("div", {
                      key: 2,
                      class: "max-h-80 overflow-y-auto space-y-2"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(usersModalUsers.value, (user) => {
                        var _a, _b;
                        return openBlock(), createBlock("div", {
                          key: user.id,
                          class: "flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                        }, [
                          createVNode("div", { class: "w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm shrink-0" }, toDisplayString(((_b = (_a = user.name) == null ? void 0 : _a.charAt(0)) == null ? void 0 : _b.toUpperCase()) || "?"), 1),
                          createVNode("div", { class: "min-w-0" }, [
                            createVNode("p", { class: "text-sm font-semibold text-gray-900 dark:text-white truncate" }, toDisplayString(user.name), 1),
                            createVNode("p", { class: "text-xs text-gray-500 dark:text-gray-400 truncate" }, toDisplayString(user.email), 1)
                          ])
                        ]);
                      }), 128))
                    ]))
                  ])
                ])) : createCommentVNode("", true),
                createVNode(_sfc_main$3, {
                  show: showConfirmDelete.value,
                  title: "Hapus Role Otorisasi",
                  message: "Apakah Anda yakin ingin menghapus role otorisasi ini? Tindakan ini dapat memengaruhi hak akses pengguna.",
                  "confirm-text": "Ya, Hapus",
                  "cancel-text": "Batal",
                  type: "danger",
                  onConfirm: executeDeleteRole,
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Backend/Settings/Roles/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
