import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, t as useQueryClient, i as ue, m as ChevronDown } from "./index-D_1rkMg6.js";
import { b as useActor, a as useMutation, c as createActor } from "./backend-RVtkjY4y.js";
import { B as Badge } from "./badge-BCu_QEmP.js";
import { B as Button } from "./button-CX314qqZ.js";
import { I as Input } from "./input-Cpdo9Wjq.js";
import { S as Skeleton } from "./skeleton-BoPVPpYA.js";
import { b as useAdminProducts, h as useAdminLowStock, A as AdminLayout, e as useAdminBulkUpdateStock, f as useAdminBulkUpdatePrices } from "./hooks-BXiqpp6W.js";
import { T as TriangleAlert } from "./triangle-alert-B4moovBJ.js";
import { C as CircleX } from "./circle-x-DOVrnil8.js";
import { C as ChevronUp } from "./chevron-up-Dp1I2vHY.js";
import "./index-BJlNBuhl.js";
import "./utils-2v2HxlWs.js";
import "./package-BnLh3B25.js";
import "./grid-3x3-CpD8Sg3Q.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const SquareCheckBig = createLucideIcon("square-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
];
const Square = createLucideIcon("square", __iconNode);
function fmt(n) {
  return `₹${Number(n).toLocaleString("en-IN")}`;
}
function useAdminSetReorderThreshold() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ productId, threshold }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminSetReorderThreshold(productId, threshold);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["admin", "lowstock"] });
    }
  });
}
function LowStockAlert({ count }) {
  if (count === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "inventory.low_stock_alert",
      className: "mb-4 flex items-center gap-3 rounded-lg px-4 py-3",
      style: {
        background: "rgba(234,179,8,0.1)",
        border: "1px solid rgba(234,179,8,0.3)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 16, style: { color: "#facc15", flexShrink: 0 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", style: { color: "#facc15" }, children: [
          count,
          " product",
          count !== 1 ? "s" : "",
          " below reorder threshold — restock soon"
        ] })
      ]
    }
  );
}
function StockTab({
  products,
  lowStockIds,
  isLoading
}) {
  const [rows, setRows] = reactExports.useState(() => /* @__PURE__ */ new Map());
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Set());
  const [sortKey, setSortKey] = reactExports.useState("stock");
  const [sortAsc, setSortAsc] = reactExports.useState(true);
  const bulkStock = useAdminBulkUpdateStock();
  const setThreshold = useAdminSetReorderThreshold();
  const getRow = reactExports.useCallback(
    (p) => {
      const key = p.id.toString();
      return rows.get(key) ?? {
        id: p.id,
        name: p.name,
        category: p.category,
        stock: p.stock,
        newStock: p.stock.toString(),
        threshold: "10"
      };
    },
    [rows]
  );
  const updateRow = (id, field, val) => {
    const key = id.toString();
    setRows((prev) => {
      const next = new Map(prev);
      const existing = next.get(key) ?? {
        id,
        name: "",
        category: "",
        stock: 0n,
        newStock: "0",
        threshold: "10"
      };
      next.set(key, { ...existing, [field]: val });
      return next;
    });
  };
  const sorted = reactExports.useMemo(() => {
    const list = [...products];
    list.sort((a, b) => {
      if (sortKey === "name") {
        return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      return sortAsc ? Number(a.stock) - Number(b.stock) : Number(b.stock) - Number(a.stock);
    });
    return list;
  }, [products, sortKey, sortAsc]);
  const toggleSort = (key) => {
    if (sortKey === key) setSortAsc((p) => !p);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };
  const toggleAll = () => {
    if (selected.size === sorted.length) {
      setSelected(/* @__PURE__ */ new Set());
    } else {
      setSelected(new Set(sorted.map((p) => p.id.toString())));
    }
  };
  const toggleRow = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const handleBulkUpdate = async () => {
    const updates = [];
    const thresholdUpdates = [];
    for (const id of selected) {
      const p = products.find((x) => x.id.toString() === id);
      if (!p) continue;
      const row = getRow(p);
      const ns = Number.parseInt(row.newStock, 10);
      const th = Number.parseInt(row.threshold, 10);
      if (!Number.isNaN(ns) && ns >= 0) {
        updates.push({ productId: p.id, stock: BigInt(ns) });
      }
      if (!Number.isNaN(th) && th >= 0) {
        thresholdUpdates.push({ productId: p.id, threshold: BigInt(th) });
      }
    }
    try {
      if (updates.length > 0) {
        await bulkStock.mutateAsync(updates);
      }
      for (const t of thresholdUpdates) {
        await setThreshold.mutateAsync(t);
      }
      ue.success(`Updated ${updates.length} product(s)`);
      setSelected(/* @__PURE__ */ new Set());
    } catch {
      ue.error("Failed to update stock");
    }
  };
  const SortIcon = ({ col }) => sortKey === col ? sortAsc ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 }) : null;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-12 w-full rounded",
        style: { background: "#1a1a1a" }
      },
      k
    )) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "#666" }, children: selected.size > 0 ? `${selected.size} selected` : `${sorted.length} products` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          disabled: selected.size === 0 || bulkStock.isPending,
          onClick: handleBulkUpdate,
          "data-ocid": "inventory.stock.bulk_update_button",
          style: {
            background: selected.size > 0 ? "#c9a84c" : "#2a2a2a",
            color: selected.size > 0 ? "#000" : "#555",
            border: "none"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14, className: "mr-1.5" }),
            "Update Selected"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "overflow-x-auto rounded-xl",
        style: { border: "1px solid #2a2a2a" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              style: {
                background: "#1a1a1a",
                borderBottom: "1px solid #2a2a2a"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10 px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: toggleAll,
                    "data-ocid": "inventory.stock.select_all",
                    className: "text-white",
                    children: selected.size === sorted.length && sorted.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 15, style: { color: "#c9a84c" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { size: 15, style: { color: "#555" } })
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-left font-medium",
                    style: { color: "#999" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => toggleSort("name"),
                        onKeyDown: (e) => {
                          if (e.key === "Enter") toggleSort("name");
                        },
                        className: "flex items-center gap-1 cursor-pointer",
                        children: [
                          "Product ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "name" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-left font-medium",
                    style: { color: "#999" },
                    children: "Category"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-right font-medium",
                    style: { color: "#999" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => toggleSort("stock"),
                        onKeyDown: (e) => {
                          if (e.key === "Enter") toggleSort("stock");
                        },
                        className: "flex items-center justify-end gap-1 cursor-pointer w-full",
                        children: [
                          "Current Stock ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "stock" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-right font-medium",
                    style: { color: "#999" },
                    children: "New Stock"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-right font-medium",
                    style: { color: "#999" },
                    children: "Reorder At"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-center font-medium",
                    style: { color: "#999" },
                    children: "Status"
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((p, i) => {
            const key = p.id.toString();
            const row = getRow(p);
            const isLow = lowStockIds.has(key);
            const isOut = p.stock === 0n;
            const isSelected = selected.has(key);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `inventory.stock.item.${i + 1}`,
                style: {
                  background: isSelected ? "rgba(201,168,76,0.06)" : isLow ? "rgba(234,179,8,0.04)" : i % 2 === 0 ? "#161616" : "#111111",
                  borderBottom: "1px solid #1e1e1e",
                  borderLeft: isLow ? "2px solid rgba(234,179,8,0.5)" : "2px solid transparent"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => toggleRow(key),
                      "data-ocid": `inventory.stock.checkbox.${i + 1}`,
                      children: isSelected ? /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 15, style: { color: "#c9a84c" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { size: 15, style: { color: "#444" } })
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-xs truncate font-medium text-white", children: p.name }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: p.category }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-mono font-semibold",
                      style: {
                        color: isOut ? "#f87171" : isLow ? "#facc15" : "#4ade80"
                      },
                      children: p.stock.toString()
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: "0",
                      value: row.newStock,
                      onChange: (e) => updateRow(p.id, "newStock", e.target.value),
                      "data-ocid": `inventory.stock.new_stock_input.${i + 1}`,
                      className: "h-7 w-24 text-right text-sm",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto"
                      }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: "0",
                      value: row.threshold,
                      onChange: (e) => updateRow(p.id, "threshold", e.target.value),
                      "data-ocid": `inventory.stock.threshold_input.${i + 1}`,
                      className: "h-7 w-24 text-right text-sm",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto"
                      }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-center", children: isOut ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      style: {
                        background: "rgba(239,68,68,0.12)",
                        color: "#f87171",
                        border: "1px solid rgba(239,68,68,0.2)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 11, className: "mr-1" }),
                        "Out of Stock"
                      ]
                    }
                  ) : isLow ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      style: {
                        background: "rgba(234,179,8,0.12)",
                        color: "#facc15",
                        border: "1px solid rgba(234,179,8,0.2)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 11, className: "mr-1" }),
                        "Low Stock"
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      style: {
                        background: "rgba(74,222,128,0.1)",
                        color: "#4ade80",
                        border: "1px solid rgba(74,222,128,0.15)"
                      },
                      children: "In Stock"
                    }
                  ) })
                ]
              },
              key
            );
          }) })
        ] })
      }
    )
  ] });
}
function PriceTab({
  products,
  isLoading
}) {
  const [rows, setRows] = reactExports.useState(() => /* @__PURE__ */ new Map());
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Set());
  const [sortKey, setSortKey] = reactExports.useState("name");
  const [sortAsc, setSortAsc] = reactExports.useState(true);
  const bulkPrices = useAdminBulkUpdatePrices();
  const getRow = (p) => {
    var _a;
    const key = p.id.toString();
    return rows.get(key) ?? {
      price: p.price.toString(),
      originalPrice: ((_a = p.originalPrice) == null ? void 0 : _a.toString()) ?? ""
    };
  };
  const updateRow = (id, field, val) => {
    const key = id.toString();
    setRows((prev) => {
      const next = new Map(prev);
      const existing = next.get(key) ?? { price: "0", originalPrice: "" };
      next.set(key, { ...existing, [field]: val });
      return next;
    });
  };
  const sorted = reactExports.useMemo(() => {
    const list = [...products];
    list.sort((a, b) => {
      if (sortKey === "name") {
        return sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      return sortAsc ? Number(a.price) - Number(b.price) : Number(b.price) - Number(a.price);
    });
    return list;
  }, [products, sortKey, sortAsc]);
  const toggleSort = (key) => {
    if (sortKey === key) setSortAsc((p) => !p);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };
  const toggleAll = () => {
    if (selected.size === sorted.length) setSelected(/* @__PURE__ */ new Set());
    else setSelected(new Set(sorted.map((p) => p.id.toString())));
  };
  const toggleRow = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const handleBulkUpdate = async () => {
    const updates = [];
    for (const id of selected) {
      const p = products.find((x) => x.id.toString() === id);
      if (!p) continue;
      const row = getRow(p);
      const price = Number.parseInt(row.price, 10);
      const orig = row.originalPrice ? Number.parseInt(row.originalPrice, 10) : null;
      if (!Number.isNaN(price) && price >= 0) {
        updates.push({
          productId: p.id,
          price: BigInt(price),
          originalPrice: orig !== null && !Number.isNaN(orig) ? BigInt(orig) : void 0
        });
      }
    }
    try {
      await bulkPrices.mutateAsync(updates);
      ue.success(`Updated prices for ${updates.length} product(s)`);
      setSelected(/* @__PURE__ */ new Set());
    } catch {
      ue.error("Failed to update prices");
    }
  };
  const SortIcon = ({ col }) => sortKey === col ? sortAsc ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 }) : null;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["sp1", "sp2", "sp3", "sp4", "sp5", "sp6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "h-12 w-full rounded",
        style: { background: "#1a1a1a" }
      },
      k
    )) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "#666" }, children: selected.size > 0 ? `${selected.size} selected` : `${sorted.length} products` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          disabled: selected.size === 0 || bulkPrices.isPending,
          onClick: handleBulkUpdate,
          "data-ocid": "inventory.price.bulk_update_button",
          style: {
            background: selected.size > 0 ? "#c9a84c" : "#2a2a2a",
            color: selected.size > 0 ? "#000" : "#555",
            border: "none"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14, className: "mr-1.5" }),
            "Update Prices"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "overflow-x-auto rounded-xl",
        style: { border: "1px solid #2a2a2a" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              style: {
                background: "#1a1a1a",
                borderBottom: "1px solid #2a2a2a"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10 px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: toggleAll,
                    "data-ocid": "inventory.price.select_all",
                    className: "text-white",
                    children: selected.size === sorted.length && sorted.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 15, style: { color: "#c9a84c" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { size: 15, style: { color: "#555" } })
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-left font-medium",
                    style: { color: "#999" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => toggleSort("name"),
                        onKeyDown: (e) => {
                          if (e.key === "Enter") toggleSort("name");
                        },
                        className: "flex items-center gap-1 cursor-pointer",
                        children: [
                          "Product ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "name" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-left font-medium",
                    style: { color: "#999" },
                    children: "Category"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-right font-medium",
                    style: { color: "#999" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => toggleSort("price"),
                        onKeyDown: (e) => {
                          if (e.key === "Enter") toggleSort("price");
                        },
                        className: "flex items-center justify-end gap-1 cursor-pointer w-full",
                        children: [
                          "Current Price ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { col: "price" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-right font-medium",
                    style: { color: "#999" },
                    children: "New Price (₹)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-right font-medium",
                    style: { color: "#999" },
                    children: "Original (₹)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-3 py-3 text-center font-medium",
                    style: { color: "#999" },
                    children: "Discount"
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((p, i) => {
            const key = p.id.toString();
            const row = getRow(p);
            const isSelected = selected.has(key);
            const priceVal = Number.parseInt(row.price, 10) || 0;
            const origVal = row.originalPrice ? Number.parseInt(row.originalPrice, 10) : null;
            const disc = origVal && origVal > priceVal ? Math.round((origVal - priceVal) / origVal * 100) : null;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `inventory.price.item.${i + 1}`,
                style: {
                  background: isSelected ? "rgba(201,168,76,0.06)" : i % 2 === 0 ? "#161616" : "#111111",
                  borderBottom: "1px solid #1e1e1e"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => toggleRow(key),
                      "data-ocid": `inventory.price.checkbox.${i + 1}`,
                      children: isSelected ? /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 15, style: { color: "#c9a84c" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { size: 15, style: { color: "#444" } })
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-xs truncate font-medium text-white", children: p.name }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: p.category }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", style: { color: "#c9a84c" }, children: fmt(p.price) }),
                    p.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "ml-1 text-xs line-through",
                        style: { color: "#555" },
                        children: fmt(p.originalPrice)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: "0",
                      value: row.price,
                      onChange: (e) => updateRow(p.id, "price", e.target.value),
                      "data-ocid": `inventory.price.price_input.${i + 1}`,
                      className: "h-7 w-28 text-right text-sm",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto"
                      }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: "0",
                      placeholder: "—",
                      value: row.originalPrice,
                      onChange: (e) => updateRow(p.id, "originalPrice", e.target.value),
                      "data-ocid": `inventory.price.original_input.${i + 1}`,
                      className: "h-7 w-28 text-right text-sm",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto"
                      }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-center", children: disc ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      style: {
                        background: "rgba(74,222,128,0.1)",
                        color: "#4ade80",
                        border: "1px solid rgba(74,222,128,0.15)"
                      },
                      children: [
                        "-",
                        disc,
                        "%"
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#444" }, children: "—" }) })
                ]
              },
              key
            );
          }) })
        ] })
      }
    )
  ] });
}
function InventoryPage() {
  const [tab, setTab] = reactExports.useState("stock");
  const { data: products = [], isLoading } = useAdminProducts();
  const { data: lowStock = [] } = useAdminLowStock();
  const lowStockIds = reactExports.useMemo(
    () => new Set(lowStock.map((p) => p.id.toString())),
    [lowStock]
  );
  const TABS = [
    { key: "stock", label: "Stock Management" },
    { key: "price", label: "Price Management" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    AdminLayout,
    {
      title: "Inventory",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "text-xs px-2 py-1 rounded",
            style: {
              background: "#1a1a1a",
              color: "#888",
              border: "1px solid #2a2a2a"
            },
            children: [
              products.length,
              " products"
            ]
          }
        ),
        lowStock.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "flex items-center gap-1 text-xs px-2 py-1 rounded font-medium",
            style: {
              background: "rgba(234,179,8,0.12)",
              color: "#facc15",
              border: "1px solid rgba(234,179,8,0.25)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 12 }),
              lowStock.length,
              " low stock"
            ]
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LowStockAlert, { count: lowStock.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "mb-5 flex gap-1 rounded-lg p-1",
            style: {
              background: "#1a1a1a",
              border: "1px solid #2a2a2a",
              width: "fit-content"
            },
            children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setTab(t.key),
                "data-ocid": `inventory.${t.key}.tab`,
                className: "rounded px-4 py-1.5 text-sm font-medium transition-colors",
                style: {
                  background: tab === t.key ? "#c9a84c" : "transparent",
                  color: tab === t.key ? "#000" : "#888"
                },
                children: t.label
              },
              t.key
            ))
          }
        ),
        tab === "stock" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          StockTab,
          {
            products,
            lowStockIds,
            isLoading
          }
        ),
        tab === "price" && /* @__PURE__ */ jsxRuntimeExports.jsx(PriceTab, { products, isLoading })
      ]
    }
  );
}
export {
  InventoryPage as default
};
