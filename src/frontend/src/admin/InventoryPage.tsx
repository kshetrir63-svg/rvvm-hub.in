import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Save,
  Square,
  XCircle,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Skeleton } from "../components/ui/skeleton";
import AdminLayout from "./AdminLayout";
import {
  useAdminBulkUpdatePrices,
  useAdminBulkUpdateStock,
  useAdminLowStock,
  useAdminProducts,
} from "./hooks";
import type { PriceUpdate, Product, StockUpdate } from "./types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: bigint) {
  return `₹${Number(n).toLocaleString("en-IN")}`;
}

// ─── Reorder threshold hook ───────────────────────────────────────────────────

function useAdminSetReorderThreshold() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<void, Error, { productId: bigint; threshold: bigint }>({
    mutationFn: async ({ productId, threshold }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminSetReorderThreshold(productId, threshold);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["admin", "lowstock"] });
    },
  });
}

// ─── Low-stock alert banner ───────────────────────────────────────────────────

function LowStockAlert({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <div
      data-ocid="inventory.low_stock_alert"
      className="mb-4 flex items-center gap-3 rounded-lg px-4 py-3"
      style={{
        background: "rgba(234,179,8,0.1)",
        border: "1px solid rgba(234,179,8,0.3)",
      }}
    >
      <AlertTriangle size={16} style={{ color: "#facc15", flexShrink: 0 }} />
      <p className="text-sm font-medium" style={{ color: "#facc15" }}>
        {count} product{count !== 1 ? "s" : ""} below reorder threshold —
        restock soon
      </p>
    </div>
  );
}

// ─── Stock Management Tab ────────────────────────────────────────────────────

interface StockRow {
  id: bigint;
  name: string;
  category: string;
  stock: bigint;
  newStock: string;
  threshold: string;
}

function StockTab({
  products,
  lowStockIds,
  isLoading,
}: {
  products: Product[];
  lowStockIds: Set<string>;
  isLoading: boolean;
}) {
  const [rows, setRows] = useState<Map<string, StockRow>>(() => new Map());
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey] = useState<"name" | "stock">("stock");
  const [sortAsc, setSortAsc] = useState(true);

  const bulkStock = useAdminBulkUpdateStock();
  const setThreshold = useAdminSetReorderThreshold();

  const getRow = useCallback(
    (p: Product): StockRow => {
      const key = p.id.toString();
      return (
        rows.get(key) ?? {
          id: p.id,
          name: p.name,
          category: p.category,
          stock: p.stock,
          newStock: p.stock.toString(),
          threshold: "10",
        }
      );
    },
    [rows],
  );

  const updateRow = (
    id: bigint,
    field: "newStock" | "threshold",
    val: string,
  ) => {
    const key = id.toString();
    setRows((prev) => {
      const next = new Map(prev);
      const existing = next.get(key) ?? {
        id,
        name: "",
        category: "",
        stock: 0n,
        newStock: "0",
        threshold: "10",
      };
      next.set(key, { ...existing, [field]: val });
      return next;
    });
  };

  const sorted = useMemo(() => {
    const list = [...products];
    list.sort((a, b) => {
      if (sortKey === "name") {
        return sortAsc
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
      return sortAsc
        ? Number(a.stock) - Number(b.stock)
        : Number(b.stock) - Number(a.stock);
    });
    return list;
  }, [products, sortKey, sortAsc]);

  const toggleSort = (key: "name" | "stock") => {
    if (sortKey === key) setSortAsc((p) => !p);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const toggleAll = () => {
    if (selected.size === sorted.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(sorted.map((p) => p.id.toString())));
    }
  };

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBulkUpdate = async () => {
    const updates: StockUpdate[] = [];
    const thresholdUpdates: Array<{ productId: bigint; threshold: bigint }> =
      [];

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
      toast.success(`Updated ${updates.length} product(s)`);
      setSelected(new Set());
    } catch {
      toast.error("Failed to update stock");
    }
  };

  const SortIcon = ({ col }: { col: "name" | "stock" }) =>
    sortKey === col ? (
      sortAsc ? (
        <ChevronUp size={12} />
      ) : (
        <ChevronDown size={12} />
      )
    ) : null;

  if (isLoading) {
    return (
      <div className="space-y-2">
        {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => (
          <Skeleton
            key={k}
            className="h-12 w-full rounded"
            style={{ background: "#1a1a1a" }}
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm" style={{ color: "#666" }}>
          {selected.size > 0
            ? `${selected.size} selected`
            : `${sorted.length} products`}
        </p>
        <Button
          size="sm"
          disabled={selected.size === 0 || bulkStock.isPending}
          onClick={handleBulkUpdate}
          data-ocid="inventory.stock.bulk_update_button"
          style={{
            background: selected.size > 0 ? "#c9a84c" : "#2a2a2a",
            color: selected.size > 0 ? "#000" : "#555",
            border: "none",
          }}
        >
          <Save size={14} className="mr-1.5" />
          Update Selected
        </Button>
      </div>

      {/* Table */}
      <div
        className="overflow-x-auto rounded-xl"
        style={{ border: "1px solid #2a2a2a" }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr
              style={{
                background: "#1a1a1a",
                borderBottom: "1px solid #2a2a2a",
              }}
            >
              <th className="w-10 px-3 py-3">
                <button
                  type="button"
                  onClick={toggleAll}
                  data-ocid="inventory.stock.select_all"
                  className="text-white"
                >
                  {selected.size === sorted.length && sorted.length > 0 ? (
                    <CheckSquare size={15} style={{ color: "#c9a84c" }} />
                  ) : (
                    <Square size={15} style={{ color: "#555" }} />
                  )}
                </button>
              </th>
              <th
                className="px-3 py-3 text-left font-medium"
                style={{ color: "#999" }}
              >
                <button
                  type="button"
                  onClick={() => toggleSort("name")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") toggleSort("name");
                  }}
                  className="flex items-center gap-1 cursor-pointer"
                >
                  Product <SortIcon col="name" />
                </button>
              </th>
              <th
                className="px-3 py-3 text-left font-medium"
                style={{ color: "#999" }}
              >
                Category
              </th>
              <th
                className="px-3 py-3 text-right font-medium"
                style={{ color: "#999" }}
              >
                <button
                  type="button"
                  onClick={() => toggleSort("stock")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") toggleSort("stock");
                  }}
                  className="flex items-center justify-end gap-1 cursor-pointer w-full"
                >
                  Current Stock <SortIcon col="stock" />
                </button>
              </th>
              <th
                className="px-3 py-3 text-right font-medium"
                style={{ color: "#999" }}
              >
                New Stock
              </th>
              <th
                className="px-3 py-3 text-right font-medium"
                style={{ color: "#999" }}
              >
                Reorder At
              </th>
              <th
                className="px-3 py-3 text-center font-medium"
                style={{ color: "#999" }}
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((p, i) => {
              const key = p.id.toString();
              const row = getRow(p);
              const isLow = lowStockIds.has(key);
              const isOut = p.stock === 0n;
              const isSelected = selected.has(key);

              return (
                <tr
                  key={key}
                  data-ocid={`inventory.stock.item.${i + 1}`}
                  style={{
                    background: isSelected
                      ? "rgba(201,168,76,0.06)"
                      : isLow
                        ? "rgba(234,179,8,0.04)"
                        : i % 2 === 0
                          ? "#161616"
                          : "#111111",
                    borderBottom: "1px solid #1e1e1e",
                    borderLeft: isLow
                      ? "2px solid rgba(234,179,8,0.5)"
                      : "2px solid transparent",
                  }}
                >
                  <td className="px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleRow(key)}
                      data-ocid={`inventory.stock.checkbox.${i + 1}`}
                    >
                      {isSelected ? (
                        <CheckSquare size={15} style={{ color: "#c9a84c" }} />
                      ) : (
                        <Square size={15} style={{ color: "#444" }} />
                      )}
                    </button>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="max-w-xs truncate font-medium text-white">
                      {p.name}
                    </p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span style={{ color: "#888" }}>{p.category}</span>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <span
                      className="font-mono font-semibold"
                      style={{
                        color: isOut
                          ? "#f87171"
                          : isLow
                            ? "#facc15"
                            : "#4ade80",
                      }}
                    >
                      {p.stock.toString()}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Input
                      type="number"
                      min="0"
                      value={row.newStock}
                      onChange={(e) =>
                        updateRow(p.id, "newStock", e.target.value)
                      }
                      data-ocid={`inventory.stock.new_stock_input.${i + 1}`}
                      className="h-7 w-24 text-right text-sm"
                      style={{
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto",
                      }}
                    />
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Input
                      type="number"
                      min="0"
                      value={row.threshold}
                      onChange={(e) =>
                        updateRow(p.id, "threshold", e.target.value)
                      }
                      data-ocid={`inventory.stock.threshold_input.${i + 1}`}
                      className="h-7 w-24 text-right text-sm"
                      style={{
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto",
                      }}
                    />
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    {isOut ? (
                      <Badge
                        style={{
                          background: "rgba(239,68,68,0.12)",
                          color: "#f87171",
                          border: "1px solid rgba(239,68,68,0.2)",
                        }}
                      >
                        <XCircle size={11} className="mr-1" />
                        Out of Stock
                      </Badge>
                    ) : isLow ? (
                      <Badge
                        style={{
                          background: "rgba(234,179,8,0.12)",
                          color: "#facc15",
                          border: "1px solid rgba(234,179,8,0.2)",
                        }}
                      >
                        <AlertTriangle size={11} className="mr-1" />
                        Low Stock
                      </Badge>
                    ) : (
                      <Badge
                        style={{
                          background: "rgba(74,222,128,0.1)",
                          color: "#4ade80",
                          border: "1px solid rgba(74,222,128,0.15)",
                        }}
                      >
                        In Stock
                      </Badge>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Price Management Tab ────────────────────────────────────────────────────

interface PriceRow {
  price: string;
  originalPrice: string;
}

function PriceTab({
  products,
  isLoading,
}: {
  products: Product[];
  isLoading: boolean;
}) {
  const [rows, setRows] = useState<Map<string, PriceRow>>(() => new Map());
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [sortKey, setSortKey] = useState<"name" | "price">("name");
  const [sortAsc, setSortAsc] = useState(true);
  const bulkPrices = useAdminBulkUpdatePrices();

  const getRow = (p: Product): PriceRow => {
    const key = p.id.toString();
    return (
      rows.get(key) ?? {
        price: p.price.toString(),
        originalPrice: p.originalPrice?.toString() ?? "",
      }
    );
  };

  const updateRow = (id: bigint, field: keyof PriceRow, val: string) => {
    const key = id.toString();
    setRows((prev) => {
      const next = new Map(prev);
      const existing = next.get(key) ?? { price: "0", originalPrice: "" };
      next.set(key, { ...existing, [field]: val });
      return next;
    });
  };

  const sorted = useMemo(() => {
    const list = [...products];
    list.sort((a, b) => {
      if (sortKey === "name") {
        return sortAsc
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
      return sortAsc
        ? Number(a.price) - Number(b.price)
        : Number(b.price) - Number(a.price);
    });
    return list;
  }, [products, sortKey, sortAsc]);

  const toggleSort = (key: "name" | "price") => {
    if (sortKey === key) setSortAsc((p) => !p);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const toggleAll = () => {
    if (selected.size === sorted.length) setSelected(new Set());
    else setSelected(new Set(sorted.map((p) => p.id.toString())));
  };

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBulkUpdate = async () => {
    const updates: PriceUpdate[] = [];
    for (const id of selected) {
      const p = products.find((x) => x.id.toString() === id);
      if (!p) continue;
      const row = getRow(p);
      const price = Number.parseInt(row.price, 10);
      const orig = row.originalPrice
        ? Number.parseInt(row.originalPrice, 10)
        : null;
      if (!Number.isNaN(price) && price >= 0) {
        updates.push({
          productId: p.id,
          price: BigInt(price),
          originalPrice:
            orig !== null && !Number.isNaN(orig) ? BigInt(orig) : undefined,
        });
      }
    }
    try {
      await bulkPrices.mutateAsync(updates);
      toast.success(`Updated prices for ${updates.length} product(s)`);
      setSelected(new Set());
    } catch {
      toast.error("Failed to update prices");
    }
  };

  const SortIcon = ({ col }: { col: "name" | "price" }) =>
    sortKey === col ? (
      sortAsc ? (
        <ChevronUp size={12} />
      ) : (
        <ChevronDown size={12} />
      )
    ) : null;

  if (isLoading) {
    return (
      <div className="space-y-2">
        {["sp1", "sp2", "sp3", "sp4", "sp5", "sp6"].map((k) => (
          <Skeleton
            key={k}
            className="h-12 w-full rounded"
            style={{ background: "#1a1a1a" }}
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm" style={{ color: "#666" }}>
          {selected.size > 0
            ? `${selected.size} selected`
            : `${sorted.length} products`}
        </p>
        <Button
          size="sm"
          disabled={selected.size === 0 || bulkPrices.isPending}
          onClick={handleBulkUpdate}
          data-ocid="inventory.price.bulk_update_button"
          style={{
            background: selected.size > 0 ? "#c9a84c" : "#2a2a2a",
            color: selected.size > 0 ? "#000" : "#555",
            border: "none",
          }}
        >
          <Save size={14} className="mr-1.5" />
          Update Prices
        </Button>
      </div>

      <div
        className="overflow-x-auto rounded-xl"
        style={{ border: "1px solid #2a2a2a" }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr
              style={{
                background: "#1a1a1a",
                borderBottom: "1px solid #2a2a2a",
              }}
            >
              <th className="w-10 px-3 py-3">
                <button
                  type="button"
                  onClick={toggleAll}
                  data-ocid="inventory.price.select_all"
                  className="text-white"
                >
                  {selected.size === sorted.length && sorted.length > 0 ? (
                    <CheckSquare size={15} style={{ color: "#c9a84c" }} />
                  ) : (
                    <Square size={15} style={{ color: "#555" }} />
                  )}
                </button>
              </th>
              <th
                className="px-3 py-3 text-left font-medium"
                style={{ color: "#999" }}
              >
                <button
                  type="button"
                  onClick={() => toggleSort("name")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") toggleSort("name");
                  }}
                  className="flex items-center gap-1 cursor-pointer"
                >
                  Product <SortIcon col="name" />
                </button>
              </th>
              <th
                className="px-3 py-3 text-left font-medium"
                style={{ color: "#999" }}
              >
                Category
              </th>
              <th
                className="px-3 py-3 text-right font-medium"
                style={{ color: "#999" }}
              >
                <button
                  type="button"
                  onClick={() => toggleSort("price")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") toggleSort("price");
                  }}
                  className="flex items-center justify-end gap-1 cursor-pointer w-full"
                >
                  Current Price <SortIcon col="price" />
                </button>
              </th>
              <th
                className="px-3 py-3 text-right font-medium"
                style={{ color: "#999" }}
              >
                New Price (₹)
              </th>
              <th
                className="px-3 py-3 text-right font-medium"
                style={{ color: "#999" }}
              >
                Original (₹)
              </th>
              <th
                className="px-3 py-3 text-center font-medium"
                style={{ color: "#999" }}
              >
                Discount
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((p, i) => {
              const key = p.id.toString();
              const row = getRow(p);
              const isSelected = selected.has(key);
              const priceVal = Number.parseInt(row.price, 10) || 0;
              const origVal = row.originalPrice
                ? Number.parseInt(row.originalPrice, 10)
                : null;
              const disc =
                origVal && origVal > priceVal
                  ? Math.round(((origVal - priceVal) / origVal) * 100)
                  : null;

              return (
                <tr
                  key={key}
                  data-ocid={`inventory.price.item.${i + 1}`}
                  style={{
                    background: isSelected
                      ? "rgba(201,168,76,0.06)"
                      : i % 2 === 0
                        ? "#161616"
                        : "#111111",
                    borderBottom: "1px solid #1e1e1e",
                  }}
                >
                  <td className="px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleRow(key)}
                      data-ocid={`inventory.price.checkbox.${i + 1}`}
                    >
                      {isSelected ? (
                        <CheckSquare size={15} style={{ color: "#c9a84c" }} />
                      ) : (
                        <Square size={15} style={{ color: "#444" }} />
                      )}
                    </button>
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="max-w-xs truncate font-medium text-white">
                      {p.name}
                    </p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span style={{ color: "#888" }}>{p.category}</span>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <span className="font-mono" style={{ color: "#c9a84c" }}>
                      {fmt(p.price)}
                    </span>
                    {p.originalPrice && (
                      <span
                        className="ml-1 text-xs line-through"
                        style={{ color: "#555" }}
                      >
                        {fmt(p.originalPrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Input
                      type="number"
                      min="0"
                      value={row.price}
                      onChange={(e) => updateRow(p.id, "price", e.target.value)}
                      data-ocid={`inventory.price.price_input.${i + 1}`}
                      className="h-7 w-28 text-right text-sm"
                      style={{
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto",
                      }}
                    />
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <Input
                      type="number"
                      min="0"
                      placeholder="—"
                      value={row.originalPrice}
                      onChange={(e) =>
                        updateRow(p.id, "originalPrice", e.target.value)
                      }
                      data-ocid={`inventory.price.original_input.${i + 1}`}
                      className="h-7 w-28 text-right text-sm"
                      style={{
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff",
                        marginLeft: "auto",
                      }}
                    />
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    {disc ? (
                      <Badge
                        style={{
                          background: "rgba(74,222,128,0.1)",
                          color: "#4ade80",
                          border: "1px solid rgba(74,222,128,0.15)",
                        }}
                      >
                        -{disc}%
                      </Badge>
                    ) : (
                      <span style={{ color: "#444" }}>—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

type TabKey = "stock" | "price";

export default function InventoryPage() {
  const [tab, setTab] = useState<TabKey>("stock");
  const { data: products = [], isLoading } = useAdminProducts();
  const { data: lowStock = [] } = useAdminLowStock();
  const lowStockIds = useMemo(
    () => new Set(lowStock.map((p) => p.id.toString())),
    [lowStock],
  );

  const TABS: { key: TabKey; label: string }[] = [
    { key: "stock", label: "Stock Management" },
    { key: "price", label: "Price Management" },
  ];

  return (
    <AdminLayout
      title="Inventory"
      actions={
        <div className="flex items-center gap-1.5">
          <span
            className="text-xs px-2 py-1 rounded"
            style={{
              background: "#1a1a1a",
              color: "#888",
              border: "1px solid #2a2a2a",
            }}
          >
            {products.length} products
          </span>
          {lowStock.length > 0 && (
            <span
              className="flex items-center gap-1 text-xs px-2 py-1 rounded font-medium"
              style={{
                background: "rgba(234,179,8,0.12)",
                color: "#facc15",
                border: "1px solid rgba(234,179,8,0.25)",
              }}
            >
              <AlertTriangle size={12} />
              {lowStock.length} low stock
            </span>
          )}
        </div>
      }
    >
      <LowStockAlert count={lowStock.length} />

      {/* Tab bar */}
      <div
        className="mb-5 flex gap-1 rounded-lg p-1"
        style={{
          background: "#1a1a1a",
          border: "1px solid #2a2a2a",
          width: "fit-content",
        }}
      >
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            data-ocid={`inventory.${t.key}.tab`}
            className="rounded px-4 py-1.5 text-sm font-medium transition-colors"
            style={{
              background: tab === t.key ? "#c9a84c" : "transparent",
              color: tab === t.key ? "#000" : "#888",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "stock" && (
        <StockTab
          products={products}
          lowStockIds={lowStockIds}
          isLoading={isLoading}
        />
      )}
      {tab === "price" && (
        <PriceTab products={products} isLoading={isLoading} />
      )}
    </AdminLayout>
  );
}
