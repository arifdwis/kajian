import { computed, ref, resolveComponent, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, vModelText, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderClass, ssrRenderStyle } from "vue/server-renderer";
import { usePage, useForm, Head, Link, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-zSzCl-fx.js";
import { _ as _sfc_main$2 } from "./ConfirmModal-C43yiw5v.js";
import { useToast } from "vue-toastification";
import "flowbite-vue";
import "./ApplicationLogo-DgMNk0rL.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@iconify/vue";
import "mitt";
const _sfc_main = {
  __name: "Show",
  __ssrInlineRender: true,
  props: {
    kajian: Object,
    publishMissing: { type: Array, default: () => [] }
  },
  setup(__props) {
    const toast = useToast();
    const props = __props;
    const formatMember = (member) => {
      if (!member) return "";
      if (typeof member === "object") {
        const nama = member.nama || member.name || "";
        const peran = member.peran || member.role || "";
        return peran ? `${nama} (${peran})` : nama;
      }
      return String(member);
    };
    const page = usePage();
    const roles = computed(() => page.props.auth.roles || []);
    const isAdmin = computed(() => roles.value.some((r) => ["superadmin", "admin"].includes(r)));
    const getFile = (type) => {
      if (!props.kajian.files) return null;
      return props.kajian.files.find((f) => f.tipe === type);
    };
    const filePdf = computed(() => getFile("pdf"));
    const fileRingkasanEksekutif = computed(() => getFile("ringkasan_eksekutif"));
    const filePresentasi = computed(() => getFile("presentasi"));
    const fileCover = computed(() => getFile("cover"));
    const hasAnyFiles = computed(() => filePdf.value || fileRingkasanEksekutif.value || filePresentasi.value || fileCover.value);
    const getFileUrl = (file) => {
      if (!file) return null;
      return file.file_url || `/storage/${file.file_path}`;
    };
    const getGalleryUrl = (item) => {
      if (!item) return null;
      return item.file_url || `/storage/${item.file_path}`;
    };
    const formatSize = (bytes) => {
      if (!bytes || isNaN(bytes)) return "-";
      const k = 1024;
      const sizes = ["Bytes", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };
    const formatDate = (value) => {
      if (!value) return "-";
      return new Date(value).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    };
    const getVersionDescription = (ver) => {
      if (!ver) return "Update data kajian";
      if (ver.changes_summary && typeof ver.changes_summary === "object") {
        return ver.changes_summary.description || "Update data kajian";
      }
      if (typeof ver.changes_summary === "string") {
        try {
          const parsed = JSON.parse(ver.changes_summary);
          return parsed.description || ver.changes_summary;
        } catch {
          return ver.changes_summary;
        }
      }
      return ver.description || "Update data kajian";
    };
    const showConfirmModal = ref(false);
    const confirmModalConfig = ref({
      title: "",
      message: "",
      confirmText: "",
      type: "danger",
      onConfirm: () => {
      }
    });
    const openConfirm = (title, message, confirmText, type, onConfirm) => {
      confirmModalConfig.value = { title, message, confirmText, type, onConfirm };
      showConfirmModal.value = true;
    };
    const showRevisionModal = ref(false);
    const revisionForm = useForm({
      review_note: ""
    });
    const submitReview = () => {
      openConfirm(
        "Ajukan untuk Review",
        "Kajian akan dikirim ke Admin Bapperida untuk diverifikasi sebelum dipublikasikan. Lanjutkan?",
        "Ya, Ajukan Review",
        "info",
        () => {
          router.post(route("kajian.submit-review", props.kajian.uuid), {}, {
            onSuccess: () => {
              showConfirmModal.value = false;
            },
            onError: () => toast.error("Gagal mengajukan review.")
          });
        }
      );
    };
    const sendRevision = () => {
      revisionForm.post(route("kajian.request-revision", props.kajian.uuid), {
        preserveScroll: true,
        onSuccess: () => {
          showRevisionModal.value = false;
          revisionForm.reset();
        }
      });
    };
    const publishKajian = () => {
      openConfirm(
        "Publikasikan Kajian",
        "Apakah Anda yakin ingin mempublikasikan kajian ini?",
        "Ya, Publikasikan",
        "success",
        () => {
          router.post(route("kajian.publish", props.kajian.uuid), {}, {
            onSuccess: () => {
              showConfirmModal.value = false;
            },
            onError: () => toast.error("Gagal mempublikasikan kajian.")
          });
        }
      );
    };
    const archiveKajian = () => {
      openConfirm(
        "Arsipkan Kajian",
        "Apakah Anda yakin ingin mengarsipkan kajian ini?",
        "Ya, Arsipkan",
        "warning",
        () => {
          router.post(route("kajian.archive", props.kajian.uuid), {}, {
            onSuccess: () => {
              showConfirmModal.value = false;
            },
            onError: () => toast.error("Gagal mengarsipkan kajian.")
          });
        }
      );
    };
    const toDraftKajian = () => {
      openConfirm(
        "Kembalikan ke Draft",
        "Apakah Anda yakin ingin mengembalikan status kajian ini ke draft?",
        "Ya, Set ke Draft",
        "warning",
        () => {
          router.post(route("kajian.draft", props.kajian.uuid), {}, {
            onSuccess: () => {
              showConfirmModal.value = false;
            },
            onError: () => toast.error("Gagal memproses.")
          });
        }
      );
    };
    const deleteKajian = () => {
      openConfirm(
        "Hapus Kajian",
        "Apakah Anda yakin ingin menghapus kajian ini? Tindakan ini tidak dapat dibatalkan.",
        "Ya, Hapus",
        "danger",
        () => {
          router.delete(route("kajian.destroy", props.kajian.uuid), {
            onSuccess: () => {
              showConfirmModal.value = false;
            },
            onError: () => toast.error("Gagal menghapus kajian.")
          });
        }
      );
    };
    const toggleVisibility = (file) => {
      router.post(route("kajian.toggle-file-visibility", { uuid: props.kajian.uuid, fileId: file.id }), {}, {
        preserveScroll: true,
        onError: () => toast.error("Gagal mengubah akses berkas.")
      });
    };
    const followUpForm = useForm({
      tindak_lanjut_status: props.kajian.tindak_lanjut_status || "belum",
      tindak_lanjut_catatan: props.kajian.tindak_lanjut_catatan || ""
    });
    const saveFollowUp = () => {
      followUpForm.post(route("kajian.follow-up", props.kajian.uuid), {
        preserveScroll: true,
        onError: () => toast.error("Gagal menyimpan tindak lanjut rekomendasi.")
      });
    };
    const galleryInputRef = ref(null);
    const galleryForm = useForm({
      file: null,
      caption: ""
    });
    const onGalleryFileChange = (e) => {
      var _a;
      const file = (_a = e.target.files) == null ? void 0 : _a[0];
      if (file) {
        galleryForm.file = file;
      }
    };
    const uploadGallery = () => {
      if (!galleryForm.file) {
        toast.warning("Pilih foto dokumentasi terlebih dahulu.");
        return;
      }
      galleryForm.post(route("kajian.upload-gallery", props.kajian.uuid), {
        preserveScroll: true,
        forceFormData: true,
        onSuccess: () => {
          galleryForm.reset();
          if (galleryInputRef.value) galleryInputRef.value.value = "";
        }
      });
    };
    const deleteGalleryItem = (item) => {
      openConfirm(
        "Hapus Foto Dokumentasi",
        "Apakah Anda yakin ingin menghapus foto dokumentasi ini?",
        "Ya, Hapus",
        "danger",
        () => {
          router.delete(route("kajian.delete-gallery", { uuid: props.kajian.uuid, galleryId: item.id }), {
            preserveScroll: true,
            onSuccess: () => {
              showConfirmModal.value = false;
            },
            onError: () => toast.error("Gagal menghapus foto.")
          });
        }
      );
    };
    const previewImage = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), {
        title: __props.kajian.judul
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
          if (_push2) {
            _push2(`<div class="space-y-6"${_scopeId}><div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700"${_scopeId}><div class="flex items-center gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("kajian.index"),
              class: "p-2.5 bg-gray-50 dark:bg-gray-700 dark:text-gray-300 hover:bg-paper-2 hover:text-blue-600 rounded-sm transition-colors duration-150"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    icon: "solar:arrow-left-outline",
                    class: "w-5 h-5"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_Icon, {
                      icon: "solar:arrow-left-outline",
                      class: "w-5 h-5"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div${_scopeId}><span class="text-xs font-semibold text-blue-600 dark:text-blue-400 capitalize bg-paper-2 dark:bg-blue-900/30 px-2.5 py-1 rounded-full border border-blue-100 dark:border-blue-800"${_scopeId}>${ssrInterpolate((_a = __props.kajian.jenis_kajian) == null ? void 0 : _a.nama)}</span><h3 class="text-lg font-bold text-gray-900 dark:text-white mt-2 max-w-2xl line-clamp-1"${ssrRenderAttr("title", __props.kajian.judul)}${_scopeId}>${ssrInterpolate(__props.kajian.judul)}</h3></div></div><div class="flex flex-wrap gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("kajian.edit", __props.kajian.uuid),
              class: "px-4 py-2.5 bg-gray-100 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-200 text-gray-700 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    icon: "solar:pen-bold",
                    class: "w-4 h-4"
                  }, null, _parent3, _scopeId2));
                  _push3(` Edit `);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      icon: "solar:pen-bold",
                      class: "w-4 h-4"
                    }),
                    createTextVNode(" Edit ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (__props.kajian.status === "draft" && !isAdmin.value) {
              _push2(`<button${ssrIncludeBooleanAttr(__props.publishMissing.length > 0) ? " disabled" : ""} class="px-4 py-2.5 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"${ssrRenderAttr("title", __props.publishMissing.length > 0 ? "Lengkapi semua 6 tahapan dan berkas PDF terlebih dahulu" : "Ajukan ke Admin untuk direview")}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:plain-2-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` Ajukan Review </button>`);
            } else {
              _push2(`<!---->`);
            }
            if (["draft", "review"].includes(__props.kajian.status) && isAdmin.value) {
              _push2(`<button class="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:chat-round-dots-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` Minta Revisi </button>`);
            } else {
              _push2(`<!---->`);
            }
            if (["draft", "review"].includes(__props.kajian.status) && isAdmin.value) {
              _push2(`<button${ssrIncludeBooleanAttr(__props.publishMissing.length > 0) ? " disabled" : ""} class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"${ssrRenderAttr("title", __props.publishMissing.length > 0 ? "Lengkapi semua 6 tahapan dan berkas PDF terlebih dahulu" : "Publikasikan kajian")}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:check-square-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` Publish </button>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.kajian.status === "published" && isAdmin.value) {
              _push2(`<button class="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:archive-down-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` Arsipkan </button>`);
            } else {
              _push2(`<!---->`);
            }
            if (["published", "archived", "review"].includes(__props.kajian.status)) {
              _push2(`<button class="px-4 py-2.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2 border border-indigo-100 dark:border-indigo-800"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:notes-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` Kembalikan ke Draft </button>`);
            } else {
              _push2(`<!---->`);
            }
            if (isAdmin.value) {
              _push2(`<button class="px-4 py-2.5 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 hover:bg-red-100 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2 border border-red-100 dark:border-red-900/50"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:trash-bin-trash-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(` Hapus </button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            if (__props.kajian.review_note) {
              _push2(`<div class="p-4 rounded-card border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 space-y-1.5"${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2 text-xs font-bold text-rose-900 dark:text-rose-200"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:danger-circle-bold",
                class: "w-4 h-4 text-rose-600 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>Catatan Revisi dari Admin</span></div>`);
              if (__props.kajian.reviewer || __props.kajian.reviewed_at) {
                _push2(`<span class="text-[11px] text-rose-700 dark:text-rose-300"${_scopeId}>${ssrInterpolate(((_b = __props.kajian.reviewer) == null ? void 0 : _b.name) || "Admin")} • ${ssrInterpolate(formatDate(__props.kajian.reviewed_at))}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><p class="text-xs text-rose-800 dark:text-rose-200 leading-relaxed whitespace-pre-line pl-6"${_scopeId}>${ssrInterpolate(__props.kajian.review_note)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (["draft", "review"].includes(__props.kajian.status) && __props.publishMissing.length > 0) {
              _push2(`<div class="p-4 rounded-card border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 space-y-2"${_scopeId}><div class="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:shield-warning-bold",
                class: "w-4 h-4 text-amber-600 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>Kajian belum memenuhi syarat publikasi (${ssrInterpolate(__props.publishMissing.length)} item belum lengkap):</span></div><ul class="list-disc list-inside text-[11px] text-amber-800 dark:text-amber-300 space-y-0.5 pl-1"${_scopeId}><!--[-->`);
              ssrRenderList(__props.publishMissing, (msg, i) => {
                _push2(`<li${_scopeId}>${ssrInterpolate(msg)}</li>`);
              });
              _push2(`<!--]--></ul></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="grid grid-cols-1 lg:grid-cols-3 gap-6"${_scopeId}><div class="lg:col-span-2 space-y-6"${_scopeId}><div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6"${_scopeId}><div class="flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 pb-4"${_scopeId}><h4 class="font-bold text-gray-800 dark:text-white"${_scopeId}>Rincian Dokumen</h4><span class="${ssrRenderClass([{
              "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800": __props.kajian.status === "published",
              "bg-paper-2 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800": __props.kajian.status === "draft",
              "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800": __props.kajian.status === "review",
              "bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-950/30 dark:text-gray-400 dark:border-gray-800": __props.kajian.status === "archived"
            }, "ml-auto px-2.5 py-0.5 rounded-full text-xs font-bold border capitalize"])}"${_scopeId}> Status: ${ssrInterpolate(__props.kajian.status)}</span></div><div class="grid grid-cols-2 md:grid-cols-4 gap-6"${_scopeId}><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Tahun Terbit</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate((_c = __props.kajian.tahun) == null ? void 0 : _c.tahun)}</span></div><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Bidang</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate((_d = __props.kajian.bidang) == null ? void 0 : _d.nama)}</span></div><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Tanggal Mulai</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate(formatDate(__props.kajian.tanggal_mulai))}</span></div><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Tanggal Selesai</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate(formatDate(__props.kajian.tanggal_selesai || __props.kajian.tanggal))}</span></div><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Lokasi Kajian</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate(__props.kajian.lokasi || "-")}</span></div><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Penanggung Jawab</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate(__props.kajian.penanggung_jawab || "-")}</span></div><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Koordinator</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate(__props.kajian.koordinator || "-")}</span></div><div${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Mitra Kerja</span><span class="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block"${_scopeId}>${ssrInterpolate(__props.kajian.mitra || "-")}</span></div></div>`);
            if (Array.isArray(__props.kajian.tim) && __props.kajian.tim.length > 0) {
              _push2(`<div class="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Tim Pelaksana</span><div class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(__props.kajian.tim, (member, idx) => {
                _push2(`<span class="text-xs font-medium px-3 py-1 rounded-full border" style="${ssrRenderStyle({ "background-color": "var(--color-paper-2)", "color": "var(--color-ink)", "border-color": "var(--color-rule)" })}"${_scopeId}>${ssrInterpolate(formatMember(member))}</span>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.kajian.ringkasan) {
              _push2(`<div class="space-y-2 pt-4 border-t border-gray-100 dark:border-gray-700"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Ringkasan Eksekutif (Abstrak)</span><p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-light whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.kajian.ringkasan)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100 dark:border-gray-700"${_scopeId}>`);
            if (__props.kajian.tujuan) {
              _push2(`<div class="space-y-1"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Tujuan Kajian</span><p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.kajian.tujuan)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.kajian.latar_belakang) {
              _push2(`<div class="space-y-1"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Latar Belakang Singkat</span><p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.kajian.latar_belakang)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.kajian.metodologi) {
              _push2(`<div class="space-y-1 md:col-span-2"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Metodologi Kajian</span><p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.kajian.metodologi)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="grid grid-cols-1 gap-6 pt-4 border-t border-gray-100 dark:border-gray-700"${_scopeId}>`);
            if (__props.kajian.temuan) {
              _push2(`<div class="space-y-1"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Hasil Utama / Temuan</span><p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.kajian.temuan)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.kajian.rekomendasi) {
              _push2(`<div class="space-y-1"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Rekomendasi Kebijakan</span><p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.kajian.rekomendasi)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.kajian.implikasi) {
              _push2(`<div class="space-y-1"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Implikasi terhadap Pembangunan Daerah</span><p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.kajian.implikasi)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (__props.kajian.keywords && __props.kajian.keywords.length > 0) {
              _push2(`<div class="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2"${_scopeId}><span class="text-[10px] text-gray-400 font-bold uppercase tracking-wider block"${_scopeId}>Kata Kunci</span><div class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(__props.kajian.keywords, (kw) => {
                _push2(`<span class="text-xs bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium px-3 py-1 rounded-sm border border-gray-100 dark:border-gray-600"${_scopeId}>${ssrInterpolate(kw.nama)}</span>`);
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-[11px] text-gray-500"${_scopeId}><div${_scopeId}><span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold"${_scopeId}>Tanggal Upload</span><span class="font-medium text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(formatDate(__props.kajian.created_at))}</span></div><div${_scopeId}><span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold"${_scopeId}>Admin Pengunggah</span><span class="font-medium text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(((_e = __props.kajian.creator) == null ? void 0 : _e.name) || "-")}</span></div><div${_scopeId}><span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold"${_scopeId}>Dilihat</span><span class="font-medium text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(__props.kajian.view_count || 0)} kali</span></div><div${_scopeId}><span class="block text-[10px] uppercase tracking-wider text-gray-400 font-bold"${_scopeId}>Diunduh</span><span class="font-medium text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(__props.kajian.download_count || 0)} kali</span></div></div></div><div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-4"${_scopeId}><div class="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3"${_scopeId}><div${_scopeId}><h4 class="font-bold text-gray-800 dark:text-white text-sm"${_scopeId}>Pelacak Tindak Lanjut Rekomendasi</h4><p class="text-[11px] text-gray-500 mt-0.5"${_scopeId}>Catat progres adopsi rekomendasi kajian dalam kebijakan daerah.</p></div><span class="${ssrRenderClass([{
              "bg-emerald-50 text-emerald-700 border-emerald-200": unref(followUpForm).tindak_lanjut_status === "diadopsi",
              "bg-amber-50 text-amber-700 border-amber-200": unref(followUpForm).tindak_lanjut_status === "proses",
              "bg-gray-50 text-gray-600 border-gray-200": unref(followUpForm).tindak_lanjut_status === "belum"
            }, "px-2.5 py-0.5 rounded-full text-[11px] font-bold border capitalize"])}"${_scopeId}>${ssrInterpolate(unref(followUpForm).tindak_lanjut_status === "diadopsi" ? "Diadopsi" : unref(followUpForm).tindak_lanjut_status === "proses" ? "Dalam Proses" : "Belum Ditindaklanjuti")}</span></div><form class="space-y-3"${_scopeId}><div${_scopeId}><label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1.5"${_scopeId}>Status Tindak Lanjut</label><div class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
            ssrRenderList([
              { val: "belum", label: "Belum" },
              { val: "proses", label: "Dalam Proses" },
              { val: "diadopsi", label: "Diadopsi Kebijakan" }
            ], (opt) => {
              _push2(`<button type="button" class="${ssrRenderClass([unref(followUpForm).tindak_lanjut_status === opt.val ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700", "px-3 py-1.5 rounded-sm text-xs font-semibold border transition-colors"])}"${_scopeId}>${ssrInterpolate(opt.label)}</button>`);
            });
            _push2(`<!--]--></div></div><div${_scopeId}><label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1.5"${_scopeId}>Catatan / Bukti Tindak Lanjut</label><textarea rows="3" placeholder="Contoh: Sudah masuk rencana aksi RPJMD atau Perwali Nomor..." class="w-full text-xs rounded-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"${_scopeId}>${ssrInterpolate(unref(followUpForm).tindak_lanjut_catatan)}</textarea></div><div class="flex justify-end"${_scopeId}><button type="submit"${ssrIncludeBooleanAttr(unref(followUpForm).processing) ? " disabled" : ""} class="px-4 py-2 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 text-white text-xs font-bold rounded-sm transition-colors"${_scopeId}>${ssrInterpolate(unref(followUpForm).processing ? "Menyimpan..." : "Simpan Tindak Lanjut")}</button></div></form></div><div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-5"${_scopeId}><div class="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3"${_scopeId}><div${_scopeId}><h4 class="font-bold text-gray-800 dark:text-white text-sm"${_scopeId}>Galeri Dokumentasi Kegiatan</h4><p class="text-[11px] text-gray-500 mt-0.5"${_scopeId}>Unggah foto FGD, survei lapangan, atau ekspose hasil kajian (maks. 5 MB/foto).</p></div><span class="text-[11px] font-semibold text-gray-500"${_scopeId}>${ssrInterpolate((__props.kajian.galleries || []).length)} Foto</span></div><form class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-gray-50 dark:bg-gray-900/40 p-4 rounded-md border border-gray-100 dark:border-gray-700"${_scopeId}><div class="md:col-span-5"${_scopeId}><label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1"${_scopeId}>Pilih Foto (JPG/PNG/WEBP)</label><input type="file" accept="image/jpeg,image/png,image/jpg,image/webp" class="w-full text-xs text-gray-600 dark:text-gray-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-gray-900 file:text-white hover:file:bg-gray-800"${_scopeId}></div><div class="md:col-span-5"${_scopeId}><label class="block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1"${_scopeId}>Keterangan Foto</label><input type="text"${ssrRenderAttr("value", unref(galleryForm).caption)} placeholder="Contoh: FGD bersama OPD terkait" class="w-full text-xs rounded-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"${_scopeId}></div><div class="md:col-span-2"${_scopeId}><button type="submit"${ssrIncludeBooleanAttr(unref(galleryForm).processing) ? " disabled" : ""} class="w-full px-3 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-sm transition-colors inline-flex items-center justify-center gap-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:upload-minimalistic-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(` Unggah </button></div></form>`);
            if (!__props.kajian.galleries || __props.kajian.galleries.length === 0) {
              _push2(`<div class="text-center py-8 text-xs text-gray-400"${_scopeId}> Belum ada foto dokumentasi kegiatan yang diunggah. </div>`);
            } else {
              _push2(`<div class="grid grid-cols-2 sm:grid-cols-3 gap-4"${_scopeId}><!--[-->`);
              ssrRenderList(__props.kajian.galleries, (item) => {
                _push2(`<div class="group border border-gray-100 dark:border-gray-700 rounded-md overflow-hidden bg-white dark:bg-gray-900"${_scopeId}><div class="aspect-[4/3] bg-gray-100 dark:bg-gray-800 relative overflow-hidden cursor-pointer"${_scopeId}><img${ssrRenderAttr("src", getGalleryUrl(item))}${ssrRenderAttr("alt", item.caption || "Dokumentasi")} class="w-full h-full object-cover"${_scopeId}><button type="button" class="absolute top-2 right-2 p-1.5 bg-white/90 hover:bg-red-600 text-red-600 hover:text-white rounded-sm shadow-sm transition-colors opacity-0 group-hover:opacity-100" title="Hapus Foto"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "solar:trash-bin-trash-bold",
                  class: "w-3.5 h-3.5"
                }, null, _parent2, _scopeId));
                _push2(`</button></div><div class="p-2.5"${_scopeId}><p class="text-[11px] text-gray-600 dark:text-gray-300 line-clamp-2"${_scopeId}>${ssrInterpolate(item.caption || "Dokumentasi kegiatan")}</p></div></div>`);
              });
              _push2(`<!--]--></div>`);
            }
            _push2(`</div></div><div class="space-y-6"${_scopeId}><div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-6"${_scopeId}><h4 class="font-bold text-gray-800 dark:text-white text-sm border-b border-gray-50 dark:border-gray-700 pb-3"${_scopeId}>Cover &amp; Lampiran Berkas</h4>`);
            if (!hasAnyFiles.value) {
              _push2(`<div class="text-center py-8"${_scopeId}><div class="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:folder-open-bold-duotone",
                class: "w-8 h-8 text-gray-400 dark:text-gray-500"
              }, null, _parent2, _scopeId));
              _push2(`</div><p class="text-xs font-semibold text-gray-400"${_scopeId}>Belum ada berkas</p><p class="text-[10px] text-gray-300 dark:text-gray-600 mt-1"${_scopeId}>Dokumen cover, laporan, ringkasan eksekutif, dan presentasi belum tersedia.</p></div>`);
            } else {
              _push2(`<!--[--><div class="aspect-[4/3] bg-gray-100 dark:bg-gray-900 rounded-card overflow-hidden border border-gray-200 dark:border-gray-700 relative flex items-center justify-center"${_scopeId}>`);
              if (fileCover.value) {
                _push2(`<img${ssrRenderAttr("src", getFileUrl(fileCover.value))} alt="Cover" class="w-full h-full object-cover"${_scopeId}>`);
              } else {
                _push2(`<div class="text-center p-6 text-gray-300"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "solar:gallery-bold",
                  class: "w-12 h-12 mx-auto mb-2"
                }, null, _parent2, _scopeId));
                _push2(`<span class="text-xs"${_scopeId}>Tidak ada cover</span></div>`);
              }
              _push2(`</div><div class="space-y-3"${_scopeId}><!--[-->`);
              ssrRenderList([
                { file: filePdf.value, label: "Laporan Lengkap", icon: "solar:file-text-bold", box: "bg-red-50 text-red-500", extra: " • PDF" },
                { file: fileRingkasanEksekutif.value, label: "Ringkasan Eksekutif", icon: "solar:document-text-bold", box: "bg-emerald-50 text-emerald-500", extra: "" },
                { file: filePresentasi.value, label: "Bahan Presentasi / Slide", icon: "solar:play-bold", box: "bg-amber-50 text-amber-500", extra: "" }
              ].filter((e) => e.file), (entry) => {
                _push2(`<div class="p-3 border border-gray-100 dark:border-gray-700 rounded-sm space-y-2"${_scopeId}><a${ssrRenderAttr("href", getFileUrl(entry.file))} target="_blank" class="w-full flex items-center gap-3 hover:opacity-80 transition-opacity"${_scopeId}><div class="${ssrRenderClass(["p-2 rounded-sm shrink-0", entry.box])}"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: entry.icon,
                  class: "w-5 h-5"
                }, null, _parent2, _scopeId));
                _push2(`</div><div class="min-w-0 flex-1"${_scopeId}><span class="block text-xs font-bold text-gray-800 dark:text-gray-200 truncate"${_scopeId}>${ssrInterpolate(entry.label)}</span><span class="text-[10px] text-gray-400 block mt-0.5"${_scopeId}>${ssrInterpolate(formatSize(entry.file.file_size))}${ssrInterpolate(entry.extra)}</span></div>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "solar:download-bold",
                  class: "w-4 h-4 text-gray-400"
                }, null, _parent2, _scopeId));
                _push2(`</a><div class="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700"${_scopeId}><span class="${ssrRenderClass([entry.file.is_public === false ? "text-amber-700 dark:text-amber-400" : "text-emerald-700 dark:text-emerald-400", "text-[10px] font-bold inline-flex items-center gap-1"])}"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: entry.file.is_public === false ? "solar:lock-bold" : "solar:globus-bold",
                  class: "w-3.5 h-3.5"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(entry.file.is_public === false ? "Terbatas (Wajib Login)" : "Publik (Terbuka)")}</span><button type="button" class="text-[10px] font-semibold px-2 py-1 rounded-sm border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"${_scopeId}> Ubah ke ${ssrInterpolate(entry.file.is_public === false ? "Publik" : "Terbatas")}</button></div></div>`);
              });
              _push2(`<!--]-->`);
              if (!filePdf.value && !fileRingkasanEksekutif.value && !filePresentasi.value) {
                _push2(`<div class="flex items-center gap-2.5 p-3 rounded-lg bg-gray-50 dark:bg-gray-900"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "solar:info-circle-bold",
                  class: "w-4 h-4 shrink-0 text-gray-400"
                }, null, _parent2, _scopeId));
                _push2(`<span class="text-[11px] text-gray-400"${_scopeId}>Laporan, ringkasan eksekutif, dan presentasi belum tersedia.</span></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><!--]-->`);
            }
            _push2(`</div><div class="bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-6"${_scopeId}><h4 class="font-bold text-gray-800 dark:text-white text-sm border-b border-gray-50 dark:border-gray-700 pb-3 flex items-center justify-between"${_scopeId}><span${_scopeId}>Riwayat Versi</span><span class="bg-paper-2 text-blue-600 dark:bg-blue-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full"${_scopeId}>v${ssrInterpolate(__props.kajian.version)}</span></h4><div class="space-y-4 max-h-[300px] overflow-y-auto"${_scopeId}>`);
            if (!__props.kajian.versions || __props.kajian.versions.length === 0) {
              _push2(`<div class="text-center text-xs text-gray-400 py-6"${_scopeId}> Belum ada riwayat perubahan terekam. </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(__props.kajian.versions, (ver) => {
              var _a2;
              _push2(`<div class="relative pl-5 border-l-2 border-gray-100 dark:border-gray-700 pb-4 last:pb-0"${_scopeId}><div class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-paper-20"${_scopeId}></div><div class="flex items-center justify-between"${_scopeId}><span class="text-[10px] font-bold text-blue-600 bg-paper-2 dark:bg-blue-900/30 px-2 py-0.5 rounded"${_scopeId}> Versi ${ssrInterpolate(ver.version_number)}</span><span class="text-[9px] text-gray-400"${_scopeId}>${ssrInterpolate(new Date(ver.created_at).toLocaleDateString("id-ID"))}</span></div><p class="text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium leading-relaxed"${_scopeId}>${ssrInterpolate(getVersionDescription(ver))}</p><span class="text-[9px] text-gray-400 mt-1 block"${_scopeId}>Oleh: ${ssrInterpolate(((_a2 = ver.creator) == null ? void 0 : _a2.name) || "Sistem")}</span></div>`);
            });
            _push2(`<!--]--></div></div></div></div>`);
            if (showRevisionModal.value) {
              _push2(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"${_scopeId}><div class="bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 max-w-md w-full p-6 space-y-4"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><h4 class="font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>Minta Revisi Kajian</h4><button type="button" class="text-gray-400 hover:text-gray-600"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:close-circle-bold",
                class: "w-5 h-5"
              }, null, _parent2, _scopeId));
              _push2(`</button></div><p class="text-xs text-gray-500"${_scopeId}> Kajian akan dikembalikan ke status draft dan pengunggah akan menerima notifikasi berisi catatan Anda. </p><form class="space-y-3"${_scopeId}><div${_scopeId}><label class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1"${_scopeId}>Catatan Revisi</label><textarea rows="4" required placeholder="Jelaskan bagian mana yang perlu diperbaiki..." class="w-full text-xs rounded-sm border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"${_scopeId}>${ssrInterpolate(unref(revisionForm).review_note)}</textarea>`);
              if (unref(revisionForm).errors.review_note) {
                _push2(`<p class="text-[11px] text-red-600 mt-1"${_scopeId}>${ssrInterpolate(unref(revisionForm).errors.review_note)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="flex justify-end gap-2 pt-2"${_scopeId}><button type="button" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-sm"${_scopeId}> Batal </button><button type="submit"${ssrIncludeBooleanAttr(unref(revisionForm).processing) ? " disabled" : ""} class="px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold rounded-sm"${_scopeId}>${ssrInterpolate(unref(revisionForm).processing ? "Mengirim..." : "Kirim Catatan Revisi")}</button></div></form></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (previewImage.value) {
              _push2(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"${_scopeId}><div class="max-w-3xl w-full bg-white dark:bg-gray-900 rounded-md overflow-hidden"${_scopeId}><img${ssrRenderAttr("src", getGalleryUrl(previewImage.value))}${ssrRenderAttr("alt", previewImage.value.caption || "Dokumentasi")} class="w-full max-h-[75vh] object-contain bg-black"${_scopeId}><div class="p-4 flex items-center justify-between gap-4"${_scopeId}><p class="text-xs text-gray-700 dark:text-gray-200"${_scopeId}>${ssrInterpolate(previewImage.value.caption || "Dokumentasi kegiatan")}</p><button type="button" class="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold rounded-sm"${_scopeId}> Tutup </button></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_sfc_main$2, {
              show: showConfirmModal.value,
              title: confirmModalConfig.value.title,
              message: confirmModalConfig.value.message,
              "confirm-text": confirmModalConfig.value.confirmText,
              type: confirmModalConfig.value.type,
              onConfirm: confirmModalConfig.value.onConfirm,
              onCancel: ($event) => showConfirmModal.value = false
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-6" }, [
                createVNode("div", { class: "flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700" }, [
                  createVNode("div", { class: "flex items-center gap-3" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("kajian.index"),
                      class: "p-2.5 bg-gray-50 dark:bg-gray-700 dark:text-gray-300 hover:bg-paper-2 hover:text-blue-600 rounded-sm transition-colors duration-150"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          icon: "solar:arrow-left-outline",
                          class: "w-5 h-5"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    createVNode("div", null, [
                      createVNode("span", { class: "text-xs font-semibold text-blue-600 dark:text-blue-400 capitalize bg-paper-2 dark:bg-blue-900/30 px-2.5 py-1 rounded-full border border-blue-100 dark:border-blue-800" }, toDisplayString((_f = __props.kajian.jenis_kajian) == null ? void 0 : _f.nama), 1),
                      createVNode("h3", {
                        class: "text-lg font-bold text-gray-900 dark:text-white mt-2 max-w-2xl line-clamp-1",
                        title: __props.kajian.judul
                      }, toDisplayString(__props.kajian.judul), 9, ["title"])
                    ])
                  ]),
                  createVNode("div", { class: "flex flex-wrap gap-2" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("kajian.edit", __props.kajian.uuid),
                      class: "px-4 py-2.5 bg-gray-100 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-200 text-gray-700 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          icon: "solar:pen-bold",
                          class: "w-4 h-4"
                        }),
                        createTextVNode(" Edit ")
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    __props.kajian.status === "draft" && !isAdmin.value ? (openBlock(), createBlock("button", {
                      key: 0,
                      onClick: submitReview,
                      disabled: __props.publishMissing.length > 0,
                      class: "px-4 py-2.5 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2",
                      title: __props.publishMissing.length > 0 ? "Lengkapi semua 6 tahapan dan berkas PDF terlebih dahulu" : "Ajukan ke Admin untuk direview"
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:plain-2-bold",
                        class: "w-4 h-4"
                      }),
                      createTextVNode(" Ajukan Review ")
                    ], 8, ["disabled", "title"])) : createCommentVNode("", true),
                    ["draft", "review"].includes(__props.kajian.status) && isAdmin.value ? (openBlock(), createBlock("button", {
                      key: 1,
                      onClick: ($event) => showRevisionModal.value = true,
                      class: "px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:chat-round-dots-bold",
                        class: "w-4 h-4"
                      }),
                      createTextVNode(" Minta Revisi ")
                    ], 8, ["onClick"])) : createCommentVNode("", true),
                    ["draft", "review"].includes(__props.kajian.status) && isAdmin.value ? (openBlock(), createBlock("button", {
                      key: 2,
                      onClick: publishKajian,
                      disabled: __props.publishMissing.length > 0,
                      class: "px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2",
                      title: __props.publishMissing.length > 0 ? "Lengkapi semua 6 tahapan dan berkas PDF terlebih dahulu" : "Publikasikan kajian"
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:check-square-bold",
                        class: "w-4 h-4"
                      }),
                      createTextVNode(" Publish ")
                    ], 8, ["disabled", "title"])) : createCommentVNode("", true),
                    __props.kajian.status === "published" && isAdmin.value ? (openBlock(), createBlock("button", {
                      key: 3,
                      onClick: archiveKajian,
                      class: "px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2"
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:archive-down-bold",
                        class: "w-4 h-4"
                      }),
                      createTextVNode(" Arsipkan ")
                    ])) : createCommentVNode("", true),
                    ["published", "archived", "review"].includes(__props.kajian.status) ? (openBlock(), createBlock("button", {
                      key: 4,
                      onClick: toDraftKajian,
                      class: "px-4 py-2.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2 border border-indigo-100 dark:border-indigo-800"
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:notes-bold",
                        class: "w-4 h-4"
                      }),
                      createTextVNode(" Kembalikan ke Draft ")
                    ])) : createCommentVNode("", true),
                    isAdmin.value ? (openBlock(), createBlock("button", {
                      key: 5,
                      onClick: deleteKajian,
                      class: "px-4 py-2.5 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 hover:bg-red-100 font-bold rounded-sm text-xs transition-colors duration-150 inline-flex items-center gap-2 border border-red-100 dark:border-red-900/50"
                    }, [
                      createVNode(_component_Icon, {
                        icon: "solar:trash-bin-trash-bold",
                        class: "w-4 h-4"
                      }),
                      createTextVNode(" Hapus ")
                    ])) : createCommentVNode("", true)
                  ])
                ]),
                __props.kajian.review_note ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "p-4 rounded-card border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 space-y-1.5"
                }, [
                  createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                    createVNode("div", { class: "flex items-center gap-2 text-xs font-bold text-rose-900 dark:text-rose-200" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:danger-circle-bold",
                        class: "w-4 h-4 text-rose-600 shrink-0"
                      }),
                      createVNode("span", null, "Catatan Revisi dari Admin")
                    ]),
                    __props.kajian.reviewer || __props.kajian.reviewed_at ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "text-[11px] text-rose-700 dark:text-rose-300"
                    }, toDisplayString(((_g = __props.kajian.reviewer) == null ? void 0 : _g.name) || "Admin") + " • " + toDisplayString(formatDate(__props.kajian.reviewed_at)), 1)) : createCommentVNode("", true)
                  ]),
                  createVNode("p", { class: "text-xs text-rose-800 dark:text-rose-200 leading-relaxed whitespace-pre-line pl-6" }, toDisplayString(__props.kajian.review_note), 1)
                ])) : createCommentVNode("", true),
                ["draft", "review"].includes(__props.kajian.status) && __props.publishMissing.length > 0 ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "p-4 rounded-card border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 space-y-2"
                }, [
                  createVNode("div", { class: "flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200" }, [
                    createVNode(_component_Icon, {
                      icon: "solar:shield-warning-bold",
                      class: "w-4 h-4 text-amber-600 shrink-0"
                    }),
                    createVNode("span", null, "Kajian belum memenuhi syarat publikasi (" + toDisplayString(__props.publishMissing.length) + " item belum lengkap):", 1)
                  ]),
                  createVNode("ul", { class: "list-disc list-inside text-[11px] text-amber-800 dark:text-amber-300 space-y-0.5 pl-1" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.publishMissing, (msg, i) => {
                      return openBlock(), createBlock("li", { key: i }, toDisplayString(msg), 1);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, [
                  createVNode("div", { class: "lg:col-span-2 space-y-6" }, [
                    createVNode("div", { class: "bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                      createVNode("div", { class: "flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 pb-4" }, [
                        createVNode("h4", { class: "font-bold text-gray-800 dark:text-white" }, "Rincian Dokumen"),
                        createVNode("span", {
                          class: ["ml-auto px-2.5 py-0.5 rounded-full text-xs font-bold border capitalize", {
                            "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800": __props.kajian.status === "published",
                            "bg-paper-2 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800": __props.kajian.status === "draft",
                            "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800": __props.kajian.status === "review",
                            "bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-950/30 dark:text-gray-400 dark:border-gray-800": __props.kajian.status === "archived"
                          }]
                        }, " Status: " + toDisplayString(__props.kajian.status), 3)
                      ]),
                      createVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-6" }, [
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Tahun Terbit"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString((_h = __props.kajian.tahun) == null ? void 0 : _h.tahun), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Bidang"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString((_i = __props.kajian.bidang) == null ? void 0 : _i.nama), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Tanggal Mulai"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString(formatDate(__props.kajian.tanggal_mulai)), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Tanggal Selesai"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString(formatDate(__props.kajian.tanggal_selesai || __props.kajian.tanggal)), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Lokasi Kajian"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString(__props.kajian.lokasi || "-"), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Penanggung Jawab"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString(__props.kajian.penanggung_jawab || "-"), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Koordinator"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString(__props.kajian.koordinator || "-"), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Mitra Kerja"),
                          createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1 block" }, toDisplayString(__props.kajian.mitra || "-"), 1)
                        ])
                      ]),
                      Array.isArray(__props.kajian.tim) && __props.kajian.tim.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2"
                      }, [
                        createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Tim Pelaksana"),
                        createVNode("div", { class: "flex flex-wrap gap-2" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.kajian.tim, (member, idx) => {
                            return openBlock(), createBlock("span", {
                              key: idx,
                              class: "text-xs font-medium px-3 py-1 rounded-full border",
                              style: { "background-color": "var(--color-paper-2)", "color": "var(--color-ink)", "border-color": "var(--color-rule)" }
                            }, toDisplayString(formatMember(member)), 1);
                          }), 128))
                        ])
                      ])) : createCommentVNode("", true),
                      __props.kajian.ringkasan ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "space-y-2 pt-4 border-t border-gray-100 dark:border-gray-700"
                      }, [
                        createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Ringkasan Eksekutif (Abstrak)"),
                        createVNode("p", { class: "text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-light whitespace-pre-line" }, toDisplayString(__props.kajian.ringkasan), 1)
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100 dark:border-gray-700" }, [
                        __props.kajian.tujuan ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "space-y-1"
                        }, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Tujuan Kajian"),
                          createVNode("p", { class: "text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line" }, toDisplayString(__props.kajian.tujuan), 1)
                        ])) : createCommentVNode("", true),
                        __props.kajian.latar_belakang ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "space-y-1"
                        }, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Latar Belakang Singkat"),
                          createVNode("p", { class: "text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line" }, toDisplayString(__props.kajian.latar_belakang), 1)
                        ])) : createCommentVNode("", true),
                        __props.kajian.metodologi ? (openBlock(), createBlock("div", {
                          key: 2,
                          class: "space-y-1 md:col-span-2"
                        }, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Metodologi Kajian"),
                          createVNode("p", { class: "text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line" }, toDisplayString(__props.kajian.metodologi), 1)
                        ])) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "grid grid-cols-1 gap-6 pt-4 border-t border-gray-100 dark:border-gray-700" }, [
                        __props.kajian.temuan ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "space-y-1"
                        }, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Hasil Utama / Temuan"),
                          createVNode("p", { class: "text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line" }, toDisplayString(__props.kajian.temuan), 1)
                        ])) : createCommentVNode("", true),
                        __props.kajian.rekomendasi ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "space-y-1"
                        }, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Rekomendasi Kebijakan"),
                          createVNode("p", { class: "text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line" }, toDisplayString(__props.kajian.rekomendasi), 1)
                        ])) : createCommentVNode("", true),
                        __props.kajian.implikasi ? (openBlock(), createBlock("div", {
                          key: 2,
                          class: "space-y-1"
                        }, [
                          createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Implikasi terhadap Pembangunan Daerah"),
                          createVNode("p", { class: "text-xs text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line" }, toDisplayString(__props.kajian.implikasi), 1)
                        ])) : createCommentVNode("", true)
                      ]),
                      __props.kajian.keywords && __props.kajian.keywords.length > 0 ? (openBlock(), createBlock("div", {
                        key: 2,
                        class: "pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2"
                      }, [
                        createVNode("span", { class: "text-[10px] text-gray-400 font-bold uppercase tracking-wider block" }, "Kata Kunci"),
                        createVNode("div", { class: "flex flex-wrap gap-2" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.kajian.keywords, (kw) => {
                            return openBlock(), createBlock("span", {
                              key: kw.id,
                              class: "text-xs bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium px-3 py-1 rounded-sm border border-gray-100 dark:border-gray-600"
                            }, toDisplayString(kw.nama), 1);
                          }), 128))
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-[11px] text-gray-500" }, [
                        createVNode("div", null, [
                          createVNode("span", { class: "block text-[10px] uppercase tracking-wider text-gray-400 font-bold" }, "Tanggal Upload"),
                          createVNode("span", { class: "font-medium text-gray-700 dark:text-gray-300" }, toDisplayString(formatDate(__props.kajian.created_at)), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "block text-[10px] uppercase tracking-wider text-gray-400 font-bold" }, "Admin Pengunggah"),
                          createVNode("span", { class: "font-medium text-gray-700 dark:text-gray-300" }, toDisplayString(((_j = __props.kajian.creator) == null ? void 0 : _j.name) || "-"), 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "block text-[10px] uppercase tracking-wider text-gray-400 font-bold" }, "Dilihat"),
                          createVNode("span", { class: "font-medium text-gray-700 dark:text-gray-300" }, toDisplayString(__props.kajian.view_count || 0) + " kali", 1)
                        ]),
                        createVNode("div", null, [
                          createVNode("span", { class: "block text-[10px] uppercase tracking-wider text-gray-400 font-bold" }, "Diunduh"),
                          createVNode("span", { class: "font-medium text-gray-700 dark:text-gray-300" }, toDisplayString(__props.kajian.download_count || 0) + " kali", 1)
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-4" }, [
                      createVNode("div", { class: "flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3" }, [
                        createVNode("div", null, [
                          createVNode("h4", { class: "font-bold text-gray-800 dark:text-white text-sm" }, "Pelacak Tindak Lanjut Rekomendasi"),
                          createVNode("p", { class: "text-[11px] text-gray-500 mt-0.5" }, "Catat progres adopsi rekomendasi kajian dalam kebijakan daerah.")
                        ]),
                        createVNode("span", {
                          class: ["px-2.5 py-0.5 rounded-full text-[11px] font-bold border capitalize", {
                            "bg-emerald-50 text-emerald-700 border-emerald-200": unref(followUpForm).tindak_lanjut_status === "diadopsi",
                            "bg-amber-50 text-amber-700 border-amber-200": unref(followUpForm).tindak_lanjut_status === "proses",
                            "bg-gray-50 text-gray-600 border-gray-200": unref(followUpForm).tindak_lanjut_status === "belum"
                          }]
                        }, toDisplayString(unref(followUpForm).tindak_lanjut_status === "diadopsi" ? "Diadopsi" : unref(followUpForm).tindak_lanjut_status === "proses" ? "Dalam Proses" : "Belum Ditindaklanjuti"), 3)
                      ]),
                      createVNode("form", {
                        onSubmit: withModifiers(saveFollowUp, ["prevent"]),
                        class: "space-y-3"
                      }, [
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1.5" }, "Status Tindak Lanjut"),
                          createVNode("div", { class: "flex flex-wrap gap-2" }, [
                            (openBlock(), createBlock(Fragment, null, renderList([
                              { val: "belum", label: "Belum" },
                              { val: "proses", label: "Dalam Proses" },
                              { val: "diadopsi", label: "Diadopsi Kebijakan" }
                            ], (opt) => {
                              return createVNode("button", {
                                type: "button",
                                key: opt.val,
                                onClick: ($event) => unref(followUpForm).tindak_lanjut_status = opt.val,
                                class: ["px-3 py-1.5 rounded-sm text-xs font-semibold border transition-colors", unref(followUpForm).tindak_lanjut_status === opt.val ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700"]
                              }, toDisplayString(opt.label), 11, ["onClick"]);
                            }), 64))
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1.5" }, "Catatan / Bukti Tindak Lanjut"),
                          withDirectives(createVNode("textarea", {
                            "onUpdate:modelValue": ($event) => unref(followUpForm).tindak_lanjut_catatan = $event,
                            rows: "3",
                            placeholder: "Contoh: Sudah masuk rencana aksi RPJMD atau Perwali Nomor...",
                            class: "w-full text-xs rounded-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(followUpForm).tindak_lanjut_catatan]
                          ])
                        ]),
                        createVNode("div", { class: "flex justify-end" }, [
                          createVNode("button", {
                            type: "submit",
                            disabled: unref(followUpForm).processing,
                            class: "px-4 py-2 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 text-white text-xs font-bold rounded-sm transition-colors"
                          }, toDisplayString(unref(followUpForm).processing ? "Menyimpan..." : "Simpan Tindak Lanjut"), 9, ["disabled"])
                        ])
                      ], 32)
                    ]),
                    createVNode("div", { class: "bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-5" }, [
                      createVNode("div", { class: "flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3" }, [
                        createVNode("div", null, [
                          createVNode("h4", { class: "font-bold text-gray-800 dark:text-white text-sm" }, "Galeri Dokumentasi Kegiatan"),
                          createVNode("p", { class: "text-[11px] text-gray-500 mt-0.5" }, "Unggah foto FGD, survei lapangan, atau ekspose hasil kajian (maks. 5 MB/foto).")
                        ]),
                        createVNode("span", { class: "text-[11px] font-semibold text-gray-500" }, toDisplayString((__props.kajian.galleries || []).length) + " Foto", 1)
                      ]),
                      createVNode("form", {
                        onSubmit: withModifiers(uploadGallery, ["prevent"]),
                        class: "grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-gray-50 dark:bg-gray-900/40 p-4 rounded-md border border-gray-100 dark:border-gray-700"
                      }, [
                        createVNode("div", { class: "md:col-span-5" }, [
                          createVNode("label", { class: "block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1" }, "Pilih Foto (JPG/PNG/WEBP)"),
                          createVNode("input", {
                            ref_key: "galleryInputRef",
                            ref: galleryInputRef,
                            type: "file",
                            accept: "image/jpeg,image/png,image/jpg,image/webp",
                            onChange: onGalleryFileChange,
                            class: "w-full text-xs text-gray-600 dark:text-gray-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:text-xs file:font-semibold file:bg-gray-900 file:text-white hover:file:bg-gray-800"
                          }, null, 544)
                        ]),
                        createVNode("div", { class: "md:col-span-5" }, [
                          createVNode("label", { class: "block text-[11px] font-semibold text-gray-600 dark:text-gray-300 mb-1" }, "Keterangan Foto"),
                          withDirectives(createVNode("input", {
                            type: "text",
                            "onUpdate:modelValue": ($event) => unref(galleryForm).caption = $event,
                            placeholder: "Contoh: FGD bersama OPD terkait",
                            class: "w-full text-xs rounded-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(galleryForm).caption]
                          ])
                        ]),
                        createVNode("div", { class: "md:col-span-2" }, [
                          createVNode("button", {
                            type: "submit",
                            disabled: unref(galleryForm).processing,
                            class: "w-full px-3 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-sm transition-colors inline-flex items-center justify-center gap-1"
                          }, [
                            createVNode(_component_Icon, {
                              icon: "solar:upload-minimalistic-bold",
                              class: "w-4 h-4"
                            }),
                            createTextVNode(" Unggah ")
                          ], 8, ["disabled"])
                        ])
                      ], 32),
                      !__props.kajian.galleries || __props.kajian.galleries.length === 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-center py-8 text-xs text-gray-400"
                      }, " Belum ada foto dokumentasi kegiatan yang diunggah. ")) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "grid grid-cols-2 sm:grid-cols-3 gap-4"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.kajian.galleries, (item) => {
                          return openBlock(), createBlock("div", {
                            key: item.id,
                            class: "group border border-gray-100 dark:border-gray-700 rounded-md overflow-hidden bg-white dark:bg-gray-900"
                          }, [
                            createVNode("div", {
                              class: "aspect-[4/3] bg-gray-100 dark:bg-gray-800 relative overflow-hidden cursor-pointer",
                              onClick: ($event) => previewImage.value = item
                            }, [
                              createVNode("img", {
                                src: getGalleryUrl(item),
                                alt: item.caption || "Dokumentasi",
                                class: "w-full h-full object-cover"
                              }, null, 8, ["src", "alt"]),
                              createVNode("button", {
                                type: "button",
                                onClick: withModifiers(($event) => deleteGalleryItem(item), ["stop"]),
                                class: "absolute top-2 right-2 p-1.5 bg-white/90 hover:bg-red-600 text-red-600 hover:text-white rounded-sm shadow-sm transition-colors opacity-0 group-hover:opacity-100",
                                title: "Hapus Foto"
                              }, [
                                createVNode(_component_Icon, {
                                  icon: "solar:trash-bin-trash-bold",
                                  class: "w-3.5 h-3.5"
                                })
                              ], 8, ["onClick"])
                            ], 8, ["onClick"]),
                            createVNode("div", { class: "p-2.5" }, [
                              createVNode("p", { class: "text-[11px] text-gray-600 dark:text-gray-300 line-clamp-2" }, toDisplayString(item.caption || "Dokumentasi kegiatan"), 1)
                            ])
                          ]);
                        }), 128))
                      ]))
                    ])
                  ]),
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("div", { class: "bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                      createVNode("h4", { class: "font-bold text-gray-800 dark:text-white text-sm border-b border-gray-50 dark:border-gray-700 pb-3" }, "Cover & Lampiran Berkas"),
                      !hasAnyFiles.value ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-center py-8"
                      }, [
                        createVNode("div", { class: "w-16 h-16 mx-auto mb-3 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:folder-open-bold-duotone",
                            class: "w-8 h-8 text-gray-400 dark:text-gray-500"
                          })
                        ]),
                        createVNode("p", { class: "text-xs font-semibold text-gray-400" }, "Belum ada berkas"),
                        createVNode("p", { class: "text-[10px] text-gray-300 dark:text-gray-600 mt-1" }, "Dokumen cover, laporan, ringkasan eksekutif, dan presentasi belum tersedia.")
                      ])) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                        createVNode("div", { class: "aspect-[4/3] bg-gray-100 dark:bg-gray-900 rounded-card overflow-hidden border border-gray-200 dark:border-gray-700 relative flex items-center justify-center" }, [
                          fileCover.value ? (openBlock(), createBlock("img", {
                            key: 0,
                            src: getFileUrl(fileCover.value),
                            alt: "Cover",
                            class: "w-full h-full object-cover"
                          }, null, 8, ["src"])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "text-center p-6 text-gray-300"
                          }, [
                            createVNode(_component_Icon, {
                              icon: "solar:gallery-bold",
                              class: "w-12 h-12 mx-auto mb-2"
                            }),
                            createVNode("span", { class: "text-xs" }, "Tidak ada cover")
                          ]))
                        ]),
                        createVNode("div", { class: "space-y-3" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList([
                            { file: filePdf.value, label: "Laporan Lengkap", icon: "solar:file-text-bold", box: "bg-red-50 text-red-500", extra: " • PDF" },
                            { file: fileRingkasanEksekutif.value, label: "Ringkasan Eksekutif", icon: "solar:document-text-bold", box: "bg-emerald-50 text-emerald-500", extra: "" },
                            { file: filePresentasi.value, label: "Bahan Presentasi / Slide", icon: "solar:play-bold", box: "bg-amber-50 text-amber-500", extra: "" }
                          ].filter((e) => e.file), (entry) => {
                            return openBlock(), createBlock("div", {
                              key: entry.file.id,
                              class: "p-3 border border-gray-100 dark:border-gray-700 rounded-sm space-y-2"
                            }, [
                              createVNode("a", {
                                href: getFileUrl(entry.file),
                                target: "_blank",
                                class: "w-full flex items-center gap-3 hover:opacity-80 transition-opacity"
                              }, [
                                createVNode("div", {
                                  class: ["p-2 rounded-sm shrink-0", entry.box]
                                }, [
                                  createVNode(_component_Icon, {
                                    icon: entry.icon,
                                    class: "w-5 h-5"
                                  }, null, 8, ["icon"])
                                ], 2),
                                createVNode("div", { class: "min-w-0 flex-1" }, [
                                  createVNode("span", { class: "block text-xs font-bold text-gray-800 dark:text-gray-200 truncate" }, toDisplayString(entry.label), 1),
                                  createVNode("span", { class: "text-[10px] text-gray-400 block mt-0.5" }, toDisplayString(formatSize(entry.file.file_size)) + toDisplayString(entry.extra), 1)
                                ]),
                                createVNode(_component_Icon, {
                                  icon: "solar:download-bold",
                                  class: "w-4 h-4 text-gray-400"
                                })
                              ], 8, ["href"]),
                              createVNode("div", { class: "flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700" }, [
                                createVNode("span", {
                                  class: ["text-[10px] font-bold inline-flex items-center gap-1", entry.file.is_public === false ? "text-amber-700 dark:text-amber-400" : "text-emerald-700 dark:text-emerald-400"]
                                }, [
                                  createVNode(_component_Icon, {
                                    icon: entry.file.is_public === false ? "solar:lock-bold" : "solar:globus-bold",
                                    class: "w-3.5 h-3.5"
                                  }, null, 8, ["icon"]),
                                  createTextVNode(" " + toDisplayString(entry.file.is_public === false ? "Terbatas (Wajib Login)" : "Publik (Terbuka)"), 1)
                                ], 2),
                                createVNode("button", {
                                  type: "button",
                                  onClick: ($event) => toggleVisibility(entry.file),
                                  class: "text-[10px] font-semibold px-2 py-1 rounded-sm border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                }, " Ubah ke " + toDisplayString(entry.file.is_public === false ? "Publik" : "Terbatas"), 9, ["onClick"])
                              ])
                            ]);
                          }), 128)),
                          !filePdf.value && !fileRingkasanEksekutif.value && !filePresentasi.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "flex items-center gap-2.5 p-3 rounded-lg bg-gray-50 dark:bg-gray-900"
                          }, [
                            createVNode(_component_Icon, {
                              icon: "solar:info-circle-bold",
                              class: "w-4 h-4 shrink-0 text-gray-400"
                            }),
                            createVNode("span", { class: "text-[11px] text-gray-400" }, "Laporan, ringkasan eksekutif, dan presentasi belum tersedia.")
                          ])) : createCommentVNode("", true)
                        ])
                      ], 64))
                    ]),
                    createVNode("div", { class: "bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                      createVNode("h4", { class: "font-bold text-gray-800 dark:text-white text-sm border-b border-gray-50 dark:border-gray-700 pb-3 flex items-center justify-between" }, [
                        createVNode("span", null, "Riwayat Versi"),
                        createVNode("span", { class: "bg-paper-2 text-blue-600 dark:bg-blue-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full" }, "v" + toDisplayString(__props.kajian.version), 1)
                      ]),
                      createVNode("div", { class: "space-y-4 max-h-[300px] overflow-y-auto" }, [
                        !__props.kajian.versions || __props.kajian.versions.length === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-center text-xs text-gray-400 py-6"
                        }, " Belum ada riwayat perubahan terekam. ")) : createCommentVNode("", true),
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.kajian.versions, (ver) => {
                          var _a2;
                          return openBlock(), createBlock("div", {
                            key: ver.id,
                            class: "relative pl-5 border-l-2 border-gray-100 dark:border-gray-700 pb-4 last:pb-0"
                          }, [
                            createVNode("div", { class: "absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-paper-20" }),
                            createVNode("div", { class: "flex items-center justify-between" }, [
                              createVNode("span", { class: "text-[10px] font-bold text-blue-600 bg-paper-2 dark:bg-blue-900/30 px-2 py-0.5 rounded" }, " Versi " + toDisplayString(ver.version_number), 1),
                              createVNode("span", { class: "text-[9px] text-gray-400" }, toDisplayString(new Date(ver.created_at).toLocaleDateString("id-ID")), 1)
                            ]),
                            createVNode("p", { class: "text-xs text-gray-600 dark:text-gray-300 mt-2 font-medium leading-relaxed" }, toDisplayString(getVersionDescription(ver)), 1),
                            createVNode("span", { class: "text-[9px] text-gray-400 mt-1 block" }, "Oleh: " + toDisplayString(((_a2 = ver.creator) == null ? void 0 : _a2.name) || "Sistem"), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ])
                ]),
                showRevisionModal.value ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
                  onClick: withModifiers(($event) => showRevisionModal.value = false, ["self"])
                }, [
                  createVNode("div", { class: "bg-white dark:bg-gray-800 rounded-card border border-gray-200 dark:border-gray-700 max-w-md w-full p-6 space-y-4" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("h4", { class: "font-bold text-gray-900 dark:text-white text-sm" }, "Minta Revisi Kajian"),
                      createVNode("button", {
                        type: "button",
                        onClick: ($event) => showRevisionModal.value = false,
                        class: "text-gray-400 hover:text-gray-600"
                      }, [
                        createVNode(_component_Icon, {
                          icon: "solar:close-circle-bold",
                          class: "w-5 h-5"
                        })
                      ], 8, ["onClick"])
                    ]),
                    createVNode("p", { class: "text-xs text-gray-500" }, " Kajian akan dikembalikan ke status draft dan pengunggah akan menerima notifikasi berisi catatan Anda. "),
                    createVNode("form", {
                      onSubmit: withModifiers(sendRevision, ["prevent"]),
                      class: "space-y-3"
                    }, [
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1" }, "Catatan Revisi"),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(revisionForm).review_note = $event,
                          rows: "4",
                          required: "",
                          placeholder: "Jelaskan bagian mana yang perlu diperbaiki...",
                          class: "w-full text-xs rounded-sm border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-3 py-2"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(revisionForm).review_note]
                        ]),
                        unref(revisionForm).errors.review_note ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: "text-[11px] text-red-600 mt-1"
                        }, toDisplayString(unref(revisionForm).errors.review_note), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "flex justify-end gap-2 pt-2" }, [
                        createVNode("button", {
                          type: "button",
                          onClick: ($event) => showRevisionModal.value = false,
                          class: "px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-sm"
                        }, " Batal ", 8, ["onClick"]),
                        createVNode("button", {
                          type: "submit",
                          disabled: unref(revisionForm).processing,
                          class: "px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold rounded-sm"
                        }, toDisplayString(unref(revisionForm).processing ? "Mengirim..." : "Kirim Catatan Revisi"), 9, ["disabled"])
                      ])
                    ], 32)
                  ])
                ], 8, ["onClick"])) : createCommentVNode("", true),
                previewImage.value ? (openBlock(), createBlock("div", {
                  key: 3,
                  class: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4",
                  onClick: withModifiers(($event) => previewImage.value = null, ["self"])
                }, [
                  createVNode("div", { class: "max-w-3xl w-full bg-white dark:bg-gray-900 rounded-md overflow-hidden" }, [
                    createVNode("img", {
                      src: getGalleryUrl(previewImage.value),
                      alt: previewImage.value.caption || "Dokumentasi",
                      class: "w-full max-h-[75vh] object-contain bg-black"
                    }, null, 8, ["src", "alt"]),
                    createVNode("div", { class: "p-4 flex items-center justify-between gap-4" }, [
                      createVNode("p", { class: "text-xs text-gray-700 dark:text-gray-200" }, toDisplayString(previewImage.value.caption || "Dokumentasi kegiatan"), 1),
                      createVNode("button", {
                        type: "button",
                        onClick: ($event) => previewImage.value = null,
                        class: "px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold rounded-sm"
                      }, " Tutup ", 8, ["onClick"])
                    ])
                  ])
                ], 8, ["onClick"])) : createCommentVNode("", true),
                createVNode(_sfc_main$2, {
                  show: showConfirmModal.value,
                  title: confirmModalConfig.value.title,
                  message: confirmModalConfig.value.message,
                  "confirm-text": confirmModalConfig.value.confirmText,
                  type: confirmModalConfig.value.type,
                  onConfirm: confirmModalConfig.value.onConfirm,
                  onCancel: ($event) => showConfirmModal.value = false
                }, null, 8, ["show", "title", "message", "confirm-text", "type", "onConfirm", "onCancel"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Backend/Kajian/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
