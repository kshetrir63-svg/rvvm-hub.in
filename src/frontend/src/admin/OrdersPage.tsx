import {
  ArrowDownUp,
  Calendar,
  ChevronDown,
  Eye,
  Package,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import AdminLayout from "./AdminLayout";
import OrderDetailModal from "./components/OrderDetailModal";
import { useAdminOrders } from "./hooks";
import { ORDER_STATUS_OPTIONS } from "./types";
import type { AdminOrder } from "./types";

// ─── Types ────────────────────────────────────────────────────────────────────

type SortField = "date" | "total" | "status";
type SortDir = "asc" | "desc";

// ─── Status badge ──────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  Pending: { bg: "rgba(234,179,8,0.15)", text: "#c9a84c" },
  Confirmed: { bg: "rgba(59,130,246,0.15)", text: "#60a5fa" },
  Shipped: { bg: "rgba(168,85,247,0.15)", text: "#c084fc" },
  Delivered: { bg: "rgba(34,197,94,0.15)", text: "#4ade80" },
  Completed: { bg: "rgba(201,168,76,0.18)", text: "#c9a84c" },
  Cancelled: { bg: "rgba(239,68,68,0.15)", text: "#f87171" },
};

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_STYLES[status] ?? {
    bg: "rgba(150,150,150,0.15)",
    text: "#aaa",
  };
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap"
      style={{ background: s.bg, color: s.text }}
    >
      {status}
    </span>
  );
}

// ─── Summary cards ─────────────────────────────────────────────────────────────

function SummaryCards({ orders }: { orders: AdminOrder[] }) {
  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const o of orders) {
      map[o.status as string] = (map[o.status as string] ?? 0) + 1;
    }
    return map;
  }, [orders]);

  const cards = [
    { label: "Total", value: orders.length, color: "#c9a84c" },
    { label: "Pending", value: counts.Pending ?? 0, color: "#c9a84c" },
    { label: "Confirmed", value: counts.Confirmed ?? 0, color: "#60a5fa" },
    { label: "Shipped", value: counts.Shipped ?? 0, color: "#c084fc" },
    { label: "Delivered", value: counts.Delivered ?? 0, color: "#4ade80" },
    { label: "Cancelled", value: counts.Cancelled ?? 0, color: "#f87171" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
      {cards.map((c) => (
        <div
          key={c.label}
          className="rounded-lg px-4 py-3"
          style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
        >
          <p className="text-xs mb-1" style={{ color: "#666" }}>
            {c.label}
          </p>
          <p className="text-xl font-bold" style={{ color: c.color }}>
            {c.value}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── Table skeleton ────────────────────────────────────────────────────────────

function TableSkeleton() {
  return (
    <div className="space-y-2" data-ocid="orders.loading_state">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
          key={i}
          className="h-12 rounded animate-pulse"
          style={{ background: "#1e1e1e" }}
        />
      ))}
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatAmount(a: bigint) {
  return `₹${(Number(a) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

// ─── Main page ────────────────────────────────────────────────────────────────

const ALL_TABS = ["All", ...ORDER_STATUS_OPTIONS.map((o) => o.value)];

export default function OrdersPage() {
  const { data: orders = [], isLoading } = useAdminOrders();

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showSort, setShowSort] = useState(false);

  const filtered = useMemo(() => {
    let list = [...orders];

    if (activeTab !== "All") {
      list = list.filter((o) => (o.status as string) === activeTab);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q),
      );
    }

    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      list = list.filter((o) => Number(o.createdAt) / 1_000_000 >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime() + 86_400_000;
      list = list.filter((o) => Number(o.createdAt) / 1_000_000 <= to);
    }

    list.sort((a, b) => {
      let cmp = 0;
      if (sortField === "date") cmp = Number(a.createdAt) - Number(b.createdAt);
      else if (sortField === "total")
        cmp = Number(a.totalAmount) - Number(b.totalAmount);
      else if (sortField === "status")
        cmp = (a.status as string).localeCompare(b.status as string);
      return sortDir === "asc" ? cmp : -cmp;
    });

    return list;
  }, [orders, activeTab, search, sortField, sortDir, dateFrom, dateTo]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
    setShowSort(false);
  };

  return (
    <AdminLayout
      title="Orders"
      actions={
        <span className="text-xs" style={{ color: "#666" }}>
          {filtered.length} of {orders.length} orders
        </span>
      }
    >
      <SummaryCards orders={orders} />

      {/* Filter bar */}
      <div
        className="rounded-lg mb-4 p-3 flex flex-wrap gap-3 items-center"
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
      >
        {/* Search */}
        <div
          className="relative flex-1 min-w-[180px]"
          data-ocid="orders.search_input"
        >
          <Search
            size={14}
            className="absolute left-2.5 top-1/2 -translate-y-1/2"
            style={{ color: "#555" }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            placeholder="Search order ID or customer…"
            className="w-full rounded pl-8 pr-3 py-2 text-sm outline-none"
            style={{
              background: "#222",
              border: "1px solid #333",
              color: "#e5e5e5",
            }}
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: "#555" }}
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Date range */}
        <div className="flex items-center gap-2">
          <Calendar size={14} style={{ color: "#666" }} />
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
            }}
            className="rounded px-2 py-2 text-xs outline-none"
            style={{
              background: "#222",
              border: "1px solid #333",
              color: "#e5e5e5",
            }}
            data-ocid="orders.date_from_input"
          />
          <span className="text-xs" style={{ color: "#555" }}>
            to
          </span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
            }}
            className="rounded px-2 py-2 text-xs outline-none"
            style={{
              background: "#222",
              border: "1px solid #333",
              color: "#e5e5e5",
            }}
            data-ocid="orders.date_to_input"
          />
          {(dateFrom || dateTo) && (
            <button
              type="button"
              onClick={() => {
                setDateFrom("");
                setDateTo("");
              }}
              style={{ color: "#555" }}
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Sort picker */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowSort((v) => !v);
            }}
            className="flex items-center gap-1.5 rounded px-3 py-2 text-xs font-medium transition-smooth"
            style={{
              background: "#222",
              border: "1px solid #333",
              color: "#c9a84c",
            }}
            data-ocid="orders.sort_toggle"
          >
            <ArrowDownUp size={13} />
            Sort: {sortField} {sortDir === "asc" ? "↑" : "↓"}
            <ChevronDown size={12} />
          </button>
          {showSort && (
            <div
              className="absolute right-0 top-full mt-1 z-20 rounded-lg py-1 min-w-[160px]"
              style={{
                background: "#1e1e1e",
                border: "1px solid #333",
                boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
              }}
              data-ocid="orders.sort_dropdown"
            >
              {(["date", "total", "status"] as SortField[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    toggleSort(f);
                  }}
                  className="flex w-full items-center justify-between px-3 py-2 text-xs transition-smooth"
                  style={{ color: sortField === f ? "#c9a84c" : "#aaa" }}
                  data-ocid={`orders.sort_option_${f}`}
                >
                  <span className="capitalize">{f}</span>
                  {sortField === f && (
                    <span>{sortDir === "asc" ? "↑" : "↓"}</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status tabs */}
      <div
        className="flex overflow-x-auto gap-0 mb-4 rounded-lg"
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
        data-ocid="orders.filter.tab"
      >
        {ALL_TABS.map((tab) => {
          const count =
            tab === "All"
              ? orders.length
              : orders.filter((o) => (o.status as string) === tab).length;
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
              }}
              className="flex items-center gap-1.5 whitespace-nowrap px-4 py-2.5 text-xs font-medium transition-smooth first:rounded-l-lg last:rounded-r-lg"
              style={{
                background: active ? "rgba(201,168,76,0.15)" : "transparent",
                color: active ? "#c9a84c" : "#888",
                borderBottom: active
                  ? "2px solid #c9a84c"
                  : "2px solid transparent",
              }}
              data-ocid={`orders.tab_${tab.toLowerCase()}`}
            >
              {tab}
              <span
                className="rounded-full px-1.5 py-0 text-xs"
                style={{
                  background: active ? "rgba(201,168,76,0.25)" : "#2a2a2a",
                  color: active ? "#c9a84c" : "#555",
                }}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div
        className="rounded-lg overflow-hidden"
        style={{ border: "1px solid #2a2a2a" }}
      >
        {/* Table head */}
        <div
          className="grid text-xs font-semibold uppercase tracking-wider px-4 py-2.5"
          style={{
            gridTemplateColumns:
              "minmax(80px,1fr) 1.5fr 100px 60px 90px 90px 100px 52px",
            background: "#111",
            color: "#666",
            borderBottom: "1px solid #2a2a2a",
          }}
        >
          <span>Order ID</span>
          <span>Customer</span>
          <span>Date</span>
          <span className="text-center">Items</span>
          <span className="text-right">Total</span>
          <span className="text-center">Payment</span>
          <span className="text-center">Status</span>
          <span />
        </div>

        {/* Rows */}
        {isLoading && (
          <div className="p-4">
            <TableSkeleton />
          </div>
        )}

        {!isLoading && filtered.length === 0 && (
          <div
            className="flex flex-col items-center py-16 gap-3"
            data-ocid="orders.empty_state"
          >
            <Package size={36} style={{ color: "#333" }} />
            <p className="text-sm" style={{ color: "#555" }}>
              No orders found
            </p>
            {(search || activeTab !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveTab("All");
                }}
                className="text-xs px-3 py-1.5 rounded transition-smooth"
                style={{ background: "#2a2a2a", color: "#c9a84c" }}
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {!isLoading &&
          filtered.map((order, idx) => (
            <div
              key={order.id}
              className="grid items-center px-4 py-3 transition-smooth"
              style={{
                gridTemplateColumns:
                  "minmax(80px,1fr) 1.5fr 100px 60px 90px 90px 100px 52px",
                borderBottom: "1px solid #1e1e1e",
                background: idx % 2 === 0 ? "#161616" : "#181818",
              }}
              data-ocid={`orders.row.${idx + 1}`}
            >
              {/* ID */}
              <span
                className="font-mono text-xs font-semibold truncate"
                style={{ color: "#c9a84c" }}
              >
                #{order.id.slice(-8).toUpperCase()}
              </span>

              {/* Customer */}
              <div className="min-w-0 pr-2">
                <p className="text-sm font-medium text-white truncate">
                  {order.customerName}
                </p>
                <p className="text-xs truncate" style={{ color: "#555" }}>
                  {order.email}
                </p>
              </div>

              {/* Date */}
              <span className="text-xs" style={{ color: "#888" }}>
                {formatDate(order.createdAt)}
              </span>

              {/* Items count */}
              <span className="text-center text-sm text-white">
                {order.items.length}
              </span>

              {/* Total */}
              <span
                className="text-right text-sm font-semibold"
                style={{ color: "#c9a84c" }}
              >
                {formatAmount(order.totalAmount)}
              </span>

              {/* Payment */}
              <span className="text-center text-xs" style={{ color: "#888" }}>
                {order.paymentMethod}
              </span>

              {/* Status */}
              <div className="flex justify-center">
                <StatusBadge status={order.status as string} />
              </div>

              {/* View action */}
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOrderId(order.id);
                  }}
                  className="flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium transition-smooth"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    color: "#c9a84c",
                  }}
                  data-ocid={`orders.view_button.${idx + 1}`}
                  aria-label={`View order ${order.id}`}
                >
                  <Eye size={13} />
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Order detail modal */}
      {selectedOrderId && (
        <OrderDetailModal
          orderId={selectedOrderId}
          onClose={() => {
            setSelectedOrderId(null);
          }}
        />
      )}

      {/* Backdrop click close for sort */}
      {showSort && (
        <div
          className="fixed inset-0 z-10"
          role="presentation"
          onClick={() => {
            setShowSort(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setShowSort(false);
          }}
        />
      )}
    </AdminLayout>
  );
}
