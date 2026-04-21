import {
  AlertTriangle,
  Package,
  RefreshCw,
  ShoppingCart,
  TrendingDown,
  XCircle,
} from "lucide-react";
import { Skeleton } from "../components/ui/skeleton";
import AdminLayout from "./AdminLayout";
import { useAdminDashboard, useAdminLowStock } from "./hooks";
import type { AdminOrder, Product } from "./types";
import { ORDER_STATUS_OPTIONS } from "./types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(amount: bigint): string {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function statusBadge(status: string) {
  const opt = ORDER_STATUS_OPTIONS.find((o) => o.value === status);
  return (
    <span
      className="inline-flex items-center rounded px-2 py-0.5 text-xs font-medium"
      style={
        status === "Delivered" || status === "Completed"
          ? { background: "rgba(34,197,94,0.12)", color: "#4ade80" }
          : status === "Pending"
            ? { background: "rgba(234,179,8,0.12)", color: "#facc15" }
            : status === "Cancelled"
              ? { background: "rgba(239,68,68,0.12)", color: "#f87171" }
              : status === "Shipped"
                ? { background: "rgba(168,85,247,0.12)", color: "#c084fc" }
                : { background: "rgba(59,130,246,0.12)", color: "#60a5fa" }
      }
    >
      {opt?.label ?? status}
    </span>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: string;
  ocid: string;
}

function StatCard({
  title,
  value,
  icon,
  accent = "#c9a84c",
  ocid,
}: StatCardProps) {
  return (
    <div
      data-ocid={ocid}
      className="rounded-xl p-5"
      style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p
            className="mb-1 text-xs font-medium uppercase tracking-wider"
            style={{ color: "#666" }}
          >
            {title}
          </p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{ background: `${accent}20`, color: accent }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

// ─── Recent Orders Table ──────────────────────────────────────────────────────

function RecentOrdersTable({ orders }: { orders: AdminOrder[] }) {
  return (
    <div
      className="overflow-hidden rounded-xl"
      style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
    >
      <div
        className="flex items-center justify-between px-5 py-3.5"
        style={{ borderBottom: "1px solid #2a2a2a" }}
      >
        <h2 className="text-sm font-semibold text-white">Recent Orders</h2>
        <span className="text-xs" style={{ color: "#666" }}>
          {orders.length} orders
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: "1px solid #222" }}>
              {[
                "Order ID",
                "Customer",
                "Amount",
                "Payment",
                "Status",
                "Date",
              ].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider"
                  style={{ color: "#555" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-sm"
                  style={{ color: "#444" }}
                >
                  No orders yet
                </td>
              </tr>
            ) : (
              orders.map((order, i) => (
                <tr
                  key={order.id}
                  data-ocid={`admin.orders.item.${i + 1}`}
                  style={{ borderBottom: "1px solid #1e1e1e" }}
                  className="transition-smooth hover:bg-white/5"
                >
                  <td
                    className="px-4 py-3 font-mono text-xs"
                    style={{ color: "#c9a84c" }}
                  >
                    #{order.id.slice(0, 8)}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-white">
                      {order.customerName}
                    </p>
                    <p className="text-xs" style={{ color: "#555" }}>
                      {order.city}
                    </p>
                  </td>
                  <td className="px-4 py-3 font-semibold text-white">
                    {formatCurrency(order.totalAmount)}
                  </td>
                  <td
                    className="px-4 py-3 text-xs"
                    style={{ color: "#a0a0a0" }}
                  >
                    {order.paymentMethod}
                  </td>
                  <td className="px-4 py-3">
                    {statusBadge(
                      typeof order.status === "string"
                        ? order.status
                        : ((order.status as { __kind__?: string }).__kind__ ??
                            String(order.status)),
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: "#555" }}>
                    {formatDate(order.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Low Stock List ───────────────────────────────────────────────────────────

function LowStockList({ products }: { products: Product[] }) {
  return (
    <div
      className="overflow-hidden rounded-xl"
      style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
    >
      <div
        className="flex items-center justify-between px-5 py-3.5"
        style={{ borderBottom: "1px solid #2a2a2a" }}
      >
        <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
          <AlertTriangle size={15} style={{ color: "#f59e0b" }} />
          Low Stock Alerts
        </h2>
        <span
          className="rounded px-2 py-0.5 text-xs font-semibold"
          style={{ background: "rgba(245,158,11,0.15)", color: "#fbbf24" }}
        >
          {products.length}
        </span>
      </div>
      <div className="max-h-64 overflow-y-auto">
        {products.length === 0 ? (
          <p
            className="px-5 py-6 text-center text-sm"
            style={{ color: "#444" }}
          >
            All products are well stocked ✓
          </p>
        ) : (
          products.map((p, i) => (
            <div
              key={p.id.toString()}
              data-ocid={`admin.lowstock.item.${i + 1}`}
              className="flex items-center justify-between px-5 py-3 transition-smooth hover:bg-white/5"
              style={{
                borderBottom:
                  i < products.length - 1 ? "1px solid #1e1e1e" : "none",
              }}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {p.name}
                </p>
                <p className="text-xs" style={{ color: "#555" }}>
                  {p.category}
                </p>
              </div>
              <span
                className="ml-3 shrink-0 rounded px-2 py-0.5 text-xs font-bold"
                style={
                  Number(p.stock) === 0
                    ? { background: "rgba(239,68,68,0.15)", color: "#f87171" }
                    : { background: "rgba(245,158,11,0.15)", color: "#fbbf24" }
                }
              >
                {Number(p.stock) === 0
                  ? "Out of Stock"
                  : `${Number(p.stock)} left`}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Skeleton loading ─────────────────────────────────────────────────────────

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton
            key={i}
            className="h-24 rounded-xl"
            style={{ background: "#2a2a2a" }}
          />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Skeleton
            className="h-72 rounded-xl"
            style={{ background: "#2a2a2a" }}
          />
        </div>
        <Skeleton
          className="h-72 rounded-xl"
          style={{ background: "#2a2a2a" }}
        />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const {
    data: stats,
    isLoading: statsLoading,
    refetch,
    isFetching,
  } = useAdminDashboard();
  const { data: lowStock = [], isLoading: lowStockLoading } =
    useAdminLowStock();

  const isLoading = statsLoading || lowStockLoading;

  const recentOrders: AdminOrder[] = stats?.recentOrders ?? [];
  const orderStatusStr = (o: AdminOrder): string =>
    typeof o.status === "string"
      ? o.status
      : ((o.status as { __kind__?: string }).__kind__ ?? String(o.status));

  return (
    <AdminLayout
      title="Dashboard"
      actions={
        <button
          type="button"
          onClick={() => refetch()}
          data-ocid="admin.dashboard.refresh_button"
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-smooth"
          style={{
            background: "#2a2a2a",
            color: "#a0a0a0",
            border: "1px solid #333",
          }}
        >
          <RefreshCw size={13} className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
      }
    >
      {isLoading ? (
        <DashboardSkeleton />
      ) : (
        <div className="space-y-6" data-ocid="admin.dashboard.page">
          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              title="Total Products"
              value={Number(stats?.totalProducts ?? 0).toLocaleString()}
              icon={<Package size={18} />}
              accent="#c9a84c"
              ocid="admin.stats.total_products"
            />
            <StatCard
              title="Total Orders"
              value={Number(stats?.totalOrders ?? 0).toLocaleString()}
              icon={<ShoppingCart size={18} />}
              accent="#60a5fa"
              ocid="admin.stats.total_orders"
            />
            <StatCard
              title="Low Stock"
              value={Number(stats?.lowStockCount ?? 0)}
              icon={<TrendingDown size={18} />}
              accent="#f59e0b"
              ocid="admin.stats.low_stock"
            />
            <StatCard
              title="Out of Stock"
              value={Number(stats?.outOfStockCount ?? 0)}
              icon={<XCircle size={18} />}
              accent="#f87171"
              ocid="admin.stats.out_of_stock"
            />
          </div>

          {/* Orders + Low stock */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <RecentOrdersTable orders={recentOrders.slice(0, 10)} />
            </div>
            <LowStockList products={lowStock} />
          </div>

          {/* Order status summary */}
          {recentOrders.length > 0 && (
            <div
              className="rounded-xl p-5"
              style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
            >
              <h2 className="mb-4 text-sm font-semibold text-white">
                Order Status Overview
              </h2>
              <div className="flex flex-wrap gap-3">
                {ORDER_STATUS_OPTIONS.map((opt) => {
                  const count = recentOrders.filter(
                    (o) => orderStatusStr(o) === opt.value,
                  ).length;
                  return (
                    <div
                      key={opt.value}
                      className="flex items-center gap-2 rounded-lg px-3 py-2"
                      style={{
                        background: "#111",
                        border: "1px solid #2a2a2a",
                      }}
                    >
                      <span className="text-sm font-bold text-white">
                        {count}
                      </span>
                      <span className="text-xs" style={{ color: "#666" }}>
                        {opt.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
