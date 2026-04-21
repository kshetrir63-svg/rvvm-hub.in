import { n as create, p as persist, i as ue, j as jsxRuntimeExports, h as ShoppingCart, r as reactExports, e as useCartStore, L as Link, H as Heart, S as Star } from "./index-D_1rkMg6.js";
const useWishlistStore = create()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        set((state) => {
          if (state.items.find((p) => p.id === product.id)) return state;
          return { items: [...state.items, product] };
        });
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((p) => p.id !== productId)
        }));
      },
      toggleItem: (product) => {
        if (get().isInWishlist(product.id)) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },
      isInWishlist: (productId) => get().items.some((p) => p.id === productId)
    }),
    {
      name: "rvvm-wishlist"
    }
  )
);
function showCartToast(productName) {
  ue.success("Added to cart!", {
    description: productName,
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 16 }),
    duration: 3e3
  });
}
function ProductCard({ product, index = 1 }) {
  const [hovered, setHovered] = reactExports.useState(false);
  const addToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.isInWishlist(product.id));
  const discount = product.originalPrice && product.originalPrice > product.price ? Math.round(
    (1 - Number(product.price) / Number(product.originalPrice)) * 100
  ) : 0;
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showCartToast(product.name);
  };
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };
  const imageSrc = product.images && product.images.length > 0 ? product.images[0] : "/assets/images/placeholder.svg";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `product.item.${index}`,
      className: "group relative bg-card rounded-lg overflow-hidden border border-border transition-smooth",
      style: {
        boxShadow: hovered ? "var(--shadow-hover)" : "var(--shadow-card)",
        transform: hovered ? "translateY(-3px)" : "translateY(0)"
      },
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/product/$productId",
            params: { productId: product.id.toString() },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square overflow-hidden bg-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: imageSrc,
                  alt: product.name,
                  className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
                  loading: "lazy",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 left-2 flex flex-col gap-1", children: [
                product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-accent text-black text-xs font-bold px-2 py-0.5 rounded-sm font-display uppercase tracking-wide", children: "New" }),
                product.isTrending && !product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-sm font-display uppercase tracking-wide", children: "Trending" }),
                discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bg-destructive text-destructive-foreground text-xs font-bold px-2 py-0.5 rounded-sm font-display", children: [
                  "-",
                  discount,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `product.wishlist.${index}`,
                  onClick: handleWishlist,
                  className: "absolute top-2 right-2 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center transition-smooth hover:bg-card",
                  "aria-label": isWishlisted ? "Remove from wishlist" : "Add to wishlist",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Heart,
                    {
                      size: 16,
                      className: isWishlisted ? "text-red-500 fill-red-500" : "text-muted-foreground"
                    }
                  )
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs font-body capitalize mb-0.5", children: product.subcategory || product.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/product/$productId",
              params: { productId: product.id.toString() },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground line-clamp-1 hover:text-accent transition-colors", children: product.name })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                size: 11,
                className: star <= Math.floor(product.rating) ? "text-accent fill-accent" : "text-muted-foreground"
              },
              star
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs font-body", children: [
              "(",
              product.reviewCount.toString(),
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-base text-foreground", children: [
              "₹",
              Number(product.price).toLocaleString("en-IN")
            ] }),
            product.originalPrice && product.originalPrice > product.price && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs line-through font-body", children: [
              "₹",
              Number(product.originalPrice).toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `product.add_to_cart.${index}`,
                onClick: handleAddToCart,
                className: "flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground text-xs font-body font-medium px-3 py-2 rounded-md hover:bg-accent hover:text-black transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 13 }),
                  "Add to Cart"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/product/$productId",
                params: { productId: product.id.toString() },
                "data-ocid": `product.view.${index}`,
                className: "px-3 py-2 border border-border rounded-md text-xs font-body text-muted-foreground hover:text-accent hover:border-accent transition-smooth whitespace-nowrap",
                children: "View"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  ProductCard as P,
  showCartToast as s,
  useWishlistStore as u
};
