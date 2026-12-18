import { computed, ref, resolveComponent, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, withModifiers, withDirectives, vModelText, vShow, withKeys, vModelCheckbox, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderStyle, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain } from "vue/server-renderer";
import { useForm, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-zSzCl-fx.js";
import { useToast } from "vue-toastification";
import "flowbite-vue";
import "./ApplicationLogo-DgMNk0rL.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@iconify/vue";
import "mitt";
const totalSteps = 6;
const _sfc_main = {
  __name: "Create",
  __ssrInlineRender: true,
  props: {
    bidangs: Array,
    jenisKajians: Array,
    tahuns: Array,
    keywords: Array
  },
  setup(__props) {
    const toast = useToast();
    const props = __props;
    const tahunOptions = computed(() => props.tahuns.map((t) => ({ label: t.tahun, value: t.id })));
    const bidangOptions = computed(() => props.bidangs.map((b) => ({ label: b.nama, value: b.id })));
    const jenisOptions = computed(() => props.jenisKajians.map((j) => ({ label: j.nama, value: j.id })));
    const form = useForm({
      judul: "",
      tahun_id: "",
      bidang_id: "",
      jenis_id: "",
      ringkasan: "",
      tujuan: "",
      latar_belakang: "",
      metodologi: "",
      lokasi: "",
      tanggal_mulai: "",
      tanggal_selesai: "",
      penanggung_jawab: "",
      koordinator: "",
      tim: [],
      mitra: "",
      temuan: "",
      rekomendasi: "",
      implikasi: "",
      status: "draft",
      keywords: [],
      file_pdf: null,
      file_ringkasan_eksekutif: null,
      file_presentasi: null,
      file_cover: null
    });
    const newTimMember = ref("");
    const addTimMember = () => {
      const nama = newTimMember.value.trim();
      if (!nama) return;
      if (!form.tim.includes(nama)) {
        form.tim.push(nama);
      }
      newTimMember.value = "";
    };
    const removeTimMember = (idx) => {
      form.tim.splice(idx, 1);
    };
    const currentStep = ref(1);
    const steps = [
      { label: "Informasi Dasar", icon: "solar:info-square-bold" },
      { label: "Deskripsi", icon: "solar:document-text-bold" },
      { label: "Pelaksanaan", icon: "solar:users-group-two-rounded-bold" },
      { label: "Hasil & Rekomendasi", icon: "solar:diploma-verified-bold" },
      { label: "Kata Kunci", icon: "solar:tag-bold" },
      { label: "Upload Berkas", icon: "solar:upload-bold" }
    ];
    const stepErrors = ref({});
    const validateStep = (step) => {
      var _a, _b, _c, _d, _e, _f, _g;
      stepErrors.value = {};
      if (step === 1) {
        if (!((_a = form.judul) == null ? void 0 : _a.trim())) stepErrors.value.judul = "Judul wajib diisi.";
        if (!form.tahun_id) stepErrors.value.tahun_id = "Tahun wajib dipilih.";
        if (!form.bidang_id) stepErrors.value.bidang_id = "Bidang wajib dipilih.";
        if (!form.jenis_id) stepErrors.value.jenis_id = "Jenis kajian wajib dipilih.";
      }
      if (step === 2) {
        if (!((_b = form.ringkasan) == null ? void 0 : _b.trim())) stepErrors.value.ringkasan = "Ringkasan eksekutif wajib diisi.";
        if (!((_c = form.tujuan) == null ? void 0 : _c.trim())) stepErrors.value.tujuan = "Tujuan kajian wajib diisi.";
      }
      if (step === 3) {
        if (!((_d = form.lokasi) == null ? void 0 : _d.trim())) stepErrors.value.lokasi = "Lokasi kajian wajib diisi.";
        if (!form.tanggal_mulai) stepErrors.value.tanggal_mulai = "Tanggal mulai wajib diisi.";
        if (!form.tanggal_selesai) stepErrors.value.tanggal_selesai = "Tanggal selesai wajib diisi.";
        if (form.tanggal_mulai && form.tanggal_selesai && form.tanggal_selesai < form.tanggal_mulai) {
          stepErrors.value.tanggal_selesai = "Tanggal selesai tidak boleh lebih awal dari tanggal mulai.";
        }
        if (!((_e = form.penanggung_jawab) == null ? void 0 : _e.trim())) stepErrors.value.penanggung_jawab = "Penanggung jawab (PJ) wajib diisi.";
      }
      if (step === 4) {
        if (!((_f = form.temuan) == null ? void 0 : _f.trim())) stepErrors.value.temuan = "Hasil utama / temuan wajib diisi.";
        if (!((_g = form.rekomendasi) == null ? void 0 : _g.trim())) stepErrors.value.rekomendasi = "Rekomendasi kebijakan wajib diisi.";
      }
      if (step === 5) {
        if (!form.keywords || form.keywords.length === 0) stepErrors.value.keywords = "Pilih minimal 1 kata kunci relevan.";
      }
      return Object.keys(stepErrors.value).length === 0;
    };
    const nextStep = () => {
      if (!validateStep(currentStep.value)) {
        toast.warning("Harap periksa field yang wajib diisi.");
        return;
      }
      if (currentStep.value < totalSteps) currentStep.value++;
    };
    const prevStep = () => {
      if (currentStep.value > 1) currentStep.value--;
    };
    const goToStep = (step) => {
      if (step < currentStep.value) {
        currentStep.value = step;
      }
    };
    const handleFileChange = (e, field) => {
      form[field] = e.target.files[0] || null;
    };
    const submit = () => {
      if (!validateStep(1) || !validateStep(3)) {
        toast.warning("Harap periksa kembali data yang wajib diisi.");
        return;
      }
      if (newTimMember.value.trim()) {
        addTimMember();
      }
      form.post(route("kajian.store"), {
        onError: (errors) => {
          Object.values(errors).forEach((err) => toast.error(err));
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = resolveComponent("Icon");
      const _component_SearchSelect = resolveComponent("SearchSelect");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Tambah Kajian Baru" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-6"${_scopeId}><div class="flex items-center justify-between bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700"${_scopeId}><div class="flex items-center gap-3"${_scopeId}>`);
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
            _push2(`<div${_scopeId}><h3 class="text-xl font-bold text-gray-900 dark:text-white"${_scopeId}>Tambah Dokumen Kajian Baru</h3><p class="text-xs text-gray-500 mt-1"${_scopeId}>Langkah ${ssrInterpolate(currentStep.value)} dari ${ssrInterpolate(totalSteps)}: ${ssrInterpolate(steps[currentStep.value - 1].label)}</p></div></div></div><div class="bg-paper dark:bg-gray-800 p-4 rounded-card border border-gray-100 dark:border-gray-700"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><!--[-->`);
            ssrRenderList(steps, (step, index) => {
              _push2(`<!--[--><button type="button" class="${ssrRenderClass([[
                currentStep.value === index + 1 ? "bg-accent/10 text-[var(--color-accent)] border border-accent/20" : currentStep.value > index + 1 ? "text-emerald-600 dark:text-emerald-400" : "text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700"
              ], "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-150 text-xs font-semibold"])}"${_scopeId}><span class="${ssrRenderClass([[
                currentStep.value === index + 1 ? "bg-accent text-accent-ink" : currentStep.value > index + 1 ? "bg-emerald-500 text-white" : "bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
              ], "w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"])}"${_scopeId}>`);
              if (currentStep.value > index + 1) {
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "solar:check-read-bold",
                  class: "w-4 h-4"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<span${_scopeId}>${ssrInterpolate(index + 1)}</span>`);
              }
              _push2(`</span><span class="hidden lg:inline"${_scopeId}>${ssrInterpolate(step.label)}</span></button>`);
              if (index < steps.length - 1) {
                _push2(`<div class="${ssrRenderClass([currentStep.value > index + 1 ? "bg-green-400" : "bg-gray-200 dark:bg-gray-700", "flex-1 h-0.5 mx-2"])}"${_scopeId}></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<!--]-->`);
            });
            _push2(`<!--]--></div></div><form${_scopeId}><div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" style="${ssrRenderStyle(currentStep.value === 1 ? null : { display: "none" })}"${_scopeId}><h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:info-square-bold",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(` Informasi Dasar </h4><div class="grid grid-cols-1 md:grid-cols-3 gap-6"${_scopeId}><div class="md:col-span-3"${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Judul Kajian / Penelitian <span class="text-red-500"${_scopeId}>*</span></label><input type="text"${ssrRenderAttr("value", unref(form).judul)} required class="${ssrRenderClass([stepErrors.value.judul ? "border-red-400" : "", "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20"])}" placeholder="Masukkan Judul Kajian Secara Lengkap..."${_scopeId}>`);
            if (stepErrors.value.judul) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(stepErrors.value.judul)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Tahun Kajian <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_SearchSelect, {
              modelValue: unref(form).tahun_id,
              "onUpdate:modelValue": ($event) => unref(form).tahun_id = $event,
              options: tahunOptions.value,
              placeholder: "Pilih Tahun",
              required: true
            }, null, _parent2, _scopeId));
            if (stepErrors.value.tahun_id) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(stepErrors.value.tahun_id)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Bidang <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_SearchSelect, {
              modelValue: unref(form).bidang_id,
              "onUpdate:modelValue": ($event) => unref(form).bidang_id = $event,
              options: bidangOptions.value,
              placeholder: "Pilih Bidang",
              required: true
            }, null, _parent2, _scopeId));
            if (stepErrors.value.bidang_id) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(stepErrors.value.bidang_id)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Jenis Kajian <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_SearchSelect, {
              modelValue: unref(form).jenis_id,
              "onUpdate:modelValue": ($event) => unref(form).jenis_id = $event,
              options: jenisOptions.value,
              placeholder: "Pilih Jenis",
              required: true
            }, null, _parent2, _scopeId));
            if (stepErrors.value.jenis_id) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(stepErrors.value.jenis_id)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div><div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" style="${ssrRenderStyle(currentStep.value === 2 ? null : { display: "none" })}"${_scopeId}><h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:document-text-bold",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(` Deskripsi &amp; Substansi Kajian </h4><div class="space-y-5"${_scopeId}><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Ringkasan Eksekutif (Abstrak)</label><textarea rows="4" class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20" placeholder="Tuliskan intisari atau abstrak ringkas..."${_scopeId}>${ssrInterpolate(unref(form).ringkasan)}</textarea></div><div class="grid grid-cols-1 md:grid-cols-2 gap-5"${_scopeId}><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Tujuan Kajian</label><textarea rows="3" class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Apa tujuan penelitian ini..."${_scopeId}>${ssrInterpolate(unref(form).tujuan)}</textarea></div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Latar Belakang Singkat</label><textarea rows="3" class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Masalah/dasar hukum/fenomena yang melatarbelakangi..."${_scopeId}>${ssrInterpolate(unref(form).latar_belakang)}</textarea></div></div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Metodologi Kajian</label><textarea rows="3" class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Metode pengumpulan data, analisis, rancangan riset..."${_scopeId}>${ssrInterpolate(unref(form).metodologi)}</textarea></div></div></div><div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" style="${ssrRenderStyle(currentStep.value === 3 ? null : { display: "none" })}"${_scopeId}><h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:users-group-two-rounded-bold",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(` Pelaksanaan &amp; Tim Pelaksana </h4><div class="grid grid-cols-1 md:grid-cols-2 gap-5"${_scopeId}><div class="md:col-span-2"${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Lokasi Kajian</label><input type="text"${ssrRenderAttr("value", unref(form).lokasi)} class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Kelurahan, Kecamatan, Kota Samarinda..."${_scopeId}></div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Tanggal Mulai</label><input type="date"${ssrRenderAttr("value", unref(form).tanggal_mulai)} class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5"${_scopeId}></div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Tanggal Selesai</label><input type="date"${ssrRenderAttr("value", unref(form).tanggal_selesai)} class="${ssrRenderClass([stepErrors.value.tanggal_selesai ? "border-red-400" : "", "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5"])}"${_scopeId}>`);
            if (stepErrors.value.tanggal_selesai) {
              _push2(`<span class="text-[11px] text-red-500 mt-1 block"${_scopeId}>${ssrInterpolate(stepErrors.value.tanggal_selesai)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Penanggung Jawab (PJ)</label><input type="text"${ssrRenderAttr("value", unref(form).penanggung_jawab)} class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Kepala Bidang / PPTK..."${_scopeId}></div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Koordinator</label><input type="text"${ssrRenderAttr("value", unref(form).koordinator)} class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Nama koordinator pelaksanaan..."${_scopeId}></div><div class="md:col-span-2"${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Anggota Tim Pelaksana</label><div class="flex gap-2"${_scopeId}><input type="text"${ssrRenderAttr("value", newTimMember.value)} class="flex-1 text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Ketik nama anggota lalu tekan Enter atau klik Tambah..."${_scopeId}><button type="button" class="px-4 py-2.5 bg-blue-600 text-white rounded-sm text-xs font-bold hover:bg-blue-700 transition-colors"${_scopeId}> Tambah </button></div>`);
            if (unref(form).tim.length > 0) {
              _push2(`<div class="flex flex-wrap gap-2 mt-3"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).tim, (member, idx) => {
                _push2(`<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium border border-blue-200 dark:border-blue-800"${_scopeId}>${ssrInterpolate(member)} <button type="button" class="text-blue-500 hover:text-red-500" title="Hapus anggota"${_scopeId}>×</button></span>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="md:col-span-2"${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Mitra Kerja (jika ada)</label><input type="text"${ssrRenderAttr("value", unref(form).mitra)} class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Universitas Mulawarman, Konsultan, Lembaga..."${_scopeId}></div></div></div><div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" style="${ssrRenderStyle(currentStep.value === 4 ? null : { display: "none" })}"${_scopeId}><h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:diploma-verified-bold",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(` Hasil, Rekomendasi &amp; Implikasi </h4><div class="space-y-5"${_scopeId}><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Hasil Utama / Temuan</label><textarea rows="4" class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Fakta-fakta penting yang ditemukan selama riset..."${_scopeId}>${ssrInterpolate(unref(form).temuan)}</textarea></div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Rekomendasi Kebijakan</label><textarea rows="4" class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Saran kebijakan bagi Pemerintah Kota..."${_scopeId}>${ssrInterpolate(unref(form).rekomendasi)}</textarea></div><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"${_scopeId}>Implikasi terhadap Pembangunan Daerah</label><textarea rows="4" class="w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5" placeholder="Dampak dan implikasi hasil kajian terhadap perencanaan pembangunan Kota Samarinda..."${_scopeId}>${ssrInterpolate(unref(form).implikasi)}</textarea></div></div></div><div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" style="${ssrRenderStyle(currentStep.value === 5 ? null : { display: "none" })}"${_scopeId}><h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:tag-bold",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(` Tagging Kata Kunci </h4><div${_scopeId}><label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"${_scopeId}>Pilih Kata Kunci Relevan</label><div class="flex flex-wrap gap-3"${_scopeId}><!--[-->`);
            ssrRenderList(__props.keywords, (kw) => {
              _push2(`<label class="inline-flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 select-none text-xs"${_scopeId}><input type="checkbox"${ssrRenderAttr("value", kw.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).keywords) ? ssrLooseContain(unref(form).keywords, kw.id) : unref(form).keywords) ? " checked" : ""} class="rounded"${_scopeId}><span class="text-gray-700 dark:text-gray-300 font-medium"${_scopeId}>${ssrInterpolate(kw.nama)}</span></label>`);
            });
            _push2(`<!--]--></div></div></div><div class="bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" style="${ssrRenderStyle(currentStep.value === 6 ? null : { display: "none" })}"${_scopeId}><h4 class="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:upload-bold",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(` Upload Berkas Riset </h4><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"${_scopeId}><div class="p-6 border border-dashed border-gray-200 dark:border-gray-700 rounded-card flex flex-col items-center text-center hover:border-blue-400 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors"${_scopeId}><div class="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:gallery-bold",
              class: "w-7 h-7 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-sm font-semibold text-gray-700 dark:text-gray-300"${_scopeId}>Gambar Cover</span><span class="text-[11px] text-gray-400 mt-1"${_scopeId}>JPG, PNG (Maks 5MB)</span><label class="mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:upload-minimalistic-bold",
              class: "w-4 h-4 inline-block mr-1"
            }, null, _parent2, _scopeId));
            _push2(`Pilih Berkas <input type="file" class="hidden" accept="image/*"${_scopeId}></label>`);
            if (unref(form).file_cover) {
              _push2(`<span class="text-[10px] text-gray-400 mt-2 truncate max-w-full"${_scopeId}>${ssrInterpolate(unref(form).file_cover.name)}</span>`);
            } else {
              _push2(`<span class="text-[10px] text-gray-300 dark:text-gray-600 mt-2"${_scopeId}>Belum ada berkas</span>`);
            }
            _push2(`</div><div class="p-6 border-2 border-dashed border-red-200 dark:border-red-900/40 rounded-card flex flex-col items-center text-center hover:border-red-400 hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-colors"${_scopeId}><div class="w-14 h-14 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:file-text-bold",
              class: "w-7 h-7 text-red-500"
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-sm font-semibold text-gray-700 dark:text-gray-300"${_scopeId}>Laporan Lengkap</span><span class="text-[11px] text-gray-400 mt-1"${_scopeId}>PDF Only (Maks 20MB)</span><label class="mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:upload-minimalistic-bold",
              class: "w-4 h-4 inline-block mr-1"
            }, null, _parent2, _scopeId));
            _push2(`Pilih Berkas <input type="file" class="hidden" accept="application/pdf"${_scopeId}></label>`);
            if (unref(form).file_pdf) {
              _push2(`<span class="text-[10px] text-gray-400 mt-2 truncate max-w-full"${_scopeId}>${ssrInterpolate(unref(form).file_pdf.name)}</span>`);
            } else {
              _push2(`<span class="text-[10px] text-gray-300 dark:text-gray-600 mt-2"${_scopeId}>Belum ada berkas</span>`);
            }
            _push2(`</div><div class="p-6 border border-dashed border-emerald-200 dark:border-emerald-900/40 rounded-card flex flex-col items-center text-center hover:border-emerald-400 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-colors"${_scopeId}><div class="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:document-text-bold",
              class: "w-7 h-7 text-emerald-500"
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-sm font-semibold text-gray-700 dark:text-gray-300"${_scopeId}>Ringkasan Eksekutif</span><span class="text-[11px] text-gray-400 mt-1"${_scopeId}>PDF, DOC, DOCX (Maks 20MB)</span><label class="mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:upload-minimalistic-bold",
              class: "w-4 h-4 inline-block mr-1"
            }, null, _parent2, _scopeId));
            _push2(`Pilih Berkas <input type="file" class="hidden" accept=".doc,.docx,application/pdf"${_scopeId}></label>`);
            if (unref(form).file_ringkasan_eksekutif) {
              _push2(`<span class="text-[10px] text-gray-400 mt-2 truncate max-w-full"${_scopeId}>${ssrInterpolate(unref(form).file_ringkasan_eksekutif.name)}</span>`);
            } else {
              _push2(`<span class="text-[10px] text-gray-300 dark:text-gray-600 mt-2"${_scopeId}>Belum ada berkas</span>`);
            }
            _push2(`</div><div class="p-6 border border-dashed border-gray-200 dark:border-gray-700 rounded-card flex flex-col items-center text-center hover:border-amber-400 hover:bg-amber-50/30 dark:hover:bg-amber-900/10 transition-colors"${_scopeId}><div class="w-14 h-14 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center mb-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:play-bold",
              class: "w-7 h-7 text-amber-500"
            }, null, _parent2, _scopeId));
            _push2(`</div><span class="text-sm font-semibold text-gray-700 dark:text-gray-300"${_scopeId}>Presentasi / Slide</span><span class="text-[11px] text-gray-400 mt-1"${_scopeId}>PPT, PPTX, PDF (Maks 20MB)</span><label class="mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              icon: "solar:upload-minimalistic-bold",
              class: "w-4 h-4 inline-block mr-1"
            }, null, _parent2, _scopeId));
            _push2(`Pilih Berkas <input type="file" class="hidden" accept=".ppt,.pptx,application/pdf"${_scopeId}></label>`);
            if (unref(form).file_presentasi) {
              _push2(`<span class="text-[10px] text-gray-400 mt-2 truncate max-w-full"${_scopeId}>${ssrInterpolate(unref(form).file_presentasi.name)}</span>`);
            } else {
              _push2(`<span class="text-[10px] text-gray-300 dark:text-gray-600 mt-2"${_scopeId}>Belum ada berkas</span>`);
            }
            _push2(`</div></div><p class="text-[11px] text-gray-400"${_scopeId}>Catatan: Dokumentasi kegiatan (galeri foto) dapat ditambahkan setelah kajian tersimpan pada halaman detail kajian.</p></div><div class="flex items-center justify-between mt-6"${_scopeId}><div${_scopeId}>`);
            if (currentStep.value === 1) {
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("kajian.index"),
                class: "px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-card text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Batal `);
                  } else {
                    return [
                      createTextVNode(" Batal ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<button type="button" class="px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-card text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:arrow-left-outline",
                class: "w-4 h-4 inline-block mr-1"
              }, null, _parent2, _scopeId));
              _push2(`Sebelumnya </button>`);
            }
            _push2(`</div><div class="flex gap-3"${_scopeId}>`);
            if (currentStep.value < totalSteps) {
              _push2(`<button type="button" class="px-6 py-3 bg-accent text-accent-ink font-bold rounded-card text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-1"${_scopeId}> Selanjutnya`);
              _push2(ssrRenderComponent(_component_Icon, {
                icon: "solar:arrow-right-outline",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`</button>`);
            } else {
              _push2(`<button type="submit"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="px-6 py-3 bg-accent text-accent-ink font-bold rounded-card transition-colors text-sm disabled:opacity-50 inline-flex items-center gap-2"${_scopeId}>`);
              if (unref(form).processing) {
                _push2(ssrRenderComponent(_component_Icon, {
                  icon: "svg-spinners:ring-resize",
                  class: "w-5 h-5 animate-spin"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span${_scopeId}>Simpan Kajian</span></button>`);
            }
            _push2(`</div></div></form></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-6" }, [
                createVNode("div", { class: "flex items-center justify-between bg-paper dark:bg-gray-800 p-6 rounded-card border border-gray-100 dark:border-gray-700" }, [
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
                      createVNode("h3", { class: "text-xl font-bold text-gray-900 dark:text-white" }, "Tambah Dokumen Kajian Baru"),
                      createVNode("p", { class: "text-xs text-gray-500 mt-1" }, "Langkah " + toDisplayString(currentStep.value) + " dari " + toDisplayString(totalSteps) + ": " + toDisplayString(steps[currentStep.value - 1].label), 1)
                    ])
                  ])
                ]),
                createVNode("div", { class: "bg-paper dark:bg-gray-800 p-4 rounded-card border border-gray-100 dark:border-gray-700" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(steps, (step, index) => {
                      return openBlock(), createBlock(Fragment, { key: index }, [
                        createVNode("button", {
                          type: "button",
                          onClick: ($event) => goToStep(index + 1),
                          class: ["flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-150 text-xs font-semibold", [
                            currentStep.value === index + 1 ? "bg-accent/10 text-[var(--color-accent)] border border-accent/20" : currentStep.value > index + 1 ? "text-emerald-600 dark:text-emerald-400" : "text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700"
                          ]]
                        }, [
                          createVNode("span", {
                            class: ["w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0", [
                              currentStep.value === index + 1 ? "bg-accent text-accent-ink" : currentStep.value > index + 1 ? "bg-emerald-500 text-white" : "bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
                            ]]
                          }, [
                            currentStep.value > index + 1 ? (openBlock(), createBlock(_component_Icon, {
                              key: 0,
                              icon: "solar:check-read-bold",
                              class: "w-4 h-4"
                            })) : (openBlock(), createBlock("span", { key: 1 }, toDisplayString(index + 1), 1))
                          ], 2),
                          createVNode("span", { class: "hidden lg:inline" }, toDisplayString(step.label), 1)
                        ], 10, ["onClick"]),
                        index < steps.length - 1 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: ["flex-1 h-0.5 mx-2", currentStep.value > index + 1 ? "bg-green-400" : "bg-gray-200 dark:bg-gray-700"]
                        }, null, 2)) : createCommentVNode("", true)
                      ], 64);
                    }), 64))
                  ])
                ]),
                createVNode("form", {
                  onSubmit: withModifiers(submit, ["prevent"])
                }, [
                  withDirectives(createVNode("div", { class: "bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                    createVNode("h4", { class: "text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:info-square-bold",
                        class: "w-5 h-5 text-blue-500"
                      }),
                      createTextVNode(" Informasi Dasar ")
                    ]),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-6" }, [
                      createVNode("div", { class: "md:col-span-3" }, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, [
                          createTextVNode("Judul Kajian / Penelitian "),
                          createVNode("span", { class: "text-red-500" }, "*")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).judul = $event,
                          required: "",
                          class: ["w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20", stepErrors.value.judul ? "border-red-400" : ""],
                          placeholder: "Masukkan Judul Kajian Secara Lengkap..."
                        }, null, 10, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).judul]
                        ]),
                        stepErrors.value.judul ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[11px] text-red-500 mt-1 block"
                        }, toDisplayString(stepErrors.value.judul), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, [
                          createTextVNode("Tahun Kajian "),
                          createVNode("span", { class: "text-red-500" }, "*")
                        ]),
                        createVNode(_component_SearchSelect, {
                          modelValue: unref(form).tahun_id,
                          "onUpdate:modelValue": ($event) => unref(form).tahun_id = $event,
                          options: tahunOptions.value,
                          placeholder: "Pilih Tahun",
                          required: true
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                        stepErrors.value.tahun_id ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[11px] text-red-500 mt-1 block"
                        }, toDisplayString(stepErrors.value.tahun_id), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, [
                          createTextVNode("Bidang "),
                          createVNode("span", { class: "text-red-500" }, "*")
                        ]),
                        createVNode(_component_SearchSelect, {
                          modelValue: unref(form).bidang_id,
                          "onUpdate:modelValue": ($event) => unref(form).bidang_id = $event,
                          options: bidangOptions.value,
                          placeholder: "Pilih Bidang",
                          required: true
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                        stepErrors.value.bidang_id ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[11px] text-red-500 mt-1 block"
                        }, toDisplayString(stepErrors.value.bidang_id), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, [
                          createTextVNode("Jenis Kajian "),
                          createVNode("span", { class: "text-red-500" }, "*")
                        ]),
                        createVNode(_component_SearchSelect, {
                          modelValue: unref(form).jenis_id,
                          "onUpdate:modelValue": ($event) => unref(form).jenis_id = $event,
                          options: jenisOptions.value,
                          placeholder: "Pilih Jenis",
                          required: true
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                        stepErrors.value.jenis_id ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[11px] text-red-500 mt-1 block"
                        }, toDisplayString(stepErrors.value.jenis_id), 1)) : createCommentVNode("", true)
                      ])
                    ])
                  ], 512), [
                    [vShow, currentStep.value === 1]
                  ]),
                  withDirectives(createVNode("div", { class: "bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                    createVNode("h4", { class: "text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:document-text-bold",
                        class: "w-5 h-5 text-blue-500"
                      }),
                      createTextVNode(" Deskripsi & Substansi Kajian ")
                    ]),
                    createVNode("div", { class: "space-y-5" }, [
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Ringkasan Eksekutif (Abstrak)"),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(form).ringkasan = $event,
                          rows: "4",
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20",
                          placeholder: "Tuliskan intisari atau abstrak ringkas..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).ringkasan]
                        ])
                      ]),
                      createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-5" }, [
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Tujuan Kajian"),
                          withDirectives(createVNode("textarea", {
                            "onUpdate:modelValue": ($event) => unref(form).tujuan = $event,
                            rows: "3",
                            class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                            placeholder: "Apa tujuan penelitian ini..."
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).tujuan]
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Latar Belakang Singkat"),
                          withDirectives(createVNode("textarea", {
                            "onUpdate:modelValue": ($event) => unref(form).latar_belakang = $event,
                            rows: "3",
                            class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                            placeholder: "Masalah/dasar hukum/fenomena yang melatarbelakangi..."
                          }, null, 8, ["onUpdate:modelValue"]), [
                            [vModelText, unref(form).latar_belakang]
                          ])
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Metodologi Kajian"),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(form).metodologi = $event,
                          rows: "3",
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Metode pengumpulan data, analisis, rancangan riset..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).metodologi]
                        ])
                      ])
                    ])
                  ], 512), [
                    [vShow, currentStep.value === 2]
                  ]),
                  withDirectives(createVNode("div", { class: "bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                    createVNode("h4", { class: "text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:users-group-two-rounded-bold",
                        class: "w-5 h-5 text-blue-500"
                      }),
                      createTextVNode(" Pelaksanaan & Tim Pelaksana ")
                    ]),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-5" }, [
                      createVNode("div", { class: "md:col-span-2" }, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Lokasi Kajian"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).lokasi = $event,
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Kelurahan, Kecamatan, Kota Samarinda..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).lokasi]
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Tanggal Mulai"),
                        withDirectives(createVNode("input", {
                          type: "date",
                          "onUpdate:modelValue": ($event) => unref(form).tanggal_mulai = $event,
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).tanggal_mulai]
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Tanggal Selesai"),
                        withDirectives(createVNode("input", {
                          type: "date",
                          "onUpdate:modelValue": ($event) => unref(form).tanggal_selesai = $event,
                          class: ["w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5", stepErrors.value.tanggal_selesai ? "border-red-400" : ""]
                        }, null, 10, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).tanggal_selesai]
                        ]),
                        stepErrors.value.tanggal_selesai ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[11px] text-red-500 mt-1 block"
                        }, toDisplayString(stepErrors.value.tanggal_selesai), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Penanggung Jawab (PJ)"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).penanggung_jawab = $event,
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Kepala Bidang / PPTK..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).penanggung_jawab]
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Koordinator"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).koordinator = $event,
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Nama koordinator pelaksanaan..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).koordinator]
                        ])
                      ]),
                      createVNode("div", { class: "md:col-span-2" }, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Anggota Tim Pelaksana"),
                        createVNode("div", { class: "flex gap-2" }, [
                          withDirectives(createVNode("input", {
                            type: "text",
                            "onUpdate:modelValue": ($event) => newTimMember.value = $event,
                            onKeydown: withKeys(withModifiers(addTimMember, ["prevent"]), ["enter"]),
                            class: "flex-1 text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                            placeholder: "Ketik nama anggota lalu tekan Enter atau klik Tambah..."
                          }, null, 40, ["onUpdate:modelValue", "onKeydown"]), [
                            [vModelText, newTimMember.value]
                          ]),
                          createVNode("button", {
                            type: "button",
                            onClick: addTimMember,
                            class: "px-4 py-2.5 bg-blue-600 text-white rounded-sm text-xs font-bold hover:bg-blue-700 transition-colors"
                          }, " Tambah ")
                        ]),
                        unref(form).tim.length > 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "flex flex-wrap gap-2 mt-3"
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(form).tim, (member, idx) => {
                            return openBlock(), createBlock("span", {
                              key: idx,
                              class: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium border border-blue-200 dark:border-blue-800"
                            }, [
                              createTextVNode(toDisplayString(member) + " ", 1),
                              createVNode("button", {
                                type: "button",
                                onClick: ($event) => removeTimMember(idx),
                                class: "text-blue-500 hover:text-red-500",
                                title: "Hapus anggota"
                              }, "×", 8, ["onClick"])
                            ]);
                          }), 128))
                        ])) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "md:col-span-2" }, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Mitra Kerja (jika ada)"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).mitra = $event,
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Universitas Mulawarman, Konsultan, Lembaga..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).mitra]
                        ])
                      ])
                    ])
                  ], 512), [
                    [vShow, currentStep.value === 3]
                  ]),
                  withDirectives(createVNode("div", { class: "bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                    createVNode("h4", { class: "text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:diploma-verified-bold",
                        class: "w-5 h-5 text-blue-500"
                      }),
                      createTextVNode(" Hasil, Rekomendasi & Implikasi ")
                    ]),
                    createVNode("div", { class: "space-y-5" }, [
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Hasil Utama / Temuan"),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(form).temuan = $event,
                          rows: "4",
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Fakta-fakta penting yang ditemukan selama riset..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).temuan]
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Rekomendasi Kebijakan"),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(form).rekomendasi = $event,
                          rows: "4",
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Saran kebijakan bagi Pemerintah Kota..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).rekomendasi]
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2" }, "Implikasi terhadap Pembangunan Daerah"),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(form).implikasi = $event,
                          rows: "4",
                          class: "w-full text-sm rounded-sm border border-gray-200 dark:border-gray-700 bg-paper dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-2.5",
                          placeholder: "Dampak dan implikasi hasil kajian terhadap perencanaan pembangunan Kota Samarinda..."
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).implikasi]
                        ])
                      ])
                    ])
                  ], 512), [
                    [vShow, currentStep.value === 4]
                  ]),
                  withDirectives(createVNode("div", { class: "bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                    createVNode("h4", { class: "text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:tag-bold",
                        class: "w-5 h-5 text-blue-500"
                      }),
                      createTextVNode(" Tagging Kata Kunci ")
                    ]),
                    createVNode("div", null, [
                      createVNode("label", { class: "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3" }, "Pilih Kata Kunci Relevan"),
                      createVNode("div", { class: "flex flex-wrap gap-3" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.keywords, (kw) => {
                          return openBlock(), createBlock("label", {
                            key: kw.id,
                            class: "inline-flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 select-none text-xs"
                          }, [
                            withDirectives(createVNode("input", {
                              type: "checkbox",
                              value: kw.id,
                              "onUpdate:modelValue": ($event) => unref(form).keywords = $event,
                              class: "rounded"
                            }, null, 8, ["value", "onUpdate:modelValue"]), [
                              [vModelCheckbox, unref(form).keywords]
                            ]),
                            createVNode("span", { class: "text-gray-700 dark:text-gray-300 font-medium" }, toDisplayString(kw.nama), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ], 512), [
                    [vShow, currentStep.value === 5]
                  ]),
                  withDirectives(createVNode("div", { class: "bg-paper dark:bg-gray-800 p-8 rounded-card border border-gray-100 dark:border-gray-700 space-y-6" }, [
                    createVNode("h4", { class: "text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 pb-3 flex items-center gap-2" }, [
                      createVNode(_component_Icon, {
                        icon: "solar:upload-bold",
                        class: "w-5 h-5 text-blue-500"
                      }),
                      createTextVNode(" Upload Berkas Riset ")
                    ]),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" }, [
                      createVNode("div", { class: "p-6 border border-dashed border-gray-200 dark:border-gray-700 rounded-card flex flex-col items-center text-center hover:border-blue-400 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors" }, [
                        createVNode("div", { class: "w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-3" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:gallery-bold",
                            class: "w-7 h-7 text-blue-500"
                          })
                        ]),
                        createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-300" }, "Gambar Cover"),
                        createVNode("span", { class: "text-[11px] text-gray-400 mt-1" }, "JPG, PNG (Maks 5MB)"),
                        createVNode("label", { class: "mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:upload-minimalistic-bold",
                            class: "w-4 h-4 inline-block mr-1"
                          }),
                          createTextVNode("Pilih Berkas "),
                          createVNode("input", {
                            type: "file",
                            class: "hidden",
                            onChange: ($event) => handleFileChange($event, "file_cover"),
                            accept: "image/*"
                          }, null, 40, ["onChange"])
                        ]),
                        unref(form).file_cover ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[10px] text-gray-400 mt-2 truncate max-w-full"
                        }, toDisplayString(unref(form).file_cover.name), 1)) : (openBlock(), createBlock("span", {
                          key: 1,
                          class: "text-[10px] text-gray-300 dark:text-gray-600 mt-2"
                        }, "Belum ada berkas"))
                      ]),
                      createVNode("div", { class: "p-6 border-2 border-dashed border-red-200 dark:border-red-900/40 rounded-card flex flex-col items-center text-center hover:border-red-400 hover:bg-red-50/30 dark:hover:bg-red-900/10 transition-colors" }, [
                        createVNode("div", { class: "w-14 h-14 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-3" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:file-text-bold",
                            class: "w-7 h-7 text-red-500"
                          })
                        ]),
                        createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-300" }, "Laporan Lengkap"),
                        createVNode("span", { class: "text-[11px] text-gray-400 mt-1" }, "PDF Only (Maks 20MB)"),
                        createVNode("label", { class: "mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:upload-minimalistic-bold",
                            class: "w-4 h-4 inline-block mr-1"
                          }),
                          createTextVNode("Pilih Berkas "),
                          createVNode("input", {
                            type: "file",
                            class: "hidden",
                            onChange: ($event) => handleFileChange($event, "file_pdf"),
                            accept: "application/pdf"
                          }, null, 40, ["onChange"])
                        ]),
                        unref(form).file_pdf ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[10px] text-gray-400 mt-2 truncate max-w-full"
                        }, toDisplayString(unref(form).file_pdf.name), 1)) : (openBlock(), createBlock("span", {
                          key: 1,
                          class: "text-[10px] text-gray-300 dark:text-gray-600 mt-2"
                        }, "Belum ada berkas"))
                      ]),
                      createVNode("div", { class: "p-6 border border-dashed border-emerald-200 dark:border-emerald-900/40 rounded-card flex flex-col items-center text-center hover:border-emerald-400 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-colors" }, [
                        createVNode("div", { class: "w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-3" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:document-text-bold",
                            class: "w-7 h-7 text-emerald-500"
                          })
                        ]),
                        createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-300" }, "Ringkasan Eksekutif"),
                        createVNode("span", { class: "text-[11px] text-gray-400 mt-1" }, "PDF, DOC, DOCX (Maks 20MB)"),
                        createVNode("label", { class: "mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:upload-minimalistic-bold",
                            class: "w-4 h-4 inline-block mr-1"
                          }),
                          createTextVNode("Pilih Berkas "),
                          createVNode("input", {
                            type: "file",
                            class: "hidden",
                            onChange: ($event) => handleFileChange($event, "file_ringkasan_eksekutif"),
                            accept: ".doc,.docx,application/pdf"
                          }, null, 40, ["onChange"])
                        ]),
                        unref(form).file_ringkasan_eksekutif ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[10px] text-gray-400 mt-2 truncate max-w-full"
                        }, toDisplayString(unref(form).file_ringkasan_eksekutif.name), 1)) : (openBlock(), createBlock("span", {
                          key: 1,
                          class: "text-[10px] text-gray-300 dark:text-gray-600 mt-2"
                        }, "Belum ada berkas"))
                      ]),
                      createVNode("div", { class: "p-6 border border-dashed border-gray-200 dark:border-gray-700 rounded-card flex flex-col items-center text-center hover:border-amber-400 hover:bg-amber-50/30 dark:hover:bg-amber-900/10 transition-colors" }, [
                        createVNode("div", { class: "w-14 h-14 rounded-full bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center mb-3" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:play-bold",
                            class: "w-7 h-7 text-amber-500"
                          })
                        ]),
                        createVNode("span", { class: "text-sm font-semibold text-gray-700 dark:text-gray-300" }, "Presentasi / Slide"),
                        createVNode("span", { class: "text-[11px] text-gray-400 mt-1" }, "PPT, PPTX, PDF (Maks 20MB)"),
                        createVNode("label", { class: "mt-4 px-4 py-2 text-xs font-semibold rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors" }, [
                          createVNode(_component_Icon, {
                            icon: "solar:upload-minimalistic-bold",
                            class: "w-4 h-4 inline-block mr-1"
                          }),
                          createTextVNode("Pilih Berkas "),
                          createVNode("input", {
                            type: "file",
                            class: "hidden",
                            onChange: ($event) => handleFileChange($event, "file_presentasi"),
                            accept: ".ppt,.pptx,application/pdf"
                          }, null, 40, ["onChange"])
                        ]),
                        unref(form).file_presentasi ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[10px] text-gray-400 mt-2 truncate max-w-full"
                        }, toDisplayString(unref(form).file_presentasi.name), 1)) : (openBlock(), createBlock("span", {
                          key: 1,
                          class: "text-[10px] text-gray-300 dark:text-gray-600 mt-2"
                        }, "Belum ada berkas"))
                      ])
                    ]),
                    createVNode("p", { class: "text-[11px] text-gray-400" }, "Catatan: Dokumentasi kegiatan (galeri foto) dapat ditambahkan setelah kajian tersimpan pada halaman detail kajian.")
                  ], 512), [
                    [vShow, currentStep.value === 6]
                  ]),
                  createVNode("div", { class: "flex items-center justify-between mt-6" }, [
                    createVNode("div", null, [
                      currentStep.value === 1 ? (openBlock(), createBlock(unref(Link), {
                        key: 0,
                        href: _ctx.route("kajian.index"),
                        class: "px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-card text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Batal ")
                        ]),
                        _: 1
                      }, 8, ["href"])) : (openBlock(), createBlock("button", {
                        key: 1,
                        type: "button",
                        onClick: prevStep,
                        class: "px-5 py-3 border border-gray-200 dark:border-gray-700 rounded-card text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      }, [
                        createVNode(_component_Icon, {
                          icon: "solar:arrow-left-outline",
                          class: "w-4 h-4 inline-block mr-1"
                        }),
                        createTextVNode("Sebelumnya ")
                      ]))
                    ]),
                    createVNode("div", { class: "flex gap-3" }, [
                      currentStep.value < totalSteps ? (openBlock(), createBlock("button", {
                        key: 0,
                        type: "button",
                        onClick: nextStep,
                        class: "px-6 py-3 bg-accent text-accent-ink font-bold rounded-card text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-1"
                      }, [
                        createTextVNode(" Selanjutnya"),
                        createVNode(_component_Icon, {
                          icon: "solar:arrow-right-outline",
                          class: "w-4 h-4"
                        })
                      ])) : (openBlock(), createBlock("button", {
                        key: 1,
                        type: "submit",
                        disabled: unref(form).processing,
                        class: "px-6 py-3 bg-accent text-accent-ink font-bold rounded-card transition-colors text-sm disabled:opacity-50 inline-flex items-center gap-2"
                      }, [
                        unref(form).processing ? (openBlock(), createBlock(_component_Icon, {
                          key: 0,
                          icon: "svg-spinners:ring-resize",
                          class: "w-5 h-5 animate-spin"
                        })) : createCommentVNode("", true),
                        createVNode("span", null, "Simpan Kajian")
                      ], 8, ["disabled"]))
                    ])
                  ])
                ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Backend/Kajian/Create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
