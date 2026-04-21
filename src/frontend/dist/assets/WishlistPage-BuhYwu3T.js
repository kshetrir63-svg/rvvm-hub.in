import { e as useCartStore, j as jsxRuntimeExports, H as Heart, h as ShoppingCart, L as Link } from "./index-D_1rkMg6.js";
import { u as useWishlistStore, P as ProductCard, s as showCartToast } from "./ProductCard-D3hMDUV2.js";
import { B as Button } from "./button-CX314qqZ.js";
import { T as Trash2 } from "./trash-2-CWB8DBWL.js";
import "./index-BJlNBuhl.js";
import "./utils-2v2HxlWs.js";
function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);
  const handleAddAll = () => {
    for (const p of items) addToCart(p, 1);
    if (items.length > 0) showCartToast(`${items.length} items`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "wishlist.page",
      className: "max-w-7xl mx-auto px-4 py-8 min-h-[60vh]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 mb-8 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 20, className: "text-accent fill-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "My Wishlist" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm font-body", children: [
                items.length,
                " ",
                items.length === 1 ? "item" : "items",
                " saved"
              ] })
            ] })
          ] }),
          items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "wishlist.add_all.primary_button",
              onClick: handleAddAll,
              className: "bg-accent text-black hover:bg-accent/90 font-display font-bold gap-2 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 16 }),
                "Add All to Cart"
              ]
            }
          )
        ] }),
        items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "wishlist.empty_state",
            className: "flex flex-col items-center justify-center py-20 gap-5 bg-muted/30 rounded-2xl border border-border",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 36, className: "text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-1", children: "Your wishlist is empty" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body max-w-xs", children: "Save your favourite products here and come back to them anytime." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "wishlist.shop.link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-accent text-black hover:bg-accent/90 font-display font-bold gap-2 transition-smooth", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 16 }),
                "Start Shopping"
              ] }) })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "wishlist.list",
              className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4",
              children: items.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": `wishlist.item.${i + 1}`,
                  className: "relative group",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i + 1 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": `wishlist.remove.${i + 1}`,
                        onClick: () => removeItem(product.id),
                        "aria-label": `Remove ${product.name} from wishlist`,
                        className: "absolute top-2 left-2 z-10 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth hover:scale-110 shadow-md",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                      }
                    )
                  ]
                },
                product.id.toString()
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex items-center justify-center gap-4 flex-wrap border-t border-border pt-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "wishlist.continue_shopping.link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "font-display font-semibold border-border hover:border-accent hover:text-accent transition-smooth",
                children: "Continue Shopping"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "wishlist.add_all.secondary_button",
                onClick: handleAddAll,
                className: "bg-primary text-primary-foreground hover:bg-accent hover:text-black font-display font-bold gap-2 transition-smooth",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 16 }),
                  "Add All to Cart (",
                  items.length,
                  ")"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  WishlistPage as default
};
