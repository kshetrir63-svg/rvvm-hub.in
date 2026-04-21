import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronRight,
  Grid3X3,
  Image,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  Warehouse,
} from "lucide-react";
import type React from "react";
import { toast } from "sonner";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  ocid: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: <LayoutDashboard size={18} />,
    ocid: "admin.nav.dashboard",
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: <Package size={18} />,
    ocid: "admin.nav.products",
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: <Grid3X3 size={18} />,
    ocid: "admin.nav.categories",
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: <ShoppingCart size={18} />,
    ocid: "admin.nav.orders",
  },
  {
    label: "Inventory",
    href: "/admin/inventory",
    icon: <Warehouse size={18} />,
    ocid: "admin.nav.inventory",
  },
  {
    label: "Banners",
    href: "/admin/banners",
    icon: <Image size={18} />,
    ocid: "admin.nav.banners",
  },
];

function AdminSidebar({ onLogout }: { onLogout: () => void }) {
  const state = useRouterState();
  const pathname = state.location.pathname;

  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 flex w-56 flex-col"
      style={{ background: "#0f0f0f", borderRight: "1px solid #2a2a2a" }}
    >
      {/* Logo */}
      <div
        className="flex h-14 items-center gap-2 px-4"
        style={{ borderBottom: "1px solid #2a2a2a" }}
      >
        <BarChart3
          size={20}
          className="shrink-0"
          style={{ color: "#c9a84c" }}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold tracking-wider text-white">
            RVVM HUB
          </p>
          <p className="truncate text-xs" style={{ color: "#c9a84c" }}>
            Admin Panel
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              to={item.href}
              data-ocid={item.ocid}
              className="flex items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-smooth group"
              style={{
                background: active ? "rgba(201,168,76,0.15)" : "transparent",
                color: active ? "#c9a84c" : "#a0a0a0",
                borderLeft: active
                  ? "2px solid #c9a84c"
                  : "2px solid transparent",
              }}
            >
              <span className="shrink-0">{item.icon}</span>
              <span className="truncate">{item.label}</span>
              {active && (
                <ChevronRight
                  size={14}
                  className="ml-auto shrink-0"
                  style={{ color: "#c9a84c" }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3" style={{ borderTop: "1px solid #2a2a2a" }}>
        <button
          type="button"
          onClick={onLogout}
          data-ocid="admin.logout_button"
          className="flex w-full items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-smooth"
          style={{ color: "#a0a0a0" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#ef4444";
            e.currentTarget.style.background = "rgba(239,68,68,0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "#a0a0a0";
            e.currentTarget.style.background = "transparent";
          }}
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
  actions?: React.ReactNode;
}

export default function AdminLayout({
  children,
  title,
  actions,
}: AdminLayoutProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    toast.success("Logged out successfully");
    navigate({ to: "/admin/login" });
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#111111" }}>
      <AdminSidebar onLogout={handleLogout} />

      {/* Main content */}
      <div className="flex flex-1 flex-col pl-56">
        {/* Top bar */}
        {title && (
          <header
            className="sticky top-0 z-30 flex h-14 items-center justify-between px-6"
            style={{ background: "#161616", borderBottom: "1px solid #2a2a2a" }}
          >
            <h1 className="text-base font-semibold text-white">{title}</h1>
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
          </header>
        )}

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
