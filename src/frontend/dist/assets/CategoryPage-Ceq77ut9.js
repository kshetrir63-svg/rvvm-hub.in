import { c as createLucideIcon, b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link, C as ChevronRight } from "./index-D_1rkMg6.js";
import { P as ProductCard } from "./ProductCard-D3hMDUV2.js";
import { S as SkeletonCard } from "./SkeletonCard-bVqD4Vw8.js";
import { d as useProductsByCategory, u as useCategories } from "./use-backend-xbZwsaey.js";
import { S as SlidersHorizontal } from "./sliders-horizontal-BLCgRDEo.js";
import { G as Grid3x3 } from "./grid-3x3-CpD8Sg3Q.js";
import { P as Package } from "./package-BnLh3B25.js";
import "./backend-RVtkjY4y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 18h.01", key: "1tta3j" }],
  ["path", { d: "M3 6h.01", key: "1rqtza" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 18h13", key: "1lx6n3" }],
  ["path", { d: "M8 6h13", key: "ik3vkj" }]
];
const List = createLucideIcon("list", __iconNode);
const CATEGORY_MAP = {
  fashion: "Fashion",
  beauty: "Beauty & Personal Care",
  electronics: "Electronics & Gadgets",
  "home-kitchen": "Home & Kitchen",
  jewelry: "Jewelry",
  "kids-baby": "Kids & Baby",
  gifts: "Gifts & Occasions",
  automotive: "Automotive"
};
const CATEGORY_ICONS = {
  fashion: "👗",
  beauty: "💄",
  electronics: "📱",
  "home-kitchen": "🏠",
  jewelry: "💍",
  "kids-baby": "🧸",
  gifts: "🎁",
  automotive: "🚗"
};
const CATEGORY_BADGES = {
  fashion: { icon: "🔄", text: "Free size exchanges available" },
  electronics: {
    icon: "🛡️",
    text: "All products include warranty information"
  },
  jewelry: { icon: "✅", text: "Hallmark certified jewelry" },
  gifts: { icon: "🎀", text: "Gift wrapping available on all orders" }
};
function sortProducts(products, sort) {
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
function CategoryPage() {
  const params = useParams({ from: "/category/$categoryId" });
  const categoryId = params.categoryId;
  const categoryName = CATEGORY_MAP[categoryId] ?? categoryId;
  const icon = CATEGORY_ICONS[categoryId] ?? "🛍️";
  const badge = CATEGORY_BADGES[categoryId];
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [sort, setSort] = reactExports.useState("newest");
  const [viewMode, setViewMode] = reactExports.useState("grid");
  const { data: products = [], isLoading } = useProductsByCategory(categoryName);
  const { data: categories = [] } = useCategories();
  const currentCategory = categories.find((c) => c.name === categoryName);
  const subcategories = (currentCategory == null ? void 0 : currentCategory.subcategories) ?? [];
  const filtered = reactExports.useMemo(() => {
    const base = activeTab === "all" ? products : products.filter((p) => p.subcategory === activeTab);
    return sortProducts(base, sort);
  }, [products, activeTab, sort]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        "data-ocid": "category.hero",
        className: "relative bg-foreground text-background overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-1 bg-[#D4AF37]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-16 -top-16 w-64 h-64 rounded-full opacity-5 bg-[#D4AF37]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 md:py-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "nav",
              {
                "aria-label": "Breadcrumb",
                "data-ocid": "category.breadcrumb",
                className: "flex items-center gap-1.5 text-sm mb-5 opacity-60",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/",
                      "data-ocid": "category.home_link",
                      className: "hover:opacity-100 transition-opacity font-body",
                      children: "Home"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-medium opacity-100 text-background", children: categoryName })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-end md:justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", role: "img", "aria-label": categoryName, children: icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl md:text-4xl tracking-tight", children: categoryName })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": "category.product_count",
                    className: "font-body text-sm opacity-60",
                    children: isLoading ? "Loading products…" : `${products.length} product${products.length !== 1 ? "s" : ""} available`
                  }
                )
              ] }),
              badge && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "category.trust_badge",
                  className: "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37] text-[#D4AF37] font-body text-sm shrink-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: badge.icon }),
                    badge.text
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ),
    subcategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "category.subcategory_tabs",
        className: "bg-card border-b border-border sticky top-0 z-10 shadow-sm",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto py-3 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]", children: ["all", ...subcategories].map((tab, tabIdx) => {
          const isActive = activeTab === tab;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": tab === "all" ? "category.tab.all" : `category.tab.${tabIdx}`,
              onClick: () => setActiveTab(tab),
              className: `flex-none px-4 py-1.5 rounded-full text-sm font-body font-medium transition-smooth whitespace-nowrap border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isActive ? "bg-[#D4AF37] text-black border-[#D4AF37]" : "bg-transparent border-border"}`,
              children: tab === "all" ? "All" : tab
            },
            tab
          );
        }) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "category.filter_bar",
        className: "bg-muted/40 border-b border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
            " ",
            filtered.length === 1 ? "product" : "products",
            activeTab !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              " ",
              "in",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: activeTab })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SlidersHorizontal,
                {
                  size: 15,
                  className: "text-muted-foreground shrink-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  "data-ocid": "category.sort_select",
                  value: sort,
                  onChange: (e) => setSort(e.target.value),
                  className: "text-sm font-body bg-card border border-border rounded-md px-2 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "newest", children: "Newest First" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-asc", children: "Price: Low to High" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-desc", children: "Price: High to Low" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "rating", children: "Top Rated" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-md overflow-hidden bg-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "category.grid_view_toggle",
                  "aria-label": "Grid view",
                  onClick: () => setViewMode("grid"),
                  className: `p-2 transition-smooth focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${viewMode === "grid" ? "bg-[#D4AF37] text-black" : ""}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { size: 15 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "category.list_view_toggle",
                  "aria-label": "List view",
                  onClick: () => setViewMode("list"),
                  className: `p-2 transition-smooth focus:outline-none focus-visible:ring-1 focus-visible:ring-accent ${viewMode === "list" ? "bg-[#D4AF37] text-black" : ""}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { size: 15 })
                }
              )
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "category.loading_state",
        className: viewMode === "grid" ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" : "grid grid-cols-1 gap-4",
        children: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map(
          (k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k)
        )
      }
    ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "category.empty_state",
        className: "flex flex-col items-center justify-center py-20 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Package,
            {
              size: 56,
              className: "text-muted-foreground mb-4 opacity-30"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xl text-foreground mb-2", children: "No products yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm max-w-xs mb-6", children: activeTab === "all" ? "No products are available in this category yet. Check back soon!" : `No products in "${activeTab}" yet. Try a different subcategory.` }),
          activeTab !== "all" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab("all"),
              "data-ocid": "category.clear_filter_button",
              className: "px-5 py-2 font-display font-semibold text-sm rounded-md transition-smooth hover:opacity-90 bg-[#D4AF37] text-black",
              children: "View All Products"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/shop",
              "data-ocid": "category.shop_link",
              className: "px-5 py-2 bg-primary text-primary-foreground font-display font-semibold text-sm rounded-md transition-smooth hover:opacity-90",
              children: "Browse All Categories"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "category.product_grid",
        className: viewMode === "grid" ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" : "grid grid-cols-1 sm:grid-cols-2 gap-4",
        children: filtered.map((product, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProductCard,
          {
            product,
            index: idx + 1
          },
          product.id.toString()
        ))
      }
    ) })
  ] });
}
export {
  CategoryPage as default
};
