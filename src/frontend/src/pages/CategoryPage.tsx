import { Link, useParams } from "@tanstack/react-router";
import {
  ChevronRight,
  Grid3X3,
  List,
  Package,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/ui/SkeletonCard";
import { useCategories, useProductsByCategory } from "../hooks/use-backend";
import type { Product } from "../types";

// URL slug → backend category name
const CATEGORY_MAP: Record<string, string> = {
  fashion: "Fashion",
  beauty: "Beauty & Personal Care",
  electronics: "Electronics & Gadgets",
  "home-kitchen": "Home & Kitchen",
  jewelry: "Jewelry",
  "kids-baby": "Kids & Baby",
  gifts: "Gifts & Occasions",
  automotive: "Automotive",
};

const CATEGORY_ICONS: Record<string, string> = {
  fashion: "👗",
  beauty: "💄",
  electronics: "📱",
  "home-kitchen": "🏠",
  jewelry: "💍",
  "kids-baby": "🧸",
  gifts: "🎁",
  automotive: "🚗",
};

const CATEGORY_BADGES: Partial<Record<string, { icon: string; text: string }>> =
  {
    fashion: { icon: "🔄", text: "Free size exchanges available" },
    electronics: {
      icon: "🛡️",
      text: "All products include warranty information",
    },
    jewelry: { icon: "✅", text: "Hallmark certified jewelry" },
    gifts: { icon: "🎀", text: "Gift wrapping available on all orders" },
  };

type SortOption = "newest" | "price-asc" | "price-desc" | "rating";

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const copy = [...products];
  if (sort === "newest")
    return copy.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  if (sort === "price-asc")
    return copy.sort((a, b) => Number(a.price) - Number(b.price));
  if (sort === "price-desc")
    return copy.sort((a, b) => Number(b.price) - Number(a.price));
  if (sort === "rating") return copy.sort((a, b) => b.rating - a.rating);
  return copy;
}

export default function CategoryPage() {
  const params = useParams({ from: "/category/$categoryId" });
  const categoryId = params.categoryId as string;
  const categoryName = CATEGORY_MAP[categoryId] ?? categoryId;
  const icon = CATEGORY_ICONS[categoryId] ?? "🛍️";
  const badge = CATEGORY_BADGES[categoryId];

  const [activeTab, setActiveTab] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: products = [], isLoading } =
    useProductsByCategory(categoryName);
  const { data: categories = [] } = useCategories();

  const currentCategory = categories.find((c) => c.name === categoryName);
  const subcategories = currentCategory?.subcategories ?? [];

  const filtered = useMemo(() => {
    const base =
      activeTab === "all"
        ? products
        : products.filter((p) => p.subcategory === activeTab);
    return sortProducts(base, sort);
  }, [products, activeTab, sort]);

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero Header ──────────────────────────────── */}
      <section
        data-ocid="category.hero"
        className="relative bg-foreground text-background overflow-hidden"
      >
        {/* Gold accent line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#D4AF37]" />
        {/* Decorative circle */}
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full opacity-5 bg-[#D4AF37]" />

        <div className="container mx-auto px-4 py-10 md:py-14">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            data-ocid="category.breadcrumb"
            className="flex items-center gap-1.5 text-sm mb-5 opacity-60"
          >
            <Link
              to="/"
              data-ocid="category.home_link"
              className="hover:opacity-100 transition-opacity font-body"
            >
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="font-body font-medium opacity-100 text-background">
              {categoryName}
            </span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl" role="img" aria-label={categoryName}>
                  {icon}
                </span>
                <h1 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
                  {categoryName}
                </h1>
              </div>
              <p
                data-ocid="category.product_count"
                className="font-body text-sm opacity-60"
              >
                {isLoading
                  ? "Loading products…"
                  : `${products.length} product${products.length !== 1 ? "s" : ""} available`}
              </p>
            </div>

            {badge && (
              <div
                data-ocid="category.trust_badge"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37] text-[#D4AF37] font-body text-sm shrink-0"
              >
                <span aria-hidden="true">{badge.icon}</span>
                {badge.text}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Subcategory Tabs ─────────────────────────── */}
      {subcategories.length > 0 && (
        <div
          data-ocid="category.subcategory_tabs"
          className="bg-card border-b border-border sticky top-0 z-10 shadow-sm"
        >
          <div className="container mx-auto px-4">
            <div className="flex gap-2 overflow-x-auto py-3 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]">
              {(["all", ...subcategories] as string[]).map((tab, tabIdx) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    data-ocid={
                      tab === "all"
                        ? "category.tab.all"
                        : `category.tab.${tabIdx}`
                    }
                    onClick={() => setActiveTab(tab)}
                    className={`flex-none px-4 py-1.5 rounded-full text-sm font-body font-medium transition-smooth whitespace-nowrap border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                        : "bg-transparent border-border"
                    }`}
                  >
                    {tab === "all" ? "All" : tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── Filter & Sort Bar ─────────────────────────── */}
      <div
        data-ocid="category.filter_bar"
        className="bg-muted/40 border-b border-border"
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
          <p className="text-sm font-body text-muted-foreground">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "product" : "products"}
            {activeTab !== "all" && (
              <>
                {" "}
                in{" "}
                <span className="font-medium text-foreground">{activeTab}</span>
              </>
            )}
          </p>

          <div className="flex items-center gap-3">
            {/* Sort dropdown */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal
                size={15}
                className="text-muted-foreground shrink-0"
              />
              <select
                data-ocid="category.sort_select"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="text-sm font-body bg-card border border-border rounded-md px-2 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* View toggle */}
            <div className="flex items-center border border-border rounded-md overflow-hidden bg-card">
              <button
                type="button"
                data-ocid="category.grid_view_toggle"
                aria-label="Grid view"
                onClick={() => setViewMode("grid")}
                className={`p-2 transition-smooth focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  viewMode === "grid" ? "bg-[#D4AF37] text-black" : ""
                }`}
              >
                <Grid3X3 size={15} />
              </button>
              <button
                type="button"
                data-ocid="category.list_view_toggle"
                aria-label="List view"
                onClick={() => setViewMode("list")}
                className={`p-2 transition-smooth focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                  viewMode === "list" ? "bg-[#D4AF37] text-black" : ""
                }`}
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Product Grid / List ───────────────────────── */}
      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div
            data-ocid="category.loading_state"
            className={
              viewMode === "grid"
                ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                : "grid grid-cols-1 gap-4"
            }
          >
            {(["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"] as const).map(
              (k) => (
                <SkeletonCard key={k} />
              ),
            )}
          </div>
        ) : filtered.length === 0 ? (
          <div
            data-ocid="category.empty_state"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <Package
              size={56}
              className="text-muted-foreground mb-4 opacity-30"
            />
            <h2 className="font-display font-semibold text-xl text-foreground mb-2">
              No products yet
            </h2>
            <p className="font-body text-muted-foreground text-sm max-w-xs mb-6">
              {activeTab === "all"
                ? "No products are available in this category yet. Check back soon!"
                : `No products in "${activeTab}" yet. Try a different subcategory.`}
            </p>
            {activeTab !== "all" ? (
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                data-ocid="category.clear_filter_button"
                className="px-5 py-2 font-display font-semibold text-sm rounded-md transition-smooth hover:opacity-90 bg-[#D4AF37] text-black"
              >
                View All Products
              </button>
            ) : (
              <Link
                to="/shop"
                data-ocid="category.shop_link"
                className="px-5 py-2 bg-primary text-primary-foreground font-display font-semibold text-sm rounded-md transition-smooth hover:opacity-90"
              >
                Browse All Categories
              </Link>
            )}
          </div>
        ) : (
          <div
            data-ocid="category.product_grid"
            className={
              viewMode === "grid"
                ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                : "grid grid-cols-1 sm:grid-cols-2 gap-4"
            }
          >
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={idx + 1}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
