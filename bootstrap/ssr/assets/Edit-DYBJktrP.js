import { ref, computed, resolveComponent, unref, withCtx, createVNode, openBlock, createBlock, createTextVNode, toDisplayString, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, vModelText, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { usePage, useForm, Head } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-zSzCl-fx.js";
import { useToast } from "vue-toastification";
import "flowbite-vue";
import "./ApplicationLogo-DgMNk0rL.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@iconify/vue";
import "mitt";
const _sfc_main = {
  __name: "Edit",
  __ssrInlineRender: true,
  props: {
    user: Object,
    bidangs: Array,
    isProfileComplete: Boolean,
    missingFields: { type: Array, default: () => [] }
  },
  setup(__props) {
    const toast = useToast();
    usePage();
    const props = __props;
    const opdMode = ref(props.user.id_opd ? "select" : props.user.institution_name ? "manual" : "select");
    const photoPreview = ref(props.user.photo_url_path || null);
    const photoInput = ref(null);
    const initialName = /^\d{8,}$/.test((props.user.name || "").trim()) ? "" : props.user.name || "";
    const initialEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((props.user.email || "").trim()) ? props.user.email || "" : "";
    const form = useForm({
      name: initialName,
      email: initialEmail,
      phone: props.user.phone || "",
      address: props.user.address || "",
      id_opd: props.user.id_opd || "",
      institution_name: props.user.institution_name || "",
      photo: null
    });
    const bidangOptions = computed(() => (props.bidangs || []).map((b) => ({ label: b.nama, value: b.id })));
    const checklist = computed(() => [
      { label: "Nama Lengkap (bukan NIP)", done: form.name.trim().length >= 3 && !/^\d{8,}$/.test(form.name.trim()) },
      { label: "Alamat Email valid", done: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) },
      { label: "No. Handphone / WA", done: form.phone.trim().length >= 8 },
      { label: "Alamat Tinggal", done: form.address.trim().length >= 5 },
      { label: "Asal Instansi / OPD", done: opdMode.value === "select" ? !!form.id_opd : form.institution_name.trim().length > 0 }
    ]);
    const completedCount = computed(() => checklist.value.filter((i) => i.done).length);
    const completionPercent = computed(() => Math.round(completedCount.value / checklist.value.length * 100));
    const setOpdMode = (mode) => {
      opdMode.value = mode;
      if (mode === "select") {
        form.institution_name = "";
      } else {
        form.id_opd = "";
      }
    };
    const handlePhotoChange = (e) => {
      var _a;
      const file = (_a = e.target.files) == null ? void 0 : _a[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Ukuran foto maksimal 2 MB.");
        return;
      }
      form.photo = file;
      photoPreview.value = URL.createObjectURL(file);
    };
    const triggerPhotoPick = () => {
      var _a;
      (_a = photoInput.value) == null ? void 0 : _a.click();
    };
    const updateProfile = () => {
      form.post(route("profile.update"), {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
          form.photo = null;
          toast.success("Profil berhasil disimpan.");
        },
        onError: (errors) => {
          Object.values(errors).forEach((msg) => toast.error(msg));
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      const _component_SearchSelect = resolveComponent("SearchSelect");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Profil Saya" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}>`);
            if (!__props.isProfileComplete) {
              _push2(`<div class="p-4 rounded-card border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 flex items-start gap-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:shield-warning-bold",
                class: "w-5 h-5 text-amber-600 shrink-0 mt-0.5"
              }, null, _parent2, _scopeId));
              _push2(`<div class="text-xs text-amber-900 dark:text-amber-200 leading-relaxed"${_scopeId}><strong class="font-bold block"${_scopeId}>Lengkapi Profil Anda Terlebih Dahulu</strong> Sebelum mengakses menu lain di SIKAJIAN, silakan isi semua informasi pribadi wajib berikut dengan benar: <span class="font-semibold"${_scopeId}>${ssrInterpolate(__props.missingFields.join(", "))}</span>. </div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"${_scopeId}><div class="lg:col-span-4 rounded-card p-5 space-y-5" style="${ssrRenderStyle({ backgroundColor: "var(--color-paper)", border: "1px solid var(--color-rule)" })}"${_scopeId}><div class="flex flex-col items-center text-center"${_scopeId}><div class="relative group"${_scopeId}><div class="w-28 h-28 rounded-full overflow-hidden border-2 flex items-center justify-center" style="${ssrRenderStyle({ borderColor: "var(--color-accent)", backgroundColor: "var(--color-paper-2)" })}"${_scopeId}>`);
            if (photoPreview.value) {
              _push2(`<img${ssrRenderAttr("src", photoPreview.value)} alt="Foto Profil" class="w-full h-full object-cover"${_scopeId}>`);
            } else {
              _push2(`<span class="text-3xl font-bold" style="${ssrRenderStyle({ color: "var(--color-accent)" })}"${_scopeId}>${ssrInterpolate((unref(form).name || __props.user.name || "U").charAt(0).toUpperCase())}</span>`);
            }
            _push2(`</div><button type="button" class="absolute bottom-0 right-0 w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 border-white dark:border-gray-900 transition hover:scale-105" style="${ssrRenderStyle({ backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" })}" title="Ubah Foto Profil"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:camera-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`</button><input type="file" class="hidden" accept="image/jpeg,image/png,image/jpg,image/webp"${_scopeId}></div><h3 class="text-base font-bold mt-3 break-words w-full" style="${ssrRenderStyle({ color: "var(--color-ink)" })}"${_scopeId}>${ssrInterpolate(unref(form).name || __props.user.name)}</h3><p class="text-xs break-all" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}>${ssrInterpolate(unref(form).email || __props.user.email)}</p><button type="button" class="mt-3 px-3.5 py-1.5 rounded-sm text-xs font-semibold border transition hover:opacity-80 inline-flex items-center gap-1.5" style="${ssrRenderStyle({ backgroundColor: "var(--color-paper-2)", borderColor: "var(--color-rule)", color: "var(--color-ink)" })}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:upload-minimalistic-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(` Upload Foto Profil </button><p class="text-[10px] mt-1.5" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}>JPG, PNG, WEBP · Maks 2 MB</p>`);
            if (unref(form).errors.photo) {
              _push2(`<span class="text-[11px] text-red-500 mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.photo)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="pt-4 border-t space-y-3" style="${ssrRenderStyle({ borderColor: "var(--color-rule)" })}"${_scopeId}><div class="flex items-center justify-between text-xs"${_scopeId}><span class="font-semibold" style="${ssrRenderStyle({ color: "var(--color-ink)" })}"${_scopeId}>Kelengkapan Profil</span><span class="font-bold tabular-nums" style="${ssrRenderStyle({ color: completionPercent.value === 100 ? "#10B981" : "var(--color-accent)" })}"${_scopeId}>${ssrInterpolate(completionPercent.value)}% </span></div><div class="h-2 rounded-full overflow-hidden" style="${ssrRenderStyle({ backgroundColor: "var(--color-paper-2)" })}"${_scopeId}><div class="h-full rounded-full transition-all duration-300" style="${ssrRenderStyle({
              width: completionPercent.value + "%",
              backgroundColor: completionPercent.value === 100 ? "#10B981" : "var(--color-accent)"
            })}"${_scopeId}></div></div><ul class="space-y-1.5 text-xs"${_scopeId}><!--[-->`);
            ssrRenderList(checklist.value, (item) => {
              _push2(`<li class="flex items-center gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: item.done ? "solar:check-circle-bold" : "solar:close-circle-linear",
                class: "w-4 h-4 shrink-0",
                style: { color: item.done ? "#10B981" : "var(--color-ink-2)" }
              }, null, _parent2, _scopeId));
              _push2(`<span style="${ssrRenderStyle({ color: item.done ? "var(--color-ink)" : "var(--color-ink-2)" })}"${_scopeId}>${ssrInterpolate(item.label)}</span></li>`);
            });
            _push2(`<!--]--></ul></div></div><div class="lg:col-span-8 rounded-card p-6" style="${ssrRenderStyle({ backgroundColor: "var(--color-paper)", border: "1px solid var(--color-rule)" })}"${_scopeId}><div class="flex items-center justify-between pb-3 mb-5 border-b" style="${ssrRenderStyle({ borderColor: "var(--color-rule)" })}"${_scopeId}><div${_scopeId}><h4 class="text-sm font-bold uppercase tracking-wider" style="${ssrRenderStyle({ color: "var(--color-ink)" })}"${_scopeId}> Informasi Pribadi </h4><p class="text-xs mt-0.5" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}> Seluruh kolom bertanda bintang (*) wajib diisi dengan data yang benar. </p></div><span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0" style="${ssrRenderStyle(__props.isProfileComplete ? { backgroundColor: "rgba(16,185,129,0.12)", color: "#10B981" } : { backgroundColor: "rgba(245,158,11,0.15)", color: "#B45309" })}"${_scopeId}>${ssrInterpolate(__props.isProfileComplete ? "Lengkap" : "Belum Lengkap")}</span></div><form class="space-y-4"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><div class="md:col-span-2"${_scopeId}><label class="block text-xs font-bold uppercase tracking-wider mb-1.5" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}> Nama Lengkap <span class="text-red-500"${_scopeId}>*</span></label><input type="text"${ssrRenderAttr("value", unref(form).name)} required placeholder="Masukkan nama lengkap beserta gelar (jika ada)" class="w-full text-sm px-3.5 py-2.5 border rounded-sm"${_scopeId}>`);
            if (unref(form).errors.name) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(unref(form).errors.name)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="md:col-span-2"${_scopeId}><label class="block text-xs font-bold uppercase tracking-wider mb-1.5" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}> Alamat Email <span class="text-red-500"${_scopeId}>*</span></label><input type="email"${ssrRenderAttr("value", unref(form).email)} required placeholder="nama@instansi.go.id" class="w-full text-sm px-3.5 py-2.5 border rounded-sm"${_scopeId}>`);
            if (unref(form).errors.email) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(unref(form).errors.email)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="md:col-span-2"${_scopeId}><label class="block text-xs font-bold uppercase tracking-wider mb-1.5" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}> No. Handphone / WA <span class="text-red-500"${_scopeId}>*</span></label><input type="tel"${ssrRenderAttr("value", unref(form).phone)} required placeholder="0812xxxxxxxx" class="w-full text-sm px-3.5 py-2.5 border rounded-sm"${_scopeId}>`);
            if (unref(form).errors.phone) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(unref(form).errors.phone)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="md:col-span-2"${_scopeId}><label class="block text-xs font-bold uppercase tracking-wider mb-1.5" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}> Alamat Lengkap <span class="text-red-500"${_scopeId}>*</span></label><textarea rows="3" required placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota Samarinda..." class="w-full text-sm px-3.5 py-2.5 border rounded-sm resize-y"${_scopeId}>${ssrInterpolate(unref(form).address)}</textarea>`);
            if (unref(form).errors.address) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(unref(form).errors.address)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="md:col-span-2 space-y-2.5"${_scopeId}><label class="block text-xs font-bold uppercase tracking-wider" style="${ssrRenderStyle({ color: "var(--color-ink-2)" })}"${_scopeId}> Asal Instansi / OPD <span class="text-red-500"${_scopeId}>*</span></label><div class="inline-flex rounded-sm border p-0.5 gap-1" style="${ssrRenderStyle({ backgroundColor: "var(--color-paper-2)", borderColor: "var(--color-rule)" })}"${_scopeId}><button type="button" class="px-3.5 py-1.5 rounded-sm text-xs font-semibold transition" style="${ssrRenderStyle(opdMode.value === "select" ? { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" } : { color: "var(--color-ink-2)" })}"${_scopeId}> Pilih dari OPD </button><button type="button" class="px-3.5 py-1.5 rounded-sm text-xs font-semibold transition" style="${ssrRenderStyle(opdMode.value === "manual" ? { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" } : { color: "var(--color-ink-2)" })}"${_scopeId}> Tulis Manual </button></div>`);
            if (opdMode.value === "select") {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_SearchSelect, {
                modelValue: unref(form).id_opd,
                "onUpdate:modelValue": ($event) => unref(form).id_opd = $event,
                options: bidangOptions.value,
                placeholder: "Pilih OPD / Instansi"
              }, null, _parent2, _scopeId));
              if (unref(form).errors.id_opd) {
                _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(unref(form).errors.id_opd)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<div${_scopeId}><input type="text"${ssrRenderAttr("value", unref(form).institution_name)} placeholder="Contoh: Universitas Mulawarman / Masyarakat Umum" class="w-full text-sm px-3.5 py-2.5 border rounded-sm"${_scopeId}>`);
              if (unref(form).errors.institution_name) {
                _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(unref(form).errors.institution_name)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            }
            _push2(`</div></div><div class="flex items-center justify-end gap-3 pt-4 border-t" style="${ssrRenderStyle({ borderColor: "var(--color-rule)" })}"${_scopeId}><button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="px-5 py-2.5 rounded-sm text-xs font-bold inline-flex items-center gap-2 transition hover:opacity-90 disabled:opacity-50" style="${ssrRenderStyle({ backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" })}"${_scopeId}>`);
            if (unref(form).processing) {
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "svg-spinners:ring-resize",
                class: "w-4 h-4 animate-spin"
              }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:diskette-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
            }
            _push2(`<span${_scopeId}>Simpan Perubahan</span></button></div></form></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                !__props.isProfileComplete ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "p-4 rounded-card border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 flex items-start gap-3"
                }, [
                  createVNode(_component_Icon, {
                    icon: "solar:shield-warning-bold",
                    class: "w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                  }),
                  createVNode("div", { class: "text-xs text-amber-900 dark:text-amber-200 leading-relaxed" }, [
                    createVNode("strong", { class: "font-bold block" }, "Lengkapi Profil Anda Terlebih Dahulu"),
                    createTextVNode(" Sebelum mengakses menu lain di SIKAJIAN, silakan isi semua informasi pribadi wajib berikut dengan benar: "),
                    createVNode("span", { class: "font-semibold" }, toDisplayString(__props.missingFields.join(", ")), 1),
                    createTextVNode(". ")
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start" }, [
                  createVNode("div", {
                    class: "lg:col-span-4 rounded-card p-5 space-y-5",
                    style: { backgroundColor: "var(--color-paper)", border: "1px solid var(--color-rule)" }
                  }, [
                    createVNode("div", { class: "flex flex-col items-center text-center" }, [
                      createVNode("div", { class: "relative group" }, [
                        createVNode("div", {
                          class: "w-28 h-28 rounded-full overflow-hidden border-2 flex items-center justify-center",
                          style: { borderColor: "var(--color-accent)", backgroundColor: "var(--color-paper-2)" }
                        }, [
                          photoPreview.value ? (openBlock(), createBlock("img", {
                            key: 0,
                            src: photoPreview.value,
                            alt: "Foto Profil",
                            class: "w-full h-full object-cover"
                          }, null, 8, ["src"])) : (openBlock(), createBlock("span", {
                            key: 1,
                            class: "text-3xl font-bold",
                            style: { color: "var(--color-accent)" }
                          }, toDisplayString((unref(form).name || __props.user.name || "U").charAt(0).toUpperCase()), 1))
                        ]),
                        createVNode("button", {
                          type: "button",
                          onClick: triggerPhotoPick,
                          class: "absolute bottom-0 right-0 w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 border-white dark:border-gray-900 transition hover:scale-105",
                          style: { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" },
                          title: "Ubah Foto Profil"
                        }, [
                          createVNode(_component_Icon, {
                            icon: "solar:camera-bold",
                            class: "w-4 h-4"
                          })
                        ]),
                        createVNode("input", {
                          ref_key: "photoInput",
                          ref: photoInput,
                          type: "file",
                          class: "hidden",
                          accept: "image/jpeg,image/png,image/jpg,image/webp",
                          onChange: handlePhotoChange
                        }, null, 544)
                      ]),
                      createVNode("h3", {
                        class: "text-base font-bold mt-3 break-words w-full",
                        style: { color: "var(--color-ink)" }
                      }, toDisplayString(unref(form).name || __props.user.name), 1),
                      createVNode("p", {
                        class: "text-xs break-all",
                        style: { color: "var(--color-ink-2)" }
                      }, toDisplayString(unref(form).email || __props.user.email), 1),
                      createVNode("button", {
                        type: "button",
                        onClick: triggerPhotoPick,
                        class: "mt-3 px-3.5 py-1.5 rounded-sm text-xs font-semibold border transition hover:opacity-80 inline-flex items-center gap-1.5",
                        style: { backgroundColor: "var(--color-paper-2)", borderColor: "var(--color-rule)", color: "var(--color-ink)" }
                      }, [
                        createVNode(_component_Icon, {
                          icon: "solar:upload-minimalistic-bold",
                          class: "w-3.5 h-3.5"
                        }),
                        createTextVNode(" Upload Foto Profil ")
                      ]),
                      createVNode("p", {
                        class: "text-[10px] mt-1.5",
                        style: { color: "var(--color-ink-2)" }
                      }, "JPG, PNG, WEBP · Maks 2 MB"),
                      unref(form).errors.photo ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "text-[11px] text-red-500 mt-1"
                      }, toDisplayString(unref(form).errors.photo), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("div", {
                      class: "pt-4 border-t space-y-3",
                      style: { borderColor: "var(--color-rule)" }
                    }, [
                      createVNode("div", { class: "flex items-center justify-between text-xs" }, [
                        createVNode("span", {
                          class: "font-semibold",
                          style: { color: "var(--color-ink)" }
                        }, "Kelengkapan Profil"),
                        createVNode("span", {
                          class: "font-bold tabular-nums",
                          style: { color: completionPercent.value === 100 ? "#10B981" : "var(--color-accent)" }
                        }, toDisplayString(completionPercent.value) + "% ", 5)
                      ]),
                      createVNode("div", {
                        class: "h-2 rounded-full overflow-hidden",
                        style: { backgroundColor: "var(--color-paper-2)" }
                      }, [
                        createVNode("div", {
                          class: "h-full rounded-full transition-all duration-300",
                          style: {
                            width: completionPercent.value + "%",
                            backgroundColor: completionPercent.value === 100 ? "#10B981" : "var(--color-accent)"
                          }
                        }, null, 4)
                      ]),
                      createVNode("ul", { class: "space-y-1.5 text-xs" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(checklist.value, (item) => {
                          return openBlock(), createBlock("li", {
                            key: item.label,
                            class: "flex items-center gap-2"
                          }, [
                            createVNode(_component_Icon, {
                              icon: item.done ? "solar:check-circle-bold" : "solar:close-circle-linear",
                              class: "w-4 h-4 shrink-0",
                              style: { color: item.done ? "#10B981" : "var(--color-ink-2)" }
                            }, null, 8, ["icon", "style"]),
                            createVNode("span", {
                              style: { color: item.done ? "var(--color-ink)" : "var(--color-ink-2)" }
                            }, toDisplayString(item.label), 5)
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  createVNode("div", {
                    class: "lg:col-span-8 rounded-card p-6",
                    style: { backgroundColor: "var(--color-paper)", border: "1px solid var(--color-rule)" }
                  }, [
                    createVNode("div", {
                      class: "flex items-center justify-between pb-3 mb-5 border-b",
                      style: { borderColor: "var(--color-rule)" }
                    }, [
                      createVNode("div", null, [
                        createVNode("h4", {
                          class: "text-sm font-bold uppercase tracking-wider",
                          style: { color: "var(--color-ink)" }
                        }, " Informasi Pribadi "),
                        createVNode("p", {
                          class: "text-xs mt-0.5",
                          style: { color: "var(--color-ink-2)" }
                        }, " Seluruh kolom bertanda bintang (*) wajib diisi dengan data yang benar. ")
                      ]),
                      createVNode("span", {
                        class: "text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0",
                        style: __props.isProfileComplete ? { backgroundColor: "rgba(16,185,129,0.12)", color: "#10B981" } : { backgroundColor: "rgba(245,158,11,0.15)", color: "#B45309" }
                      }, toDisplayString(__props.isProfileComplete ? "Lengkap" : "Belum Lengkap"), 5)
                    ]),
                    createVNode("form", {
                      onSubmit: withModifiers(updateProfile, ["prevent"]),
                      class: "space-y-4"
                    }, [
                      createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                        createVNode("div", { class: "md:col-span-2" }, [
                          createVNode("label", {
                            class: "block text-xs font-bold uppercase tracking-wider mb-1.5",
                            style: { color: "var(--color-ink-2)" }
                          }, [
                            createTextVNode(" Nama Lengkap "),
                            createVNode("span", { class: "text-red-500" }, "*")
                          ]),
                          withDirectives(createVNode("input", {
                            type: "text",
                            "onUpdate:modelValue": ($event) => unref(form).name = $event,
                            required: "",
                            placeholder: "Masukkan nama lengkap beserta gelar (jika ada)",
                            class: "w-full text-sm px-3.5 py-2.5 border rounded-sm"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).name]
                          ]),
                          unref(form).errors.name ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-[11px] text-red-500 mt-1 block"
                          }, toDisplayString(unref(form).errors.name), 1)) : createCommentVNode("", true)
                        ]),
                        createVNode("div", { class: "md:col-span-2" }, [
                          createVNode("label", {
                            class: "block text-xs font-bold uppercase tracking-wider mb-1.5",
                            style: { color: "var(--color-ink-2)" }
                          }, [
                            createTextVNode(" Alamat Email "),
                            createVNode("span", { class: "text-red-500" }, "*")
                          ]),
                          withDirectives(createVNode("input", {
                            type: "email",
                            "onUpdate:modelValue": ($event) => unref(form).email = $event,
                            required: "",
                            placeholder: "nama@instansi.go.id",
                            class: "w-full text-sm px-3.5 py-2.5 border rounded-sm"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).email]
                          ]),
                          unref(form).errors.email ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-[11px] text-red-500 mt-1 block"
                          }, toDisplayString(unref(form).errors.email), 1)) : createCommentVNode("", true)
                        ]),
                        createVNode("div", { class: "md:col-span-2" }, [
                          createVNode("label", {
                            class: "block text-xs font-bold uppercase tracking-wider mb-1.5",
                            style: { color: "var(--color-ink-2)" }
                          }, [
                            createTextVNode(" No. Handphone / WA "),
                            createVNode("span", { class: "text-red-500" }, "*")
                          ]),
                          withDirectives(createVNode("input", {
                            type: "tel",
                            "onUpdate:modelValue": ($event) => unref(form).phone = $event,
                            required: "",
                            placeholder: "0812xxxxxxxx",
                            class: "w-full text-sm px-3.5 py-2.5 border rounded-sm"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).phone]
                          ]),
                          unref(form).errors.phone ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-[11px] text-red-500 mt-1 block"
                          }, toDisplayString(unref(form).errors.phone), 1)) : createCommentVNode("", true)
                        ]),
                        createVNode("div", { class: "md:col-span-2" }, [
                          createVNode("label", {
                            class: "block text-xs font-bold uppercase tracking-wider mb-1.5",
                            style: { color: "var(--color-ink-2)" }
                          }, [
                            createTextVNode(" Alamat Lengkap "),
                            createVNode("span", { class: "text-red-500" }, "*")
                          ]),
                          withDirectives(createVNode("textarea", {
                            "onUpdate:modelValue": ($event) => unref(form).address = $event,
                            rows: "3",
                            required: "",
                            placeholder: "Jalan, RT/RW, Kelurahan, Kecamatan, Kota Samarinda...",
                            class: "w-full text-sm px-3.5 py-2.5 border rounded-sm resize-y"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).address]
                          ]),
                          unref(form).errors.address ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-[11px] text-red-500 mt-1 block"
                          }, toDisplayString(unref(form).errors.address), 1)) : createCommentVNode("", true)
                        ]),
                        createVNode("div", { class: "md:col-span-2 space-y-2.5" }, [
                          createVNode("label", {
                            class: "block text-xs font-bold uppercase tracking-wider",
                            style: { color: "var(--color-ink-2)" }
                          }, [
                            createTextVNode(" Asal Instansi / OPD "),
                            createVNode("span", { class: "text-red-500" }, "*")
                          ]),
                          createVNode("div", {
                            class: "inline-flex rounded-sm border p-0.5 gap-1",
                            style: { backgroundColor: "var(--color-paper-2)", borderColor: "var(--color-rule)" }
                          }, [
                            createVNode("button", {
                              type: "button",
                              onClick: ($event) => setOpdMode("select"),
                              class: "px-3.5 py-1.5 rounded-sm text-xs font-semibold transition",
                              style: opdMode.value === "select" ? { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" } : { color: "var(--color-ink-2)" }
                            }, " Pilih dari OPD ", 12, ["onClick"]),
                            createVNode("button", {
                              type: "button",
                              onClick: ($event) => setOpdMode("manual"),
                              class: "px-3.5 py-1.5 rounded-sm text-xs font-semibold transition",
                              style: opdMode.value === "manual" ? { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" } : { color: "var(--color-ink-2)" }
                            }, " Tulis Manual ", 12, ["onClick"])
                          ]),
                          opdMode.value === "select" ? (openBlock(), createBlock("div", { key: 0 }, [
                            createVNode(_component_SearchSelect, {
                              modelValue: unref(form).id_opd,
                              "onUpdate:modelValue": ($event) => unref(form).id_opd = $event,
                              options: bidangOptions.value,
                              placeholder: "Pilih OPD / Instansi"
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                            unref(form).errors.id_opd ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "text-[11px] text-red-500 mt-1 block"
                            }, toDisplayString(unref(form).errors.id_opd), 1)) : createCommentVNode("", true)
                          ])) : (openBlock(), createBlock("div", { key: 1 }, [
                            withDirectives(createVNode("input", {
                              type: "text",
                              "onUpdate:modelValue": ($event) => unref(form).institution_name = $event,
                              placeholder: "Contoh: Universitas Mulawarman / Masyarakat Umum",
                              class: "w-full text-sm px-3.5 py-2.5 border rounded-sm"
                            }, null, 8, ["onUpdate:modelValue"]), [
                              [vModelText, unref(form).institution_name]
                            ]),
                            unref(form).errors.institution_name ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "text-[11px] text-red-500 mt-1 block"
                            }, toDisplayString(unref(form).errors.institution_name), 1)) : createCommentVNode("", true)
                          ]))
                        ])
                      ]),
                      createVNode("div", {
                        class: "flex items-center justify-end gap-3 pt-4 border-t",
                        style: { borderColor: "var(--color-rule)" }
                      }, [
                        createVNode("button", {
                          type: "submit",
                          disabled: unref(form).processing,
                          class: "px-5 py-2.5 rounded-sm text-xs font-bold inline-flex items-center gap-2 transition hover:opacity-90 disabled:opacity-50",
                          style: { backgroundColor: "var(--color-accent)", color: "var(--color-accent-ink)" }
                        }, [
                          unref(form).processing ? (openBlock(), createBlock(_component_Icon, {
                            key: 0,
                            icon: "svg-spinners:ring-resize",
                            class: "w-4 h-4 animate-spin"
                          })) : (openBlock(), createBlock(_component_Icon, {
                            key: 1,
                            icon: "solar:diskette-bold",
                            class: "w-4 h-4"
                          })),
                          createVNode("span", null, "Simpan Perubahan")
                        ], 8, ["disabled"])
                      ])
                    ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Backend/Profile/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
