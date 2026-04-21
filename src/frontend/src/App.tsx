import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import React, { Suspense } from "react";
import Layout from "./components/Layout";
import LoadingSpinner from "./components/ui/LoadingSpinner";
import { Toaster } from "./components/ui/sonner";

// ─── Customer pages ───────────────────────────────────────────────────────────

const HomePage = React.lazy(() => import("./pages/HomePage"));
const ShopPage = React.lazy(() => import("./pages/ShopPage"));
const CategoryPage = React.lazy(() => import("./pages/CategoryPage"));
const ProductDetailPage = React.lazy(() => import("./pages/ProductDetailPage"));
const CartPage = React.lazy(() => import("./pages/CartPage"));
const CheckoutPage = React.lazy(() => import("./pages/CheckoutPage"));
const OrderConfirmationPage = React.lazy(
  () => import("./pages/OrderConfirmationPage"),
);
const AboutPage = React.lazy(() => import("./pages/AboutPage"));
const ContactPage = React.lazy(() => import("./pages/ContactPage"));
const FAQPage = React.lazy(() => import("./pages/FAQPage"));
const WishlistPage = React.lazy(() => import("./pages/WishlistPage"));

// ─── Admin pages ──────────────────────────────────────────────────────────────

const AdminLoginPage = React.lazy(() => import("./admin/LoginPage"));
const AdminProductsPage = React.lazy(() => import("./admin/ProductsPage"));
const AdminDashboardPage = React.lazy(() => import("./admin/DashboardPage"));
const AdminOrdersPage = React.lazy(() => import("./admin/OrdersPage"));
const AdminCategoriesPage = React.lazy(() => import("./admin/CategoriesPage"));
const AdminInventoryPage = React.lazy(() => import("./admin/InventoryPage"));
const AdminBannersPage = React.lazy(() => import("./admin/BannersPage"));

// ─── Shared wrapper ───────────────────────────────────────────────────────────

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
);

// ─── Auth guard helper ────────────────────────────────────────────────────────

function requireAdminAuth() {
  const auth = localStorage.getItem("admin_auth");
  if (auth !== "authenticated") {
    throw redirect({ to: "/admin/login" });
  }
}

// ─── Root route (customer layout) ────────────────────────────────────────────

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
      <Toaster />
    </Layout>
  ),
});

// ─── Customer routes ──────────────────────────────────────────────────────────

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <PageWrapper>
      <HomePage />
    </PageWrapper>
  ),
});

const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop",
  component: () => (
    <PageWrapper>
      <ShopPage />
    </PageWrapper>
  ),
});

const categoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/category/$categoryId",
  component: () => (
    <PageWrapper>
      <CategoryPage />
    </PageWrapper>
  ),
});

const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/product/$productId",
  component: () => (
    <PageWrapper>
      <ProductDetailPage />
    </PageWrapper>
  ),
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: () => (
    <PageWrapper>
      <CartPage />
    </PageWrapper>
  ),
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: () => (
    <PageWrapper>
      <CheckoutPage />
    </PageWrapper>
  ),
});

const confirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout/confirmation",
  component: () => (
    <PageWrapper>
      <OrderConfirmationPage />
    </PageWrapper>
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: () => (
    <PageWrapper>
      <AboutPage />
    </PageWrapper>
  ),
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: () => (
    <PageWrapper>
      <ContactPage />
    </PageWrapper>
  ),
});

const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: () => (
    <PageWrapper>
      <FAQPage />
    </PageWrapper>
  ),
});

const wishlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wishlist",
  component: () => (
    <PageWrapper>
      <WishlistPage />
    </PageWrapper>
  ),
});

// ─── Admin root (no Layout wrapper — admin has its own layout) ────────────────

const adminRootRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin-root",
  component: () => <Outlet />,
});

const adminLoginRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/login",
  component: () => (
    <PageWrapper>
      <AdminLoginPage />
    </PageWrapper>
  ),
});

const adminIndexRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin",
  beforeLoad: requireAdminAuth,
  component: () => (
    <PageWrapper>
      <AdminDashboardPage />
    </PageWrapper>
  ),
});

const adminProductsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/products",
  beforeLoad: requireAdminAuth,
  component: () => (
    <PageWrapper>
      <AdminProductsPage />
    </PageWrapper>
  ),
});

const adminCategoriesRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/categories",
  beforeLoad: requireAdminAuth,
  component: () => (
    <PageWrapper>
      <AdminCategoriesPage />
    </PageWrapper>
  ),
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/orders",
  beforeLoad: requireAdminAuth,
  component: () => (
    <PageWrapper>
      <AdminOrdersPage />
    </PageWrapper>
  ),
});

const adminInventoryRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/inventory",
  beforeLoad: requireAdminAuth,
  component: () => (
    <PageWrapper>
      <AdminInventoryPage />
    </PageWrapper>
  ),
});

const adminBannersRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: "/admin/banners",
  beforeLoad: requireAdminAuth,
  component: () => (
    <PageWrapper>
      <AdminBannersPage />
    </PageWrapper>
  ),
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
  component: () => null,
});

// ─── Router ───────────────────────────────────────────────────────────────────

const routeTree = rootRoute.addChildren([
  indexRoute,
  shopRoute,
  categoryRoute,
  productRoute,
  cartRoute,
  checkoutRoute,
  confirmationRoute,
  aboutRoute,
  contactRoute,
  faqRoute,
  wishlistRoute,
  adminRootRoute.addChildren([
    adminLoginRoute,
    adminIndexRoute,
    adminProductsRoute,
    adminCategoriesRoute,
    adminOrdersRoute,
    adminInventoryRoute,
    adminBannersRoute,
  ]),
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
