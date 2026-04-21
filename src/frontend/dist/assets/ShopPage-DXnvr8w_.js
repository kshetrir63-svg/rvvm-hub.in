import { c as createLucideIcon, u as useSearch, r as reactExports, j as jsxRuntimeExports, L as Link, C as ChevronRight, X, a as Search, R as RotateCcw } from "./index-D_1rkMg6.js";
import { P as ProductCard } from "./ProductCard-D3hMDUV2.js";
import { S as SkeletonCard } from "./SkeletonCard-bVqD4Vw8.js";
import { c as useProducts, u as useCategories } from "./use-backend-xbZwsaey.js";
import { S as SlidersHorizontal } from "./sliders-horizontal-BLCgRDEo.js";
import { G as Grid3x3 } from "./grid-3x3-CpD8Sg3Q.js";
import { m as motion } from "./proxy-X2UQQK53.js";
import "./backend-RVtkjY4y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }],
  ["path", { d: "M14 4h7", key: "3xa0d5" }],
  ["path", { d: "M14 9h7", key: "1icrd9" }],
  ["path", { d: "M14 15h7", key: "1mj8o2" }],
  ["path", { d: "M14 20h7", key: "11slyb" }]
];
const LayoutList = createLucideIcon("layout-list", __iconNode);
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
  "s12"
];
const DEFAULT_FILTERS = {
  categories: [],
  minPrice: "",
  maxPrice: "",
  rating: 0
};
function applyFilters(products, filters, sort, search, filterTrending) {
  let result = [...products];
  if (filterTrending) {
    result = result.filter((p) => p.isTrending);
  }
  if (search) {
    const term = search.toLowerCase();
    result = result.filter(
      (p) => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
    );
  }
  if (filters.categories.length > 0) {
    result = result.filter(
      (p) => filters.categories.includes(p.category.toLowerCase())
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
      result.sort((a, b) => Number(b.id) - Number(a.id));
      break;
  }
  return result;
}
function ShopPage() {
  const searchParams = useSearch({ strict: false });
  const urlCategory = searchParams.category ?? "";
  const urlSearch = searchParams.search ?? "";
  const urlFilter = searchParams.filter ?? "";
  const [sort, setSort] = reactExports.useState("newest");
  const [view, setView] = reactExports.useState("grid");
  const [sidebarOpen, setSidebarOpen] = reactExports.useState(false);
  const [filters, setFilters] = reactExports.useState(() => ({
    ...DEFAULT_FILTERS,
    categories: urlCategory ? [urlCategory.toLowerCase()] : []
  }));
  const [pendingFilters, setPendingFilters] = reactExports.useState(() => ({
    ...DEFAULT_FILTERS,
    categories: urlCategory ? [urlCategory.toLowerCase()] : []
  }));
  const { data: products, isLoading } = useProducts();
  const { data: categories } = useCategories();
  const filtered = reactExports.useMemo(
    () => applyFilters(
      products ?? [],
      filters,
      sort,
      urlSearch,
      urlFilter === "trending"
    ),
    [products, filters, sort, urlSearch, urlFilter]
  );
  const toggleCategory = reactExports.useCallback((catId) => {
    setPendingFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(catId) ? prev.categories.filter((c) => c !== catId) : [...prev.categories, catId]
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
  const activeFilterCount = filters.categories.length + (filters.minPrice ? 1 : 0) + (filters.maxPrice ? 1 : 0) + (filters.rating ? 1 : 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-1.5 text-xs font-body text-muted-foreground mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-accent transition-colors", children: "Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "Shop" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-2 justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl md:text-3xl text-foreground", children: "All Products" }),
          urlSearch && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body text-sm mt-1", children: [
            "Showing results for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-semibold", children: [
              '"',
              urlSearch,
              '"'
            ] })
          ] })
        ] }),
        !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body text-muted-foreground text-sm", children: [
          filtered.length,
          " products"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 mb-5 lg:hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "shop.filter_toggle_button",
            onClick: () => setSidebarOpen(true),
            className: "inline-flex items-center gap-2 border border-border rounded-lg px-4 py-2.5 text-sm font-display font-semibold text-foreground hover:border-accent hover:text-accent transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { size: 15 }),
              "Filters",
              activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-accent text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center leading-none", children: activeFilterCount })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            "data-ocid": "shop.sort_select",
            value: sort,
            onChange: (e) => setSort(e.target.value),
            className: "border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: "Newest" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-asc", children: "Price: Low to High" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-desc", children: "Price: High to Low" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "rating", children: "Popularity" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block w-56 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterPanel,
          {
            categories: categories ?? [],
            pendingFilters,
            onToggleCategory: toggleCategory,
            onPriceChange: (key, val) => setPendingFilters((prev) => ({ ...prev, [key]: val })),
            onRatingChange: (r) => setPendingFilters((prev) => ({ ...prev, rating: r })),
            onApply: handleApply,
            onReset: handleReset,
            activeFilterCount
          }
        ) }),
        sidebarOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-50 lg:hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              role: "button",
              tabIndex: 0,
              "aria-label": "Close filters",
              className: "absolute inset-0 bg-black/60",
              onClick: () => setSidebarOpen(false),
              onKeyDown: (e) => e.key === "Escape" && setSidebarOpen(false)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "absolute left-0 top-0 bottom-0 w-72 bg-card shadow-xl overflow-y-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground", children: "Filters" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "shop.filter_close_button",
                  onClick: () => setSidebarOpen(false),
                  className: "text-muted-foreground hover:text-foreground transition-colors",
                  "aria-label": "Close filters",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilterPanel,
              {
                categories: categories ?? [],
                pendingFilters,
                onToggleCategory: toggleCategory,
                onPriceChange: (key, val) => setPendingFilters((prev) => ({ ...prev, [key]: val })),
                onRatingChange: (r) => setPendingFilters((prev) => ({ ...prev, rating: r })),
                onApply: handleApply,
                onReset: handleReset,
                activeFilterCount
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex items-center justify-between mb-6 bg-card border border-border rounded-xl px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body text-sm text-muted-foreground", children: [
              "Showing",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: isLoading ? "..." : filtered.length }),
              " ",
              "of",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: (products == null ? void 0 : products.length) ?? "..." }),
              " ",
              "products"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "sort-select",
                  className: "text-sm font-body text-muted-foreground",
                  children: "Sort by:"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "sort-select",
                  "data-ocid": "shop.sort_select",
                  value: sort,
                  onChange: (e) => setSort(e.target.value),
                  className: "border border-border rounded-lg px-3 py-1.5 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: "Newest" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-asc", children: "Price: Low to High" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-desc", children: "Price: High to Low" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "rating", children: "Popularity (Rating)" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 border border-border rounded-lg p-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "shop.grid_view_button",
                    onClick: () => setView("grid"),
                    className: `p-1.5 rounded transition-smooth ${view === "grid" ? "bg-accent text-black" : "text-muted-foreground hover:text-foreground"}`,
                    "aria-label": "Grid view",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { size: 15 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "shop.list_view_button",
                    onClick: () => setView("list"),
                    className: `p-1.5 rounded transition-smooth ${view === "list" ? "bg-accent text-black" : "text-muted-foreground hover:text-foreground"}`,
                    "aria-label": "List view",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutList, { size: 15 })
                  }
                )
              ] })
            ] })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: view === "list" ? "flex flex-col gap-4" : "grid grid-cols-2 md:grid-cols-3 gap-4",
              children: SKELETON_KEYS_12.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k))
            }
          ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              "data-ocid": "shop.empty_state",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              className: "flex flex-col items-center justify-center py-24 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 48, className: "text-muted-foreground/40 mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "No products found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm mb-6 max-w-xs", children: "Try adjusting your filters or search term to find what you're looking for." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "shop.reset_filters_button",
                    onClick: handleReset,
                    className: "inline-flex items-center gap-2 bg-accent text-black font-display font-semibold px-6 py-2.5 rounded-full hover:bg-accent/90 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 15 }),
                      " Reset Filters"
                    ]
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "shop.product_list",
              className: view === "list" ? "flex flex-col gap-4" : "grid grid-cols-2 md:grid-cols-3 gap-4",
              children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    delay: Math.min(i * 0.04, 0.4),
                    duration: 0.35
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
                },
                product.id.toString()
              ))
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function FilterPanel({
  categories,
  pendingFilters,
  onToggleCategory,
  onPriceChange,
  onRatingChange,
  onApply,
  onReset,
  activeFilterCount
}) {
  const ratingOptions = [
    { label: "All Ratings", value: 0 },
    { label: "3★ & above", value: 3 },
    { label: "4★ & above", value: 4 }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-base text-foreground", children: [
        "Filters",
        activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 bg-accent text-black text-xs font-bold rounded-full w-5 h-5 inline-flex items-center justify-center leading-none", children: activeFilterCount })
      ] }),
      activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "shop.reset_filters_button",
          onClick: onReset,
          className: "text-xs text-muted-foreground hover:text-accent transition-colors flex items-center gap-1",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 11 }),
            " Reset"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold text-sm text-foreground mb-3", children: "Category" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          className: "flex items-center gap-2.5 cursor-pointer group",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                "data-ocid": `shop.category_filter.${cat.id}`,
                checked: pendingFilters.categories.includes(
                  cat.id.toLowerCase()
                ),
                onChange: () => onToggleCategory(cat.id.toLowerCase()),
                className: "w-4 h-4 rounded border-border accent-yellow-500 cursor-pointer"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-foreground group-hover:text-accent transition-colors", children: cat.name })
          ]
        },
        cat.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold text-sm text-foreground mb-3", children: "Price Range (₹)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            "data-ocid": "shop.min_price_input",
            placeholder: "Min",
            value: pendingFilters.minPrice,
            onChange: (e) => onPriceChange("minPrice", e.target.value),
            className: "w-full border border-border rounded-lg px-3 py-2 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            "data-ocid": "shop.max_price_input",
            placeholder: "Max",
            value: pendingFilters.maxPrice,
            onChange: (e) => onPriceChange("maxPrice", e.target.value),
            className: "w-full border border-border rounded-lg px-3 py-2 text-sm font-body text-foreground bg-card focus:border-accent focus:outline-none transition-smooth"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-semibold text-sm text-foreground mb-3", children: "Rating" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ratingOptions.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          className: "flex items-center gap-2.5 cursor-pointer group",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "radio",
                "data-ocid": `shop.rating_filter.${opt.value}`,
                name: "rating-filter",
                checked: pendingFilters.rating === opt.value,
                onChange: () => onRatingChange(opt.value),
                className: "w-4 h-4 accent-yellow-500 cursor-pointer"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-foreground group-hover:text-accent transition-colors", children: opt.label })
          ]
        },
        opt.value
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": "shop.apply_filters_button",
        onClick: onApply,
        className: "w-full bg-accent text-black font-display font-bold py-2.5 rounded-lg hover:bg-accent/90 transition-smooth text-sm",
        children: "Apply Filters"
      }
    )
  ] });
}
export {
  ShopPage as default
};
