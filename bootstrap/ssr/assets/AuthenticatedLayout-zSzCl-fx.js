import { ref, computed, watchEffect, onMounted, onUnmounted, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext, createTextVNode } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderList, ssrRenderClass, ssrRenderSlot } from "vue/server-renderer";
import { FwbAvatar } from "flowbite-vue";
import { Link, usePage } from "@inertiajs/vue3";
import { A as ApplicationLogo } from "./ApplicationLogo-DgMNk0rL.js";
import { Icon } from "@iconify/vue";
import mitt from "mitt";
const eventBus = mitt();
const _sfc_main$3 = {
  __name: "Navbar",
  __ssrInlineRender: true,
  setup(__props) {
    const searchQuery = ref("");
    const isCollapsed = ref(localStorage.getItem("sidebarCollapsed") === "true");
    const isDarkMode = ref(localStorage.getItem("darkMode") === "true");
    const isDropdownOpen = ref(false);
    const isMobile = ref(window.innerWidth <= 640);
    const updateMobileState = () => {
      isMobile.value = window.innerWidth <= 640;
    };
    const formattedDate = computed(
      () => (/* @__PURE__ */ new Date()).toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    );
    watchEffect(() => {
      document.documentElement.classList.toggle("dark", isDarkMode.value);
    });
    const getInitials = (name) => {
      if (!name) return "US";
      const names = name.split(" ").filter((n) => n);
      return names.length > 1 ? (names[0][0] + names[1][0]).toUpperCase() : names[0][0].toUpperCase();
    };
    onMounted(() => {
      updateMobileState();
      window.addEventListener("resize", updateMobileState);
      if (isMobile.value && localStorage.getItem("sidebarCollapsed") === null) {
        isCollapsed.value = true;
        localStorage.setItem("sidebarCollapsed", "true");
        eventBus.emit("toggle-sidebar", true);
      }
    });
    onUnmounted(() => {
      window.removeEventListener("resize", updateMobileState);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<nav${ssrRenderAttrs(mergeProps({ class: "fixed top-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-gray-900/95 backdrop-blur border-b border-gray-200/80 dark:border-gray-800 transition-colors" }, _attrs))}><div class="flex items-center justify-between h-full px-3 sm:px-4 gap-3"><div class="flex items-center gap-2.5 shrink-0">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("dashboard"),
        class: "flex-shrink-0"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(ApplicationLogo, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(ApplicationLogo)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="p-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title="Toggle Sidebar">`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: isCollapsed.value ? "solar:hamburger-menu-bold-duotone" : "solar:double-alt-arrow-left-bold-duotone",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`</button></div><div class="hidden md:flex flex-1 max-w-md mx-2"><form class="w-full"><div class="relative"><div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:magnifer-linear",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`</div><input type="search"${ssrRenderAttr("value", searchQuery.value)} class="block w-full pl-9 pr-12 py-1.5 text-xs rounded-md border border-gray-200 dark:border-gray-700 bg-[#F3F5F2] dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition" placeholder="Cari judul kajian, PJ, koordinator, lokasi..."><kbd class="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-gray-400 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded absolute right-2 top-1/2 -translate-y-1/2"> Enter </kbd></div></form></div><div class="flex items-center gap-2 shrink-0"><span class="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 rounded-md">`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:calendar-linear",
        class: "w-3.5 h-3.5"
      }, null, _parent));
      _push(` ${ssrInterpolate(formattedDate.value)}</span>`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: "hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
        style: { color: "var(--color-accent)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Icon), {
              icon: "solar:globus-bold-duotone",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>Portal Publik</span>`);
          } else {
            return [
              createVNode(unref(Icon), {
                icon: "solar:globus-bold-duotone",
                class: "w-4 h-4"
              }),
              createVNode("span", null, "Portal Publik")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("notifikasi.index"),
        class: "relative p-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
        title: "Notifikasi"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Icon), {
              icon: "solar:bell-bold-duotone",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            if (_ctx.$page.props.auth.unread_notifications_count > 0) {
              _push2(`<span class="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white dark:border-gray-900"${_scopeId}>${ssrInterpolate(_ctx.$page.props.auth.unread_notifications_count)}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(unref(Icon), {
                icon: "solar:bell-bold-duotone",
                class: "w-4 h-4"
              }),
              _ctx.$page.props.auth.unread_notifications_count > 0 ? (openBlock(), createBlock("span", {
                key: 0,
                class: "absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white dark:border-gray-900"
              }, toDisplayString(_ctx.$page.props.auth.unread_notifications_count), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="p-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" title="Ganti Tema">`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: isDarkMode.value ? "solar:sun-2-bold-duotone" : "solar:moon-bold-duotone",
        class: "w-4 h-4",
        style: { color: "var(--color-accent)" }
      }, null, _parent));
      _push(`</button><div class="relative pl-1 border-l border-gray-200 dark:border-gray-700"><div class="flex items-center gap-2 cursor-pointer px-1.5 py-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">`);
      _push(ssrRenderComponent(unref(FwbAvatar), {
        size: "xs",
        initials: getInitials(_ctx.$page.props.auth.user.name),
        rounded: ""
      }, null, _parent));
      if (!isMobile.value) {
        _push(`<div class="flex flex-col items-start pr-1"><span class="font-bold text-xs leading-tight text-gray-900 dark:text-white">${ssrInterpolate(_ctx.$page.props.auth.user.name)}</span><span class="text-[10px] capitalize text-gray-500 dark:text-gray-400 leading-tight">${ssrInterpolate(_ctx.$page.props.auth.role)}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!isMobile.value) {
        _push(ssrRenderComponent(unref(Icon), {
          icon: "solar:alt-arrow-down-linear",
          class: "w-3.5 h-3.5 text-gray-400"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (isDropdownOpen.value) {
        _push(`<div class="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 py-1.5 divide-y divide-gray-100 dark:divide-gray-800"><div class="px-3.5 py-2"><span class="block text-xs font-bold truncate text-gray-900 dark:text-white">${ssrInterpolate(_ctx.$page.props.auth.user.name)}</span><span class="block text-[10px] truncate mt-0.5 text-gray-500">${ssrInterpolate(_ctx.$page.props.auth.user.email)}</span></div><div class="py-1">`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("profile.edit"),
          onClick: ($event) => isDropdownOpen.value = false,
          class: "flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(Icon), {
                icon: "solar:user-bold-duotone",
                class: "w-4 h-4",
                style: { color: "var(--color-accent)" }
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>Edit Profil</span>`);
            } else {
              return [
                createVNode(unref(Icon), {
                  icon: "solar:user-bold-duotone",
                  class: "w-4 h-4",
                  style: { color: "var(--color-accent)" }
                }),
                createVNode("span", null, "Edit Profil")
              ];
            }
          }),
          _: 1
        }, _parent));
        if (_ctx.$page.props.auth.role === "superadmin" || _ctx.$page.props.auth.role === "admin") {
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("settings.users.index"),
            onClick: ($event) => isDropdownOpen.value = false,
            class: "flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Icon), {
                  icon: "solar:settings-bold-duotone",
                  class: "w-4 h-4",
                  style: { color: "var(--color-accent)" }
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>Pengaturan Sistem</span>`);
              } else {
                return [
                  createVNode(unref(Icon), {
                    icon: "solar:settings-bold-duotone",
                    class: "w-4 h-4",
                    style: { color: "var(--color-accent)" }
                  }),
                  createVNode("span", null, "Pengaturan Sistem")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="py-1"><button class="flex items-center justify-between w-full px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"><span>Keluar Aplikasi</span>`);
        _push(ssrRenderComponent(unref(Icon), {
          icon: "solar:power-bold-duotone",
          class: "w-4 h-4"
        }, null, _parent));
        _push(`</button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (isDropdownOpen.value) {
        _push(`<div class="fixed inset-0 z-40"></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></nav>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/Partials/Navbar.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {
  __name: "Sidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const currentUrl = computed(() => page.url);
    const authUser = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) || {};
    });
    const authRole = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.role) || "Pengguna";
    });
    const unreadCount = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.unread_notifications_count) || 0;
    });
    const isCollapsed = ref(JSON.parse(localStorage.getItem("sidebarCollapsed") || "false"));
    const menuItems = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.menu) || [];
    });
    const openDropdowns = ref({});
    const isActive = (routeName) => {
      if (!routeName) return false;
      if (routeName.startsWith("/")) {
        const normalizedRoute = routeName.replace(/\/$/, "");
        const normalizedCurrentUrl = currentUrl.value.split("?")[0].replace(/\/$/, "");
        return normalizedCurrentUrl === normalizedRoute || normalizedCurrentUrl.startsWith(normalizedRoute + "/");
      }
      try {
        return route().current(routeName + "*");
      } catch (e) {
        return false;
      }
    };
    const isExactActive = (routeName) => {
      try {
        return route().current(routeName);
      } catch (e) {
        return false;
      }
    };
    const hasActiveChild = (item) => {
      if (!item.children) return false;
      return item.children.some((child) => isActive(child.route));
    };
    const getHref = (routeName) => {
      if (!routeName) return "#";
      if (routeName.startsWith("/")) return routeName;
      try {
        return route(routeName);
      } catch (e) {
        return "#";
      }
    };
    const getInitials = (name) => {
      if (!name) return "SK";
      const parts = name.trim().split(/\s+/).filter(Boolean);
      return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0][0].toUpperCase();
    };
    const canCreateKajian = computed(() => {
      var _a;
      const perms = ((_a = page.props.auth) == null ? void 0 : _a.permissions) || [];
      if (String(authRole.value).toLowerCase() === "superadmin") return true;
      return perms.length === 0 || perms.includes("kajian.create");
    });
    const handleSidebar = (state) => {
      isCollapsed.value = state;
    };
    onMounted(() => {
      eventBus.on("toggle-sidebar", handleSidebar);
      if (Array.isArray(menuItems.value)) {
        menuItems.value.forEach((item, index) => {
          if (item && item.children && item.children.length > 0) {
            openDropdowns.value[index] = true;
          }
        });
      }
    });
    onUnmounted(() => {
      eventBus.off("toggle-sidebar", handleSidebar);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<aside${ssrRenderAttrs(mergeProps({
        class: ["fixed top-0 left-0 z-20 flex flex-col flex-shrink-0 h-full pt-14 transition-[width] duration-300 bg-white dark:bg-gray-900 border-r border-gray-200/80 dark:border-gray-800 shadow-[1px_0_0_rgba(0,0,0,0.02)]", isCollapsed.value ? "w-16" : "w-64"],
        "aria-label": "Sidebar"
      }, _attrs))}><div class="relative flex flex-col flex-1 min-h-0">`);
      if (!isCollapsed.value) {
        _push(`<div class="px-3 pt-3 pb-2 border-b border-gray-100 dark:border-gray-800"><div class="flex items-center gap-2.5 p-2 rounded-lg bg-[#F3F5F2] dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/60"><div class="w-8 h-8 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0" style="${ssrRenderStyle({ "background-color": "var(--color-accent)", "color": "var(--color-accent-ink)" })}">${ssrInterpolate(getInitials(authUser.value.name))}</div><div class="min-w-0 flex-1"><p class="text-xs font-bold text-gray-900 dark:text-white truncate leading-tight">${ssrInterpolate(authUser.value.name || "Pengguna")}</p><div class="flex items-center gap-1.5 mt-0.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span><span class="text-[10px] font-medium text-gray-500 dark:text-gray-400 truncate capitalize">${ssrInterpolate(authRole.value)}</span></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex flex-col flex-1 py-2.5 overflow-y-auto overflow-x-hidden px-2.5 space-y-4"><div>`);
      if (!isCollapsed.value) {
        _push(`<p class="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500"> Navigasi Utama </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<ul class="space-y-1"><!--[-->`);
      ssrRenderList(menuItems.value, (item, index) => {
        _push(`<li>`);
        if (item.children && item.children.length > 0) {
          _push(`<!--[--><button type="button" class="${ssrRenderClass([[
            isCollapsed.value ? "justify-center" : "justify-between",
            hasActiveChild(item) ? "bg-[#EEF2EC] dark:bg-gray-800 text-gray-900 dark:text-white" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-800/70"
          ], "w-full flex items-center py-2 px-2.5 text-[13px] font-semibold rounded-md cursor-pointer transition-colors duration-150"])}"${ssrRenderAttr("title", isCollapsed.value ? item.title : "")}><div class="flex items-center min-w-0">`);
          _push(ssrRenderComponent(unref(Icon), {
            class: ["w-[18px] h-[18px] shrink-0", !(hasActiveChild(item) || openDropdowns.value[index]) ? "text-gray-500 dark:text-gray-400" : ""],
            style: { color: hasActiveChild(item) || openDropdowns.value[index] ? "var(--color-accent)" : void 0 },
            icon: item.icon || "solar:folder-bold-duotone"
          }, null, _parent));
          if (!isCollapsed.value) {
            _push(`<span class="ml-2.5 truncate">${ssrInterpolate(item.title)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
          if (!isCollapsed.value) {
            _push(`<div class="flex items-center gap-1.5 shrink-0"><span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 tabular-nums">${ssrInterpolate(item.children.length)}</span>`);
            _push(ssrRenderComponent(unref(Icon), {
              icon: "solar:alt-arrow-down-linear",
              class: ["w-3.5 h-3.5 text-gray-400 transition-transform duration-200", { "rotate-180": openDropdowns.value[index] }]
            }, null, _parent));
            _push(`</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
          if (!isCollapsed.value) {
            _push(`<ul class="mt-1 mb-1.5 ml-4 pl-2.5 border-l border-gray-200 dark:border-gray-700 space-y-0.5" style="${ssrRenderStyle(openDropdowns.value[index] ? null : { display: "none" })}"><!--[-->`);
            ssrRenderList(item.children, (child) => {
              _push(`<li>`);
              _push(ssrRenderComponent(unref(Link), {
                href: getHref(child.route),
                class: ["flex items-center justify-between py-1.5 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150", isActive(child.route) ? "font-semibold ring-1 ring-inset ring-black/5 dark:ring-white/10" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/60 hover:text-gray-900 dark:hover:text-gray-200"],
                style: isActive(child.route) ? { backgroundColor: "var(--color-paper-2)", color: "var(--color-accent)" } : void 0
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`<span class="truncate"${_scopeId}>${ssrInterpolate(child.title)}</span>`);
                    if (isActive(child.route)) {
                      _push2(`<span class="w-1.5 h-1.5 rounded-full shrink-0" style="${ssrRenderStyle({ "background-color": "var(--color-accent)" })}"${_scopeId}></span>`);
                    } else {
                      _push2(`<!---->`);
                    }
                  } else {
                    return [
                      createVNode("span", { class: "truncate" }, toDisplayString(child.title), 1),
                      isActive(child.route) ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "w-1.5 h-1.5 rounded-full shrink-0",
                        style: { "background-color": "var(--color-accent)" }
                      })) : createCommentVNode("", true)
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`</li>`);
            });
            _push(`<!--]--></ul>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else {
          _push(ssrRenderComponent(unref(Link), {
            href: getHref(item.route),
            class: ["flex items-center py-2 px-2.5 text-[13px] font-semibold rounded-md transition-colors duration-150 relative", [
              isCollapsed.value ? "justify-center" : "",
              isActive(item.route) ? "text-white shadow-sm" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100/80 dark:hover:bg-gray-800/70"
            ]],
            style: isActive(item.route) ? { backgroundColor: "var(--color-accent)" } : void 0,
            title: isCollapsed.value ? item.title : ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Icon), {
                  class: ["w-[18px] h-[18px] shrink-0", !isActive(item.route) ? "text-gray-500 dark:text-gray-400" : "text-white"],
                  icon: item.icon || "solar:widget-bold-duotone"
                }, null, _parent2, _scopeId));
                if (!isCollapsed.value) {
                  _push2(`<span class="ml-2.5 truncate"${_scopeId}>${ssrInterpolate(item.title)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
              } else {
                return [
                  createVNode(unref(Icon), {
                    class: ["w-[18px] h-[18px] shrink-0", !isActive(item.route) ? "text-gray-500 dark:text-gray-400" : "text-white"],
                    icon: item.icon || "solar:widget-bold-duotone"
                  }, null, 8, ["class", "icon"]),
                  !isCollapsed.value ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "ml-2.5 truncate"
                  }, toDisplayString(item.title), 1)) : createCommentVNode("", true)
                ];
              }
            }),
            _: 2
          }, _parent));
        }
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div><div class="pt-3 border-t border-gray-100 dark:border-gray-800">`);
      if (!isCollapsed.value) {
        _push(`<p class="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500"> Akses Cepat &amp; Akun </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<ul class="space-y-1">`);
      if (canCreateKajian.value) {
        _push(`<li>`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("kajian.create"),
          class: ["flex items-center py-2 px-2.5 text-[12.5px] font-semibold rounded-md transition-colors duration-150", [
            isCollapsed.value ? "justify-center" : "",
            isExactActive("kajian.create") ? "text-white" : "text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50 border border-emerald-200/60 dark:border-emerald-900/50"
          ]],
          style: isExactActive("kajian.create") ? { backgroundColor: "var(--color-accent)" } : void 0,
          title: isCollapsed.value ? "Tambah Kajian" : ""
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(Icon), {
                icon: "solar:add-square-bold-duotone",
                class: "w-[18px] h-[18px] shrink-0"
              }, null, _parent2, _scopeId));
              if (!isCollapsed.value) {
                _push2(`<span class="ml-2.5 truncate"${_scopeId}>Tambah Kajian Baru</span>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(unref(Icon), {
                  icon: "solar:add-square-bold-duotone",
                  class: "w-[18px] h-[18px] shrink-0"
                }),
                !isCollapsed.value ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "ml-2.5 truncate"
                }, "Tambah Kajian Baru")) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<li>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("notifikasi.index"),
        class: ["flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150", [
          isCollapsed.value ? "justify-center" : "justify-between",
          isActive("notifikasi") ? "bg-[#EEF2EC] dark:bg-gray-800 font-semibold text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/70"
        ]],
        title: isCollapsed.value ? "Notifikasi" : ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center min-w-0"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Icon), {
              icon: "solar:bell-bold-duotone",
              class: "w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400"
            }, null, _parent2, _scopeId));
            if (!isCollapsed.value) {
              _push2(`<span class="ml-2.5 truncate"${_scopeId}>Notifikasi</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (!isCollapsed.value && unreadCount.value > 0) {
              _push2(`<span class="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-500 text-white tabular-nums"${_scopeId}>${ssrInterpolate(unreadCount.value)}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("div", { class: "flex items-center min-w-0" }, [
                createVNode(unref(Icon), {
                  icon: "solar:bell-bold-duotone",
                  class: "w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400"
                }),
                !isCollapsed.value ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "ml-2.5 truncate"
                }, "Notifikasi")) : createCommentVNode("", true)
              ]),
              !isCollapsed.value && unreadCount.value > 0 ? (openBlock(), createBlock("span", {
                key: 0,
                class: "px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-500 text-white tabular-nums"
              }, toDisplayString(unreadCount.value), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("profile.edit"),
        class: ["flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150", [
          isCollapsed.value ? "justify-center" : "",
          isActive("profile") ? "bg-[#EEF2EC] dark:bg-gray-800 font-semibold text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/70"
        ]],
        title: isCollapsed.value ? "Profil Saya" : ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Icon), {
              icon: "solar:user-circle-bold-duotone",
              class: "w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400"
            }, null, _parent2, _scopeId));
            if (!isCollapsed.value) {
              _push2(`<span class="ml-2.5 truncate"${_scopeId}>Profil Saya</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(unref(Icon), {
                icon: "solar:user-circle-bold-duotone",
                class: "w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400"
              }),
              !isCollapsed.value ? (openBlock(), createBlock("span", {
                key: 0,
                class: "ml-2.5 truncate"
              }, "Profil Saya")) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: ["flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150 text-gray-600 dark:text-gray-400 hover:bg-gray-100/80 dark:hover:bg-gray-800/70", isCollapsed.value ? "justify-center" : ""],
        title: isCollapsed.value ? "Portal Publik" : ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Icon), {
              icon: "solar:globus-bold-duotone",
              class: "w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400"
            }, null, _parent2, _scopeId));
            if (!isCollapsed.value) {
              _push2(`<span class="ml-2.5 truncate"${_scopeId}>Lihat Portal Publik</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(unref(Icon), {
                icon: "solar:globus-bold-duotone",
                class: "w-[18px] h-[18px] shrink-0 text-gray-500 dark:text-gray-400"
              }),
              !isCollapsed.value ? (openBlock(), createBlock("span", {
                key: 0,
                class: "ml-2.5 truncate"
              }, "Lihat Portal Publik")) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li><button type="button" class="${ssrRenderClass([isCollapsed.value ? "justify-center" : "", "w-full flex items-center py-2 px-2.5 text-[12.5px] font-medium rounded-md transition-colors duration-150 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"])}"${ssrRenderAttr("title", isCollapsed.value ? "Keluar" : "")}>`);
      _push(ssrRenderComponent(unref(Icon), {
        icon: "solar:logout-2-bold-duotone",
        class: "w-[18px] h-[18px] shrink-0"
      }, null, _parent));
      if (!isCollapsed.value) {
        _push(`<span class="ml-2.5 truncate">Keluar Aplikasi</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button></li></ul></div></div>`);
      if (!isCollapsed.value) {
        _push(`<div class="px-3 py-2.5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900"><div class="flex items-center justify-between"><div class="flex items-center gap-2"><div class="w-5 h-5 rounded flex items-center justify-center text-[8px] font-black" style="${ssrRenderStyle({ "background-color": "var(--color-accent)", "color": "var(--color-accent-ink)" })}">SK</div><span class="text-[10px] font-semibold text-gray-600 dark:text-gray-400">SIKAJIAN v1.0</span></div><span class="text-[9px] font-mono text-gray-400">Bapperida</span></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></aside>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/Partials/Sidebar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "Footer",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "py-3.5 px-5 text-[11px] bg-white dark:bg-gray-900 border-t border-gray-200/80 dark:border-gray-800 mt-auto" }, _attrs))}><div class="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-500 dark:text-gray-400"><p>© ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} <span class="font-semibold text-gray-700 dark:text-gray-300">SIKAJIAN</span> — Sistem Informasi Hasil Kajian &amp; Riset Bapperida Kota Samarinda.</p><div class="flex items-center gap-3">`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        class: "hover:underline font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Portal Publik`);
          } else {
            return [
              createTextVNode("Portal Publik")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="text-gray-300 dark:text-gray-700">|</span><span class="font-mono text-[10px]">v1.0 · TA 2026</span></div></div></footer>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/Partials/Footer.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "AuthenticatedLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const isCollapsed = ref(JSON.parse(localStorage.getItem("sidebarCollapsed") || "false"));
    const handleSidebar = (state) => {
      isCollapsed.value = state;
    };
    onMounted(() => {
      eventBus.on("toggle-sidebar", handleSidebar);
      const isDark = localStorage.getItem("darkMode") === "true";
      document.documentElement.classList.toggle("dark", isDark);
    });
    onUnmounted(() => {
      eventBus.off("toggle-sidebar", handleSidebar);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex flex-col bg-[#F3F5F2] dark:bg-gray-950 text-gray-900 dark:text-gray-100" }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
      _push(`<div class="flex flex-1 pt-14">`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`<div class="${ssrRenderClass([isCollapsed.value ? "pl-16" : "pl-64", "flex flex-col flex-1 min-w-0 transition-[padding] duration-300"])}"><main class="flex-1 p-4 sm:p-5"><div class="w-full max-w-[1600px] mx-auto">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></main>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/AuthenticatedLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
