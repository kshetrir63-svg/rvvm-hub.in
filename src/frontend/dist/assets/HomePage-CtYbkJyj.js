import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, T as Truck, S as Star } from "./index-D_1rkMg6.js";
import { P as ProductCard } from "./ProductCard-D3hMDUV2.js";
import { S as SkeletonCard } from "./SkeletonCard-bVqD4Vw8.js";
import { u as useCategories, a as useTrendingProducts, b as useFeaturedProducts, c as useProducts } from "./use-backend-xbZwsaey.js";
import { m as motion } from "./proxy-X2UQQK53.js";
import { A as ArrowRight } from "./arrow-right-BnSjIgyP.js";
import { T as Tag } from "./tag-DKohuhv_.js";
import { S as ShieldCheck } from "./shield-check-ClCUbqz_.js";
import { R as RefreshCw } from "./refresh-cw-aXbMfOgH.js";
import "./backend-RVtkjY4y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode);
function CategoryCard({
  category,
  index = 1
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/category/$categoryId",
      params: { categoryId: category.id },
      "data-ocid": `category.item.${index}`,
      className: "group flex flex-col items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-accent transition-smooth cursor-pointer",
      style: { transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-14 h-14 rounded-full flex items-center justify-center text-2xl border border-border bg-muted group-hover:bg-accent/10 group-hover:border-accent transition-smooth",
            style: { transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)" },
            children: category.icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-body font-medium text-sm text-center leading-tight line-clamp-2 group-hover:text-accent transition-colors", children: category.name })
      ]
    }
  );
}
const trustPillars = [
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Delivered in 3-7 business days"
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    desc: "100% safe & encrypted"
  },
  {
    icon: RefreshCw,
    title: "Easy Return",
    desc: "7-day hassle-free returns"
  },
  {
    icon: Star,
    title: "Quality Products",
    desc: "Verified & trusted products"
  }
];
const SKELETON_KEYS_8 = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];
const SKELETON_KEYS_6 = ["s1", "s2", "s3", "s4", "s5", "s6"];
function SectionTitle({
  children,
  subtitle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-2", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-16 h-0.5 bg-accent rounded-full" }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm mt-3", children: subtitle })
  ] });
}
function HomePage() {
  const { data: categories, isLoading: catLoading } = useCategories();
  const { data: trending, isLoading: trendLoading } = useTrendingProducts();
  const { data: featured, isLoading: featLoading } = useFeaturedProducts();
  const { data: allProducts } = useProducts();
  const newArrivals = (allProducts == null ? void 0 : allProducts.filter((p) => p.isNew).slice(0, 6)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        "data-ocid": "hero.section",
        className: "relative overflow-hidden bg-[#000000] min-h-[92vh] flex items-center",
        style: {
          backgroundImage: "url('/assets/generated/hero-banner.dim_1600x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40 z-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 container mx-auto px-4 py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 40 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: "easeOut" },
              className: "max-w-2xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: -20 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.1, duration: 0.5 },
                    className: "inline-flex items-center gap-2 border border-accent/50 text-accent text-xs font-display font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 12 }),
                      "India's Premium Shopping Hub"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.h1,
                  {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.2, duration: 0.6 },
                    className: "font-display font-bold text-6xl md:text-8xl text-accent leading-none tracking-tight mb-4",
                    children: [
                      "RVVM",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "HUB" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0, y: 15 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.35, duration: 0.6 },
                    className: "font-display font-semibold text-xl md:text-2xl text-white mb-2",
                    children: "Har Trend, Har Zarurat, Ek Hi Jagah"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 0.5, duration: 0.6 },
                    className: "font-body text-sm text-white/60 tracking-widest uppercase mb-8",
                    children: "Fashion · Gadgets · Jewelry · Home & Kitchen · And More"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.65, duration: 0.5 },
                    className: "flex flex-wrap gap-4",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Link,
                        {
                          to: "/shop",
                          "data-ocid": "hero.shop_now_button",
                          className: "inline-flex items-center gap-2 bg-accent text-black font-display font-bold px-8 py-3.5 rounded-full hover:bg-accent/90 transition-smooth shadow-lg shadow-accent/20",
                          children: [
                            "Shop Now ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: "#categories",
                          "data-ocid": "hero.explore_button",
                          className: "inline-flex items-center gap-2 border-2 border-accent text-accent font-display font-semibold px-8 py-3.5 rounded-full hover:bg-accent/10 transition-smooth",
                          children: "Explore Categories"
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent z-10" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "categories",
        "data-ocid": "categories.section",
        className: "py-16 bg-background",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { subtitle: "Browse our curated collection of 8 premium categories", children: "Shop By Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: catLoading ? SKELETON_KEYS_8.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-28 bg-card border border-border rounded-xl animate-pulse"
            },
            k
          )) : (categories ?? []).map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.06, duration: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryCard, { category: cat, index: i + 1 })
            },
            cat.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "trending.section", className: "py-16 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "text-accent", size: 28 }),
            "Trending Now"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-0.5 bg-accent rounded-full" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/shop",
            "data-ocid": "trending.view_all_link",
            className: "inline-flex items-center gap-1.5 text-accent font-display font-semibold text-sm border border-accent/40 px-4 py-2 rounded-full hover:bg-accent/10 transition-smooth",
            children: [
              "View All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: trendLoading ? SKELETON_KEYS_8.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k)) : (trending ?? []).slice(0, 8).map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.07, duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
        },
        product.id.toString()
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "offer.section",
        className: "py-16 bg-accent relative overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-black/10 text-black text-xs font-display font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 12 }),
                " Limited Time Offer"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-black text-5xl md:text-7xl leading-none mb-3", children: "Up to 40% OFF" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-black/70 text-lg mb-8", children: "On Selected Products Across All Categories" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/shop",
                  "data-ocid": "offer.shop_deals_button",
                  className: "inline-flex items-center gap-2 bg-black text-white font-display font-bold px-10 py-4 rounded-full hover:bg-black/80 transition-smooth shadow-lg text-lg",
                  children: [
                    "Shop Deals ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
                  ]
                }
              )
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "featured.section", className: "py-16 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-2", children: "Featured Products" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-0.5 bg-accent rounded-full" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/shop",
            "data-ocid": "featured.view_all_link",
            className: "inline-flex items-center gap-1.5 text-accent font-display font-semibold text-sm border border-accent/40 px-4 py-2 rounded-full hover:bg-accent/10 transition-smooth",
            children: [
              "View All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: featLoading ? SKELETON_KEYS_8.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k)) : (featured ?? []).slice(0, 8).map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.07, duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
        },
        product.id.toString()
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/shop",
          "data-ocid": "featured.view_all_products_button",
          className: "inline-flex items-center gap-2 bg-primary text-primary-foreground font-display font-semibold px-8 py-3.5 rounded-full hover:bg-accent hover:text-black transition-smooth",
          children: [
            "View All Products ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "trust.section", className: "py-16 bg-[#0a0a0a]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-white mb-2", children: "Why Choose RVVM HUB?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-16 h-0.5 bg-accent rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: trustPillars.map((pillar, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.4 },
          className: "flex flex-col items-center text-center gap-4 p-6 rounded-xl border border-white/10 hover:border-accent/50 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(pillar.icon, { size: 24, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-white text-base mb-1", children: pillar.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-white/50 text-xs leading-relaxed", children: pillar.desc })
            ] })
          ]
        },
        pillar.title
      )) })
    ] }) }),
    (newArrivals.length > 0 || !allProducts) && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "new_arrivals.section", className: "py-16 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { subtitle: "Freshly stocked — be the first to own them", children: "New Arrivals ✨" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: !allProducts ? SKELETON_KEYS_6.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k)) : newArrivals.slice(0, 6).map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.07, duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 })
        },
        product.id.toString()
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/shop",
          "data-ocid": "new_arrivals.see_all_button",
          className: "inline-flex items-center gap-2 border-2 border-accent text-accent font-display font-semibold px-8 py-3.5 rounded-full hover:bg-accent/10 transition-smooth",
          children: [
            "See All New Arrivals ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
          ]
        }
      ) })
    ] }) })
  ] });
}
export {
  HomePage as default
};
