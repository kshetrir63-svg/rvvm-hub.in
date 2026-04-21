import { c as createLucideIcon, j as jsxRuntimeExports, h as ShoppingCart } from "./index-D_1rkMg6.js";
import { S as Skeleton } from "./skeleton-BoPVPpYA.js";
import { g as useAdminDashboard, h as useAdminLowStock, A as AdminLayout } from "./hooks-BXiqpp6W.js";
import { O as ORDER_STATUS_OPTIONS } from "./types-C15_kjJ0.js";
import { P as Package } from "./package-BnLh3B25.js";
import { C as CircleX } from "./circle-x-DOVrnil8.js";
import { R as RefreshCw } from "./refresh-cw-aXbMfOgH.js";
import { T as TriangleAlert } from "./triangle-alert-B4moovBJ.js";
import "./utils-2v2HxlWs.js";
import "./grid-3x3-CpD8Sg3Q.js";
import "./backend-RVtkjY4y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function statusBadge(status) {
  const opt = ORDER_STATUS_OPTIONS.find((o) => o.value === status);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium",
      style: status === "Delivered" || status === "Completed" ? { background: "rgba(34,197,94,0.12)", color: "#4ade80" } : status === "Pending" ? { background: "rgba(234,179,8,0.12)", color: "#facc15" } : status === "Cancelled" ? { background: "rgba(239,68,68,0.12)", color: "#f87171" } : status === "Shipped" ? { background: "rgba(168,85,247,0.12)", color: "#c084fc" } : { background: "rgba(59,130,246,0.12)", color: "#60a5fa" },
      children: (opt == null ? void 0 : opt.label) ?? status
    }
  );
}
function StatCard({
  title,
  value,
  icon,
  accent = "#c9a84c",
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": ocid,
      className: "rounded-xl p-5",
      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "mb-1 text-xs font-medium uppercase tracking-wider",
              style: { color: "#666" },
              children: title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-white", children: value })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex h-9 w-9 items-center justify-center rounded-lg",
            style: { background: `${accent}20`, color: accent },
            children: icon
          }
        )
      ] })
    }
  );
}
function RecentOrdersTable({ orders }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "overflow-hidden rounded-xl",
      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-5 py-3.5",
            style: { borderBottom: "1px solid #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-white", children: "Recent Orders" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", style: { color: "#666" }, children: [
                orders.length,
                " orders"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { borderBottom: "1px solid #222" }, children: [
            "Order ID",
            "Customer",
            "Amount",
            "Payment",
            "Status",
            "Date"
          ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "th",
            {
              className: "px-4 py-3 text-left text-xs font-medium uppercase tracking-wider",
              style: { color: "#555" },
              children: h
            },
            h
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 6,
              className: "px-4 py-8 text-center text-sm",
              style: { color: "#444" },
              children: "No orders yet"
            }
          ) }) : orders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `admin.orders.item.${i + 1}`,
              style: { borderBottom: "1px solid #1e1e1e" },
              className: "transition-smooth hover:bg-white/5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "td",
                  {
                    className: "px-4 py-3 font-mono text-xs",
                    style: { color: "#c9a84c" },
                    children: [
                      "#",
                      order.id.slice(0, 8)
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-white", children: order.customerName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#555" }, children: order.city })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-white", children: formatCurrency(order.totalAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "px-4 py-3 text-xs",
                    style: { color: "#a0a0a0" },
                    children: order.paymentMethod
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: statusBadge(
                  typeof order.status === "string" ? order.status : order.status.__kind__ ?? String(order.status)
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs", style: { color: "#555" }, children: formatDate(order.createdAt) })
              ]
            },
            order.id
          )) })
        ] }) })
      ]
    }
  );
}
function LowStockList({ products }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "overflow-hidden rounded-xl",
      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-5 py-3.5",
            style: { borderBottom: "1px solid #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "flex items-center gap-2 text-sm font-semibold text-white", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 15, style: { color: "#f59e0b" } }),
                "Low Stock Alerts"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "rounded px-2 py-0.5 text-xs font-semibold",
                  style: { background: "rgba(245,158,11,0.15)", color: "#fbbf24" },
                  children: products.length
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-64 overflow-y-auto", children: products.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "px-5 py-6 text-center text-sm",
            style: { color: "#444" },
            children: "All products are well stocked ✓"
          }
        ) : products.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `admin.lowstock.item.${i + 1}`,
            className: "flex items-center justify-between px-5 py-3 transition-smooth hover:bg-white/5",
            style: {
              borderBottom: i < products.length - 1 ? "1px solid #1e1e1e" : "none"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-white", children: p.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#555" }, children: p.category })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "ml-3 shrink-0 rounded px-2 py-0.5 text-xs font-bold",
                  style: Number(p.stock) === 0 ? { background: "rgba(239,68,68,0.15)", color: "#f87171" } : { background: "rgba(245,158,11,0.15)", color: "#fbbf24" },
                  children: Number(p.stock) === 0 ? "Out of Stock" : `${Number(p.stock)} left`
                }
              )
            ]
          },
          p.id.toString()
        )) })
      ]
    }
  );
}
function DashboardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 lg:grid-cols-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-24 rounded-xl",
        style: { background: "#2a2a2a" }
      },
      i
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Skeleton,
        {
          className: "h-72 rounded-xl",
          style: { background: "#2a2a2a" }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Skeleton,
        {
          className: "h-72 rounded-xl",
          style: { background: "#2a2a2a" }
        }
      )
    ] })
  ] });
}
function DashboardPage() {
  const {
    data: stats,
    isLoading: statsLoading,
    refetch,
    isFetching
  } = useAdminDashboard();
  const { data: lowStock = [], isLoading: lowStockLoading } = useAdminLowStock();
  const isLoading = statsLoading || lowStockLoading;
  const recentOrders = (stats == null ? void 0 : stats.recentOrders) ?? [];
  const orderStatusStr = (o) => typeof o.status === "string" ? o.status : o.status.__kind__ ?? String(o.status);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AdminLayout,
    {
      title: "Dashboard",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => refetch(),
          "data-ocid": "admin.dashboard.refresh_button",
          className: "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-smooth",
          style: {
            background: "#2a2a2a",
            color: "#a0a0a0",
            border: "1px solid #333"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13, className: isFetching ? "animate-spin" : "" }),
            "Refresh"
          ]
        }
      ),
      children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "admin.dashboard.page", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 lg:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              title: "Total Products",
              value: Number((stats == null ? void 0 : stats.totalProducts) ?? 0).toLocaleString(),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 18 }),
              accent: "#c9a84c",
              ocid: "admin.stats.total_products"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              title: "Total Orders",
              value: Number((stats == null ? void 0 : stats.totalOrders) ?? 0).toLocaleString(),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18 }),
              accent: "#60a5fa",
              ocid: "admin.stats.total_orders"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              title: "Low Stock",
              value: Number((stats == null ? void 0 : stats.lowStockCount) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { size: 18 }),
              accent: "#f59e0b",
              ocid: "admin.stats.low_stock"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              title: "Out of Stock",
              value: Number((stats == null ? void 0 : stats.outOfStockCount) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 18 }),
              accent: "#f87171",
              ocid: "admin.stats.out_of_stock"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RecentOrdersTable, { orders: recentOrders.slice(0, 10) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LowStockList, { products: lowStock })
        ] }),
        recentOrders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl p-5",
            style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-4 text-sm font-semibold text-white", children: "Order Status Overview" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: ORDER_STATUS_OPTIONS.map((opt) => {
                const count = recentOrders.filter(
                  (o) => orderStatusStr(o) === opt.value
                ).length;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 rounded-lg px-3 py-2",
                    style: {
                      background: "#111",
                      border: "1px solid #2a2a2a"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-white", children: count }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#666" }, children: opt.label })
                    ]
                  },
                  opt.value
                );
              }) })
            ]
          }
        )
      ] })
    }
  );
}
export {
  DashboardPage as default
};
