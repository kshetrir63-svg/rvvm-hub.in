import { c as createLucideIcon, f as useNavigate, j as jsxRuntimeExports, i as ue, v as useRouterState, L as Link, C as ChevronRight, h as ShoppingCart, t as useQueryClient } from "./index-D_1rkMg6.js";
import { P as Package } from "./package-BnLh3B25.js";
import { G as Grid3x3 } from "./grid-3x3-CpD8Sg3Q.js";
import { u as useQuery, a as useMutation, b as useActor, c as createActor } from "./backend-RVtkjY4y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11", key: "pb2vm6" }],
  [
    "path",
    {
      d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z",
      key: "doq5xv"
    }
  ],
  ["path", { d: "M6 13h12", key: "yf64js" }],
  ["path", { d: "M6 17h12", key: "1jwigz" }]
];
const Warehouse = createLucideIcon("warehouse", __iconNode);
const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { size: 18 }),
    ocid: "admin.nav.dashboard"
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 18 }),
    ocid: "admin.nav.products"
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { size: 18 }),
    ocid: "admin.nav.categories"
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18 }),
    ocid: "admin.nav.orders"
  },
  {
    label: "Inventory",
    href: "/admin/inventory",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Warehouse, { size: 18 }),
    ocid: "admin.nav.inventory"
  },
  {
    label: "Banners",
    href: "/admin/banners",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 18 }),
    ocid: "admin.nav.banners"
  }
];
function AdminSidebar({ onLogout }) {
  const state = useRouterState();
  const pathname = state.location.pathname;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "aside",
    {
      className: "fixed inset-y-0 left-0 z-40 flex w-56 flex-col",
      style: { background: "#0f0f0f", borderRight: "1px solid #2a2a2a" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex h-14 items-center gap-2 px-4",
            style: { borderBottom: "1px solid #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChartColumn,
                {
                  size: 20,
                  className: "shrink-0",
                  style: { color: "#c9a84c" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-bold tracking-wider text-white", children: "RVVM HUB" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-xs", style: { color: "#c9a84c" }, children: "Admin Panel" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 overflow-y-auto py-4 px-2 space-y-0.5", children: NAV_ITEMS.map((item) => {
          const active = pathname === item.href || item.href !== "/admin" && pathname.startsWith(item.href);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: item.href,
              "data-ocid": item.ocid,
              className: "flex items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-smooth group",
              style: {
                background: active ? "rgba(201,168,76,0.15)" : "transparent",
                color: active ? "#c9a84c" : "#a0a0a0",
                borderLeft: active ? "2px solid #c9a84c" : "2px solid transparent"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0", children: item.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: item.label }),
                active && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronRight,
                  {
                    size: 14,
                    className: "ml-auto shrink-0",
                    style: { color: "#c9a84c" }
                  }
                )
              ]
            },
            item.href
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3", style: { borderTop: "1px solid #2a2a2a" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onLogout,
            "data-ocid": "admin.logout_button",
            className: "flex w-full items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-smooth",
            style: { color: "#a0a0a0" },
            onMouseEnter: (e) => {
              e.currentTarget.style.color = "#ef4444";
              e.currentTarget.style.background = "rgba(239,68,68,0.08)";
            },
            onMouseLeave: (e) => {
              e.currentTarget.style.color = "#a0a0a0";
              e.currentTarget.style.background = "transparent";
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 16 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Logout" })
            ]
          }
        ) })
      ]
    }
  );
}
function AdminLayout({
  children,
  title,
  actions
}) {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    ue.success("Logged out successfully");
    navigate({ to: "/admin/login" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen", style: { background: "#111111" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdminSidebar, { onLogout: handleLogout }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col pl-56", children: [
      title && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "header",
        {
          className: "sticky top-0 z-30 flex h-14 items-center justify-between px-6",
          style: { background: "#161616", borderBottom: "1px solid #2a2a2a" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-base font-semibold text-white", children: title }),
            actions && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: actions })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 overflow-auto p-6", children })
    ] })
  ] });
}
function useAdminActor() {
  return useActor(createActor);
}
function useAdminDashboard() {
  const { actor, isFetching } = useAdminActor();
  return useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminGetDashboardStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4,
    refetchInterval: 6e4
  });
}
function useAdminOrders() {
  const { actor, isFetching } = useAdminActor();
  return useQuery({
    queryKey: ["admin", "orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllOrders();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useAdminOrderById(orderId) {
  const { actor, isFetching } = useAdminActor();
  return useQuery({
    queryKey: ["admin", "order", orderId],
    queryFn: async () => {
      if (!actor || !orderId) return null;
      return actor.adminGetOrderById(orderId);
    },
    enabled: !!actor && !isFetching && !!orderId
  });
}
function useAdminUpdateOrderStatus() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ orderId, status }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateOrderStatus(orderId, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "orders"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    }
  });
}
function useAdminAddOrderNote() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ orderId, note }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminAddOrderNote(orderId, note);
    },
    onSuccess: (_data, { orderId }) => {
      qc.invalidateQueries({ queryKey: ["admin", "order", orderId] });
    }
  });
}
function useAdminProducts() {
  const { actor, isFetching } = useAdminActor();
  return useQuery({
    queryKey: ["admin", "products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useAdminCreateProduct() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminCreateProduct(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    }
  });
}
function useAdminUpdateProduct() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateProduct(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    }
  });
}
function useAdminDeleteProduct() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminDeleteProduct(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    }
  });
}
function useAdminCategories() {
  const { actor, isFetching } = useAdminActor();
  return useQuery({
    queryKey: ["admin", "categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4
  });
}
function useAdminCreateCategory() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminCreateCategory(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "categories"] })
  });
}
function useAdminUpdateCategory() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateCategory(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "categories"] })
  });
}
function useAdminDeleteCategory() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminDeleteCategory(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "categories"] })
  });
}
function useAdminBanners() {
  const { actor, isFetching } = useAdminActor();
  return useQuery({
    queryKey: ["admin", "banners"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBanners();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useAdminCreateBanner() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminCreateBanner(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "banners"] })
  });
}
function useAdminUpdateBanner() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateBanner(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "banners"] })
  });
}
function useAdminDeleteBanner() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminDeleteBanner(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "banners"] })
  });
}
function useAdminLowStock() {
  const { actor, isFetching } = useAdminActor();
  return useQuery({
    queryKey: ["admin", "lowstock"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetLowStockProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useAdminBulkUpdateStock() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (updates) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminBulkUpdateStock(updates);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["admin", "lowstock"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    }
  });
}
function useAdminBulkUpdatePrices() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (updates) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminBulkUpdatePrices(updates);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    }
  });
}
export {
  AdminLayout as A,
  useAdminUpdateProduct as a,
  useAdminProducts as b,
  useAdminCategories as c,
  useAdminDeleteProduct as d,
  useAdminBulkUpdateStock as e,
  useAdminBulkUpdatePrices as f,
  useAdminDashboard as g,
  useAdminLowStock as h,
  useAdminOrderById as i,
  useAdminUpdateOrderStatus as j,
  useAdminAddOrderNote as k,
  useAdminOrders as l,
  useAdminCreateCategory as m,
  useAdminUpdateCategory as n,
  useAdminDeleteCategory as o,
  useAdminCreateBanner as p,
  useAdminUpdateBanner as q,
  useAdminBanners as r,
  useAdminDeleteBanner as s,
  useAdminCreateProduct as u
};
