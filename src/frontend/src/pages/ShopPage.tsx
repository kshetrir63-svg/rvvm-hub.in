import { Link, useSearch } from "@tanstack/react-router";
import {
  ChevronRight,
  Grid3X3,
  LayoutList,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/ui/SkeletonCard";
import { useCategories, useProducts } from "../hooks/use-backend";
import type { Product } from "../types";

const SKELETON_KEYS_12 = [
  "s1",
  "s2",
  "s3",
  "s4",
  "s5",
  "s6",
  "s7",
  "s8",
  "s9",
  "s10",
  "s11",
  "s12",
];

type SortOption = "newest" | "price-asc" | "price-desc" | "rating";

type ViewMode = "grid" | "list";

interface Filters {
  categories: string[];
  minPrice: string;
  maxPrice: string;
  rating: number;
}

const DEFAULT_FILTERS: Filters = {
  categories: [],
  minPrice: "",
  maxPrice: "",
  rating: 0,
};

function applyFilters(
  products: Product[],
  filters: Filters,
  sort: SortOption,
  search: string,
  filterTrending: boolean,
): Product[] {
  let result = [...products];

  // URL-based filters
  if (filterTrending) {
    result = result.filter((p) => p.isTrending);
  }
  if (search) {
    const term = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term),
    );
  }

  // Sidebar filters
  if (filters.categories.length > 0) {
    result = result.filter((p) =>
      filters.categories.includes(p.category.toLowerCase()),
    );
  }
  if (filters.minPrice) {
    const min = Number(filters.minPrice);
    result = result.filter((p) => Number(p.price) >= min);
  }
  if (filters.maxPrice) {
    const max = Number(filters.maxPrice);
    result = result.filter((p) => Number(p.price) <= max);
  }
  if (filters.rating > 0) {
    result = result.filter((p) => p.rating >= filters.rating);
  }

  // Sort
  switch (sort) {
    case "price-asc":
      result.sort((a, b) => Number(a.price) - Number(b.price));
      break;
    case "price-desc":
      result.sort((a, b) => Number(b.price) - Number(a.price));
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // newest: keep natural order (higher id = newer)
      result.sort((a, b) => Number(b.id) - Number(a.id));
      break;
  }
  return result;
}

export default function ShopPage() {
  const searchParams = useSearch({ strict: false }) as Record<string, string>;
  const urlCategory = searchParams.category ?? "";
  const urlSearch = searchParams.search ?? "";
  const urlFilter = searchParams.filter ?? "";

  const [sort, setSort] = useState<SortOption>("newest");
  const [view, setView] = useState<ViewMode>("grid");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(() => ({
    ...DEFAULT_FILTERS,
    categories: urlCategory ? [urlCategory.toLowerCase()] : [],
  }));
  const [pendingFilters, setPendingFilters] = useState<Filters>(() => ({
    ...DEFAULT_FILTERS,
    categories: urlCategory ? [urlCategory.toLowerCase()] : [],
  }));

  const { data: products, isLoading } = useProducts();
  const { data: categories } = useCategories();

  const filtered = useMemo(
    () =>
      applyFilters(
        products ?? [],
        filters,
        sort,
        urlSearch,
        urlFilter === "trending",
      ),
    [products, filters, sort, urlSearch, urlFilter],
  );

  const toggleCategory = useCallback((catId: string) => {
    setPendingFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(catId)
        ? prev.categories.filter((c) => c !== catId)
        : [...prev.categories, catId],
    }));
  }, []);

  const handleApply = () => {
    setFilters(pendingFilters);
    setSidebarOpen(false);
  };

  const handleReset = () => {
    setPendingFilters(DEFAULT_FILTERS);
    setFilters(DEFAULT_FILTERS);
    setSidebarOpen(false);
  };

  const activeFilterCount =
    filters.categories.length +
    (filters.minPrice ? 1 : 0) +
    (filters.maxPrice ? 1 : 0) +
    (filters.rating ? 1 : 0);

  return (
    <div className="min-h-screen bg-background">
      {/* ── PAGE HEADER ───────────────────────── */}
      <div className="bg-card border-b border-border py-6">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs font-body text-muted-foreground mb-2">
            <Link to="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-foreground font-semibold">Shop</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
            <div>
              <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground">
                All Products
              </h1>
              {urlSearch && (
                <p className="text-muted-foreground font-body text-sm mt-1">
                  Showing results for{" "}
                  <span className="text-accent font-semibold">
                    "{urlSearch}"
                  </span>
                </p>
              )}
            </div>
            {!isLoading && (
              <span className="font-body text-muted-foreground text-sm">
                {filtered.length} products
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* ── MOBILE FILTER BUTTON ────────────── */}
        <div className="flex items-center justify-between gap-3 mb-5 lg:hidden">
          <button
            type="button"
            data-ocid="shop.filter_toggle_button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex items-center gap-2 border border-border rounded-lg px-4 py-2.5 text-sm font-display font-semibold text-foreground hover:border-accent hover:text-accent transition-smooth"
          >
            <SlidersHorizontal size={15} />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-accent text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center leading-none">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Mobile sort */}
          <select
            data-ocid="shop.sort_select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Popularity</option>
          </select>
        </div>

        <div className="flex gap-6">
          {/* ── FILTER SIDEBAR ──────────────────── */}
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <FilterPanel
              categories={categories ?? []}
              pendingFilters={pendingFilters}
              onToggleCategory={toggleCategory}
              onPriceChange={(key, val) =>
                setPendingFilters((prev) => ({ ...prev, [key]: val }))
              }
              onRatingChange={(r) =>
                setPendingFilters((prev) => ({ ...prev, rating: r }))
              }
              onApply={handleApply}
              onReset={handleReset}
              activeFilterCount={activeFilterCount}
            />
          </aside>

          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                role="button"
                tabIndex={0}
                aria-label="Close filters"
                className="absolute inset-0 bg-black/60"
                onClick={() => setSidebarOpen(false)}
                onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
              />
              <aside className="absolute left-0 top-0 bottom-0 w-72 bg-card shadow-xl overflow-y-auto">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="font-display font-bold text-foreground">
                    Filters
                  </h3>
                  <button
                    type="button"
                    data-ocid="shop.filter_close_button"
                    onClick={() => setSidebarOpen(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Close filters"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="p-4">
                  <FilterPanel
                    categories={categories ?? []}
                    pendingFilters={pendingFilters}
                    onToggleCategory={toggleCategory}
                    onPriceChange={(key, val) =>
                      setPendingFilters((prev) => ({ ...prev, [key]: val }))
                    }
                    onRatingChange={(r) =>
                      setPendingFilters((prev) => ({ ...prev, rating: r }))
                    }
                    onApply={handleApply}
                    onReset={handleReset}
                    activeFilterCount={activeFilterCount}
                  />
                </div>
              </aside>
            </div>
          )}

          {/* ── MAIN CONTENT ───────────────────── */}
          <div className="flex-1 min-w-0">
            {/* Sort bar (desktop) */}
            <div className="hidden lg:flex items-center justify-between mb-6 bg-card border border-border rounded-xl px-4 py-3">
              <span className="font-body text-sm text-muted-foreground">
                Showing{" "}
                <span className="text-foreground font-semibold">
                  {isLoading ? "..." : filtered.length}
                </span>{" "}
                of{" "}
                <span className="text-foreground font-semibold">
                  {products?.length ?? "..."}
                </span>{" "}
                products
              </span>
              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort-select"
                  className="text-sm font-body text-muted-foreground"
                >
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  data-ocid="shop.sort_select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="border border-border rounded-lg px-3 py-1.5 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Popularity (Rating)</option>
                </select>
                {/* View toggle */}
                <div className="flex items-center gap-1 border border-border rounded-lg p-1">
                  <button
                    type="button"
                    data-ocid="shop.grid_view_button"
                    onClick={() => setView("grid")}
                    className={`p-1.5 rounded transition-smooth ${view === "grid" ? "bg-accent text-black" : "text-muted-foreground hover:text-foreground"}`}
                    aria-label="Grid view"
                  >
                    <Grid3X3 size={15} />
                  </button>
                  <button
                    type="button"
                    data-ocid="shop.list_view_button"
                    onClick={() => setView("list")}
                    className={`p-1.5 rounded transition-smooth ${view === "list" ? "bg-accent text-black" : "text-muted-foreground hover:text-foreground"}`}
                    aria-label="List view"
                  >
                    <LayoutList size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* Product grid / list */}
            {isLoading ? (
              <div
                className={
                  view === "list"
                    ? "flex flex-col gap-4"
                    : "grid grid-cols-2 md:grid-cols-3 gap-4"
                }
              >
                {SKELETON_KEYS_12.map((k) => (
                  <SkeletonCard key={k} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <motion.div
                data-ocid="shop.empty_state"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <Search size={48} className="text-muted-foreground/40 mb-4" />
                <h3 className="font-display font-bold text-xl text-foreground mb-2">
                  No products found
                </h3>
                <p className="font-body text-muted-foreground text-sm mb-6 max-w-xs">
                  Try adjusting your filters or search term to find what you're
                  looking for.
                </p>
                <button
                  type="button"
                  data-ocid="shop.reset_filters_button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 bg-accent text-black font-display font-semibold px-6 py-2.5 rounded-full hover:bg-accent/90 transition-smooth"
                >
                  <RotateCcw size={15} /> Reset Filters
                </button>
              </motion.div>
            ) : (
              <div
                data-ocid="shop.product_list"
                className={
                  view === "list"
                    ? "flex flex-col gap-4"
                    : "grid grid-cols-2 md:grid-cols-3 gap-4"
                }
              >
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id.toString()}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(i * 0.04, 0.4),
                      duration: 0.35,
                    }}
                  >
                    <ProductCard product={product} index={i + 1} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Filter Panel ─────────────────────────────────────── */
interface FilterPanelProps {
  categories: { id: string; name: string }[];
  pendingFilters: Filters;
  onToggleCategory: (id: string) => void;
  onPriceChange: (key: "minPrice" | "maxPrice", val: string) => void;
  onRatingChange: (r: number) => void;
  onApply: () => void;
  onReset: () => void;
  activeFilterCount: number;
}

function FilterPanel({
  categories,
  pendingFilters,
  onToggleCategory,
  onPriceChange,
  onRatingChange,
  onApply,
  onReset,
  activeFilterCount,
}: FilterPanelProps) {
  const ratingOptions = [
    { label: "All Ratings", value: 0 },
    { label: "3★ & above", value: 3 },
    { label: "4★ & above", value: 4 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-base text-foreground">
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 bg-accent text-black text-xs font-bold rounded-full w-5 h-5 inline-flex items-center justify-center leading-none">
              {activeFilterCount}
            </span>
          )}
        </h3>
        {activeFilterCount > 0 && (
          <button
            type="button"
            data-ocid="shop.reset_filters_button"
            onClick={onReset}
            className="text-xs text-muted-foreground hover:text-accent transition-colors flex items-center gap-1"
          >
            <RotateCcw size={11} /> Reset
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h4 className="font-display font-semibold text-sm text-foreground mb-3">
          Category
        </h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                data-ocid={`shop.category_filter.${cat.id}`}
                checked={pendingFilters.categories.includes(
                  cat.id.toLowerCase(),
                )}
                onChange={() => onToggleCategory(cat.id.toLowerCase())}
                className="w-4 h-4 rounded border-border accent-yellow-500 cursor-pointer"
              />
              <span className="font-body text-sm text-foreground group-hover:text-accent transition-colors">
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <h4 className="font-display font-semibold text-sm text-foreground mb-3">
          Price Range (₹)
        </h4>
        <div className="flex gap-2">
          <input
            type="number"
            data-ocid="shop.min_price_input"
            placeholder="Min"
            value={pendingFilters.minPrice}
            onChange={(e) => onPriceChange("minPrice", e.target.value)}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth"
          />
          <input
            type="number"
            data-ocid="shop.max_price_input"
            placeholder="Max"
            value={pendingFilters.maxPrice}
            onChange={(e) => onPriceChange("maxPrice", e.target.value)}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth"
          />
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-display font-semibold text-sm text-foreground mb-3">
          Rating
        </h4>
        <div className="space-y-2">
          {ratingOptions.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="radio"
                data-ocid={`shop.rating_filter.${opt.value}`}
                name="rating-filter"
                checked={pendingFilters.rating === opt.value}
                onChange={() => onRatingChange(opt.value)}
                className="w-4 h-4 accent-yellow-500 cursor-pointer"
              />
              <span className="font-body text-sm text-foreground group-hover:text-accent transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Apply button */}
      <button
        type="button"
        data-ocid="shop.apply_filters_button"
        onClick={onApply}
        className="w-full bg-accent text-black font-display font-bold py-2.5 rounded-lg hover:bg-accent/90 transition-smooth text-sm"
      >
        Apply Filters
      </button>
    </div>
  );
}
