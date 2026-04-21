import {
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Edit2,
  Package,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Skeleton } from "../components/ui/skeleton";
import AdminLayout from "./AdminLayout";
import ProductFormModal from "./components/ProductFormModal";
import {
  useAdminBulkUpdatePrices,
  useAdminBulkUpdateStock,
  useAdminCategories,
  useAdminDeleteProduct,
  useAdminProducts,
} from "./hooks";
import type { Product } from "./types";

// ─── Inline edit cell ─────────────────────────────────────────────────────────

function InlineEditCell({
  value,
  prefix,
  onSave,
  ocid,
}: {
  value: string;
  prefix?: string;
  onSave: (v: string) => void;
  ocid: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commit = () => {
    if (draft.trim() && draft !== value) onSave(draft.trim());
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="number"
        min="0"
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value);
        }}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") setEditing(false);
        }}
        data-ocid={ocid}
        style={{
          background: "#1a1a1a",
          border: "1px solid #c9a84c",
          color: "#ffffff",
          borderRadius: 4,
          padding: "2px 6px",
          width: 90,
          fontSize: 13,
        }}
      />
    );
  }

  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={() => {
        setEditing(true);
        setDraft(value);
      }}
      title="Click to edit"
      style={{
        background: "transparent",
        border: "none",
        color: "#e5e5e5",
        fontSize: 13,
        cursor: "text",
        padding: "2px 4px",
        borderRadius: 3,
        textAlign: "right",
        whiteSpace: "nowrap",
      }}
      className="hover:bg-white/5 transition-colors"
    >
      {prefix}
      {value}
      <span style={{ color: "#555", fontSize: 10, marginLeft: 3 }}>✎</span>
    </button>
  );
}

// ─── Sort icon helper ─────────────────────────────────────────────────────────

type SortField = "name" | "price" | "stock" | "category";
type SortDir = "asc" | "desc";

function SortIcon({
  field,
  current,
  dir,
}: { field: SortField; current: SortField; dir: SortDir }) {
  if (field !== current)
    return <ChevronsUpDown size={12} style={{ color: "#555" }} />;
  return dir === "asc" ? (
    <ChevronUp size={12} style={{ color: "#c9a84c" }} />
  ) : (
    <ChevronDown size={12} style={{ color: "#c9a84c" }} />
  );
}

// ─── Badge helper ─────────────────────────────────────────────────────────────

const GOLD = "#c9a84c";

function TagBadge({ label, active }: { label: string; active: boolean }) {
  if (!active) return null;
  return (
    <span
      style={{
        background: "rgba(201,168,76,0.15)",
        color: GOLD,
        border: "1px solid rgba(201,168,76,0.35)",
        borderRadius: 4,
        fontSize: 10,
        padding: "1px 5px",
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export default function ProductsPage() {
  const { data: products = [], isLoading } = useAdminProducts();
  const { data: categories = [] } = useAdminCategories();
  const deleteProduct = useAdminDeleteProduct();
  const bulkUpdateStock = useAdminBulkUpdateStock();
  const bulkUpdatePrices = useAdminBulkUpdatePrices();

  // State
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [selected, setSelected] = useState<Set<bigint>>(new Set());
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [modalProduct, setModalProduct] = useState<Product | null | "new">(
    null,
  );
  const [bulkAction, setBulkAction] = useState<"stock" | "price" | null>(null);
  const [bulkValue, setBulkValue] = useState("");

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  // Filter + sort
  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (categoryFilter !== "all") {
      list = list.filter((p) => p.category === categoryFilter);
    }
    list.sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = a.name.localeCompare(b.name);
      else if (sortField === "price") cmp = Number(a.price) - Number(b.price);
      else if (sortField === "stock") cmp = Number(a.stock) - Number(b.stock);
      else if (sortField === "category")
        cmp = a.category.localeCompare(b.category);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [products, search, categoryFilter, sortField, sortDir]);

  const allSelected =
    filtered.length > 0 && filtered.every((p) => selected.has(p.id));
  const someSelected = selected.size > 0;

  const toggleAll = () => {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(filtered.map((p) => p.id)));
  };

  const toggleRow = useCallback((id: bigint) => {
    setSelected((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  }, []);

  const handleInlineStock = (product: Product, rawVal: string) => {
    const val = BigInt(Math.max(0, Number.parseInt(rawVal, 10) || 0));
    bulkUpdateStock.mutate([{ productId: product.id, stock: val }], {
      onSuccess: () => toast.success(`Stock updated for "${product.name}"`),
      onError: () => toast.error("Failed to update stock"),
    });
  };

  const handleInlinePrice = (product: Product, rawVal: string) => {
    const val = BigInt(Math.max(0, Number.parseInt(rawVal, 10) || 0));
    bulkUpdatePrices.mutate(
      [
        {
          productId: product.id,
          price: val,
          originalPrice: product.originalPrice,
        },
      ],
      {
        onSuccess: () => toast.success(`Price updated for "${product.name}"`),
        onError: () => toast.error("Failed to update price"),
      },
    );
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteProduct.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success(`"${deleteTarget.name}" deleted`);
        setDeleteTarget(null);
      },
      onError: () => toast.error("Failed to delete product"),
    });
  };

  const handleBulkApply = () => {
    if (!bulkAction || !bulkValue) return;
    const val = BigInt(Math.max(0, Number.parseInt(bulkValue, 10) || 0));
    const ids = Array.from(selected);
    if (bulkAction === "stock") {
      bulkUpdateStock.mutate(
        ids.map((id) => ({ productId: id, stock: val })),
        {
          onSuccess: () => {
            toast.success(`Stock updated for ${ids.length} products`);
            setBulkAction(null);
            setBulkValue("");
          },
          onError: () => toast.error("Bulk stock update failed"),
        },
      );
    } else {
      const productMap = new Map(products.map((p) => [p.id, p]));
      bulkUpdatePrices.mutate(
        ids.map((id) => ({
          productId: id,
          price: val,
          originalPrice: productMap.get(id)?.originalPrice,
        })),
        {
          onSuccess: () => {
            toast.success(`Price updated for ${ids.length} products`);
            setBulkAction(null);
            setBulkValue("");
          },
          onError: () => toast.error("Bulk price update failed"),
        },
      );
    }
  };

  const thStyle: React.CSSProperties = {
    padding: "8px 12px",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.08em",
    color: "#808080",
    textTransform: "uppercase",
    borderBottom: "1px solid #2a2a2a",
    whiteSpace: "nowrap",
    background: "#0f0f0f",
  };

  const tdStyle: React.CSSProperties = {
    padding: "8px 12px",
    fontSize: 13,
    color: "#e0e0e0",
    borderBottom: "1px solid #1e1e1e",
    verticalAlign: "middle",
  };

  return (
    <AdminLayout
      title="Products"
      actions={
        <Button
          data-ocid="products.add_button"
          onClick={() => {
            setModalProduct("new");
          }}
          size="sm"
          style={{
            background: GOLD,
            color: "#111",
            fontWeight: 700,
            border: "none",
          }}
        >
          <Plus size={15} className="mr-1" />
          Add Product
        </Button>
      }
    >
      {/* ── Toolbar ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search
            size={14}
            style={{
              color: "#555",
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />
          <Input
            data-ocid="products.search_input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            style={{
              paddingLeft: 30,
              background: "#1a1a1a",
              border: "1px solid #2a2a2a",
              color: "#e0e0e0",
              height: 34,
              fontSize: 13,
            }}
          />
        </div>

        <select
          data-ocid="products.category_filter.select"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
          }}
          style={{
            background: "#1a1a1a",
            border: "1px solid #2a2a2a",
            color: "#e0e0e0",
            borderRadius: 6,
            padding: "4px 10px",
            fontSize: 13,
            height: 34,
          }}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <span style={{ color: "#555", fontSize: 12 }}>
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* ── Bulk action bar ────────────────────────────────────────────────── */}
      {someSelected && (
        <div
          data-ocid="products.bulk_action.panel"
          style={{
            background: "rgba(201,168,76,0.08)",
            border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: 8,
            padding: "8px 14px",
            marginBottom: 12,
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <span style={{ color: GOLD, fontWeight: 700, fontSize: 13 }}>
            {selected.size} selected
          </span>
          <button
            type="button"
            onClick={() => {
              setBulkAction("stock");
              setBulkValue("");
            }}
            data-ocid="products.bulk_stock_button"
            style={{
              background: "#1e1e1e",
              border: "1px solid #333",
              color: "#e0e0e0",
              borderRadius: 5,
              padding: "3px 10px",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            Set Stock
          </button>
          <button
            type="button"
            onClick={() => {
              setBulkAction("price");
              setBulkValue("");
            }}
            data-ocid="products.bulk_price_button"
            style={{
              background: "#1e1e1e",
              border: "1px solid #333",
              color: "#e0e0e0",
              borderRadius: 5,
              padding: "3px 10px",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            Set Price
          </button>
          {bulkAction && (
            <>
              <input
                type="number"
                min="0"
                placeholder={
                  bulkAction === "stock" ? "New stock qty" : "New price (₹)"
                }
                value={bulkValue}
                onChange={(e) => {
                  setBulkValue(e.target.value);
                }}
                data-ocid="products.bulk_value.input"
                style={{
                  background: "#1a1a1a",
                  border: "1px solid #c9a84c",
                  color: "#fff",
                  borderRadius: 4,
                  padding: "3px 8px",
                  fontSize: 12,
                  width: 130,
                }}
              />
              <button
                type="button"
                onClick={handleBulkApply}
                data-ocid="products.bulk_apply.button"
                style={{
                  background: GOLD,
                  color: "#111",
                  fontWeight: 700,
                  borderRadius: 5,
                  padding: "3px 12px",
                  fontSize: 12,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Apply
              </button>
              <button
                type="button"
                onClick={() => {
                  setBulkAction(null);
                  setBulkValue("");
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#666",
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => {
              setSelected(new Set());
            }}
            style={{
              marginLeft: "auto",
              background: "transparent",
              border: "none",
              color: "#666",
              fontSize: 11,
              cursor: "pointer",
            }}
          >
            Clear selection
          </button>
        </div>
      )}

      {/* ── Table ──────────────────────────────────────────────────────────── */}
      <div
        style={{
          background: "#161616",
          border: "1px solid #2a2a2a",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...thStyle, width: 36 }}>
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={toggleAll}
                    data-ocid="products.select_all.checkbox"
                    style={{ borderColor: "#444" }}
                  />
                </th>
                <th style={{ ...thStyle, width: 56 }}>IMG</th>
                <th
                  style={{ ...thStyle, cursor: "pointer" }}
                  onClick={() => {
                    toggleSort("name");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") toggleSort("name");
                  }}
                >
                  <span
                    style={{ display: "flex", alignItems: "center", gap: 4 }}
                  >
                    NAME{" "}
                    <SortIcon field="name" current={sortField} dir={sortDir} />
                  </span>
                </th>
                <th
                  style={{ ...thStyle, cursor: "pointer" }}
                  onClick={() => {
                    toggleSort("category");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      toggleSort("category");
                  }}
                >
                  <span
                    style={{ display: "flex", alignItems: "center", gap: 4 }}
                  >
                    CATEGORY{" "}
                    <SortIcon
                      field="category"
                      current={sortField}
                      dir={sortDir}
                    />
                  </span>
                </th>
                <th
                  style={{ ...thStyle, cursor: "pointer", textAlign: "right" }}
                  onClick={() => {
                    toggleSort("price");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") toggleSort("price");
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      justifyContent: "flex-end",
                    }}
                  >
                    PRICE{" "}
                    <SortIcon field="price" current={sortField} dir={sortDir} />
                  </span>
                </th>
                <th style={{ ...thStyle, textAlign: "right" }}>MRP</th>
                <th
                  style={{ ...thStyle, cursor: "pointer", textAlign: "right" }}
                  onClick={() => {
                    toggleSort("stock");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") toggleSort("stock");
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      justifyContent: "flex-end",
                    }}
                  >
                    STOCK{" "}
                    <SortIcon field="stock" current={sortField} dir={sortDir} />
                  </span>
                </th>
                <th style={thStyle}>BADGES</th>
                <th style={{ ...thStyle, textAlign: "right" }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                ["r0", "r1", "r2", "r3", "r4", "r5"].map((rowKey) => (
                  <tr key={rowKey}>
                    {["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"].map(
                      (colKey) => (
                        <td key={colKey} style={tdStyle}>
                          <Skeleton
                            style={{
                              height: 16,
                              background: "#222",
                              borderRadius: 4,
                            }}
                          />
                        </td>
                      ),
                    )}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    style={{
                      ...tdStyle,
                      textAlign: "center",
                      padding: "48px 0",
                    }}
                  >
                    <div
                      data-ocid="products.empty_state"
                      style={{ color: "#444" }}
                    >
                      <Package
                        size={40}
                        style={{ margin: "0 auto 10px", opacity: 0.3 }}
                      />
                      <p style={{ fontSize: 14, color: "#555" }}>
                        No products found
                      </p>
                      {search && (
                        <p
                          style={{ fontSize: 12, color: "#444", marginTop: 4 }}
                        >
                          Try a different search term
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((product, idx) => {
                  const isSelected = selected.has(product.id);
                  const stockNum = Number(product.stock);
                  const stockColor =
                    stockNum === 0
                      ? "#ef4444"
                      : stockNum < 10
                        ? "#f59e0b"
                        : "#4ade80";

                  return (
                    <tr
                      key={String(product.id)}
                      data-ocid={`products.item.${idx + 1}`}
                      style={{
                        background: isSelected
                          ? "rgba(201,168,76,0.06)"
                          : "transparent",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSelected)
                          e.currentTarget.style.background =
                            "rgba(255,255,255,0.03)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = isSelected
                          ? "rgba(201,168,76,0.06)"
                          : "transparent";
                      }}
                    >
                      <td style={tdStyle}>
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => {
                            toggleRow(product.id);
                          }}
                          data-ocid={`products.checkbox.${idx + 1}`}
                          style={{ borderColor: "#444" }}
                        />
                      </td>
                      <td style={tdStyle}>
                        {product.images[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            style={{
                              width: 40,
                              height: 40,
                              objectFit: "cover",
                              borderRadius: 4,
                              border: "1px solid #2a2a2a",
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: 40,
                              height: 40,
                              background: "#1e1e1e",
                              borderRadius: 4,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Package size={16} style={{ color: "#444" }} />
                          </div>
                        )}
                      </td>
                      <td style={{ ...tdStyle, maxWidth: 220 }}>
                        <p
                          style={{
                            fontWeight: 600,
                            color: "#f0f0f0",
                            fontSize: 13,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {product.name}
                        </p>
                        {product.subcategory && (
                          <p
                            style={{
                              fontSize: 11,
                              color: "#555",
                              marginTop: 1,
                            }}
                          >
                            {product.subcategory}
                          </p>
                        )}
                      </td>
                      <td style={tdStyle}>
                        <span
                          style={{
                            background: "#1e1e1e",
                            color: "#a0a0a0",
                            fontSize: 11,
                            padding: "2px 6px",
                            borderRadius: 4,
                            border: "1px solid #2a2a2a",
                          }}
                        >
                          {product.category}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>
                        <InlineEditCell
                          value={String(product.price)}
                          prefix="₹"
                          onSave={(v) => {
                            handleInlinePrice(product, v);
                          }}
                          ocid={`products.price_edit.${idx + 1}`}
                        />
                      </td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>
                        {product.originalPrice ? (
                          <span
                            style={{
                              color: "#555",
                              fontSize: 12,
                              textDecoration: "line-through",
                            }}
                          >
                            ₹{String(product.originalPrice)}
                          </span>
                        ) : (
                          <span style={{ color: "#333", fontSize: 11 }}>—</span>
                        )}
                      </td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>
                        <InlineEditCell
                          value={String(product.stock)}
                          onSave={(v) => {
                            handleInlineStock(product, v);
                          }}
                          ocid={`products.stock_edit.${idx + 1}`}
                        />
                        <div
                          style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "flex-end",
                            marginTop: 2,
                          }}
                        >
                          <div
                            style={{
                              width: 32,
                              height: 2,
                              background: "#1a1a1a",
                              borderRadius: 2,
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${Math.min(100, (stockNum / 100) * 100)}%`,
                                height: "100%",
                                background: stockColor,
                              }}
                            />
                          </div>
                        </div>
                      </td>
                      <td style={tdStyle}>
                        <div
                          style={{ display: "flex", gap: 4, flexWrap: "wrap" }}
                        >
                          <TagBadge label="New" active={product.isNew} />
                          <TagBadge label="Trend" active={product.isTrending} />
                          <TagBadge
                            label="Featured"
                            active={product.isFeatured}
                          />
                        </div>
                      </td>
                      <td style={{ ...tdStyle, textAlign: "right" }}>
                        <div
                          style={{
                            display: "flex",
                            gap: 4,
                            justifyContent: "flex-end",
                          }}
                        >
                          <button
                            type="button"
                            data-ocid={`products.edit_button.${idx + 1}`}
                            onClick={() => {
                              setModalProduct(product);
                            }}
                            title="Edit"
                            style={{
                              background: "#1e1e1e",
                              border: "1px solid #2a2a2a",
                              color: GOLD,
                              borderRadius: 5,
                              padding: "4px 8px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            type="button"
                            data-ocid={`products.delete_button.${idx + 1}`}
                            onClick={() => {
                              setDeleteTarget(product);
                            }}
                            title="Delete"
                            style={{
                              background: "#1e1e1e",
                              border: "1px solid #2a2a2a",
                              color: "#ef4444",
                              borderRadius: 5,
                              padding: "4px 8px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Delete confirm ─────────────────────────────────────────────────── */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent
          data-ocid="products.delete.dialog"
          style={{
            background: "#161616",
            border: "1px solid #2a2a2a",
            color: "#e0e0e0",
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle style={{ color: "#f0f0f0" }}>
              Delete Product?
            </AlertDialogTitle>
            <AlertDialogDescription style={{ color: "#888" }}>
              "{deleteTarget?.name}" ko permanently delete kar doge. Ye undo
              nahi hoga.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="products.delete.cancel_button"
              style={{
                background: "#1e1e1e",
                border: "1px solid #333",
                color: "#e0e0e0",
              }}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="products.delete.confirm_button"
              onClick={handleDelete}
              style={{ background: "#ef4444", color: "#fff", border: "none" }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ── Product form modal ─────────────────────────────────────────────── */}
      {modalProduct !== null && (
        <ProductFormModal
          product={modalProduct === "new" ? null : modalProduct}
          categories={categories}
          onClose={() => {
            setModalProduct(null);
          }}
        />
      )}
    </AdminLayout>
  );
}
