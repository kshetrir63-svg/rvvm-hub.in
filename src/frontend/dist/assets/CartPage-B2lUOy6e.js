import { e as useCartStore, f as useNavigate, r as reactExports, j as jsxRuntimeExports, h as ShoppingCart, L as Link, X } from "./index-D_1rkMg6.js";
import { A as ArrowRight } from "./arrow-right-BnSjIgyP.js";
import { M as Minus } from "./minus-CNjcAVdP.js";
import { P as Plus } from "./plus-BXPaDBkJ.js";
import { T as Trash2 } from "./trash-2-CWB8DBWL.js";
import { T as Tag } from "./tag-DKohuhv_.js";
const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 50;
const TAX_RATE = 0.05;
function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const cartCount = useCartStore((s) => s.itemCount());
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = reactExports.useState("");
  const [promoError, setPromoError] = reactExports.useState("");
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );
  const shipping = subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;
  const handleApplyPromo = () => {
    setPromoError("Invalid code. Please try a valid promo code.");
  };
  const handleQtyChange = (productId, val) => {
    const qty = Number.parseInt(val, 10);
    if (!Number.isNaN(qty) && qty > 0) updateQuantity(productId, qty);
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "cart.empty_state",
        className: "min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 bg-background",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 44, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Your cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-center max-w-sm mb-8", children: "Looks like you haven't added any items yet. Explore our collection!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/shop",
              "data-ocid": "cart.start_shopping_button",
              className: "inline-flex items-center gap-2 bg-accent text-black font-display font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-smooth",
              children: [
                "Start Shopping ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-4 lg:px-8 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-xs text-muted-foreground font-body mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-accent transition-colors", children: "Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Cart" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl text-foreground", children: [
        "Shopping Cart",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal text-lg", children: [
          "(",
          cartCount,
          " ",
          cartCount === 1 ? "item" : "items",
          ")"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 lg:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-8 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 bg-muted/50 rounded-lg px-4 py-3 mb-2 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Product" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Quantity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: items.map((item, idx) => {
          var _a;
          const itemSubtotal = Number(item.product.price) * item.quantity;
          const imageSrc = ((_a = item.product.images) == null ? void 0 : _a[0]) ?? "/assets/images/placeholder.svg";
          const position = idx + 1;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `cart.item.${position}`,
              className: "bg-card border border-border rounded-lg overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center px-4 py-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: "/product/$productId",
                        params: { productId: item.productId.toString() },
                        className: "shrink-0",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: imageSrc,
                            alt: item.product.name,
                            className: "w-16 h-16 rounded-md object-cover border border-border",
                            onError: (e) => {
                              e.target.src = "/assets/images/placeholder.svg";
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/product/$productId",
                          params: { productId: item.productId.toString() },
                          className: "font-display font-semibold text-sm text-foreground hover:text-accent transition-colors line-clamp-2",
                          children: item.product.name
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body capitalize px-1.5 py-0.5 bg-muted rounded", children: item.product.category }),
                        item.product.subcategory && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body capitalize px-1.5 py-0.5 bg-muted rounded", children: item.product.subcategory })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center font-body text-sm text-foreground", children: [
                    "₹",
                    Number(item.product.price).toLocaleString("en-IN")
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-lg overflow-hidden", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": `cart.qty_minus.${position}`,
                        onClick: () => updateQuantity(item.productId, item.quantity - 1),
                        className: "w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors text-foreground",
                        "aria-label": "Decrease quantity",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "number",
                        "data-ocid": `cart.qty_input.${position}`,
                        value: item.quantity,
                        onChange: (e) => handleQtyChange(item.productId, e.target.value),
                        min: 1,
                        className: "w-10 h-8 text-center text-sm font-body font-medium bg-transparent border-x border-border focus:outline-none text-foreground"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": `cart.qty_plus.${position}`,
                        onClick: () => updateQuantity(item.productId, item.quantity + 1),
                        className: "w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors text-foreground",
                        "aria-label": "Increase quantity",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 })
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right font-display font-semibold text-sm text-foreground", children: [
                    "₹",
                    itemSubtotal.toLocaleString("en-IN")
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": `cart.delete_button.${position}`,
                      onClick: () => removeItem(item.productId),
                      "aria-label": "Remove item",
                      className: "w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:hidden flex gap-3 p-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/product/$productId",
                      params: { productId: item.productId.toString() },
                      className: "shrink-0",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: imageSrc,
                          alt: item.product.name,
                          className: "w-20 h-20 rounded-md object-cover border border-border",
                          onError: (e) => {
                            e.target.src = "/assets/images/placeholder.svg";
                          }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/product/$productId",
                          params: { productId: item.productId.toString() },
                          className: "font-display font-semibold text-sm text-foreground line-clamp-2 flex-1 min-w-0",
                          children: item.product.name
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "data-ocid": `cart.delete_button.${position}`,
                          onClick: () => removeItem(item.productId),
                          "aria-label": "Remove item",
                          className: "shrink-0 w-7 h-7 flex items-center justify-center rounded text-muted-foreground hover:text-destructive transition-colors",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body capitalize", children: item.product.category }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body text-sm text-muted-foreground", children: [
                        "₹",
                        Number(item.product.price).toLocaleString("en-IN")
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-sm text-foreground", children: [
                        "₹",
                        itemSubtotal.toLocaleString("en-IN")
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-lg overflow-hidden", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(
                            item.productId,
                            item.quantity - 1
                          ),
                          className: "w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors",
                          "aria-label": "Decrease quantity",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 12 })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "number",
                          value: item.quantity,
                          onChange: (e) => handleQtyChange(item.productId, e.target.value),
                          min: 1,
                          className: "w-9 h-7 text-center text-xs font-body bg-transparent border-x border-border focus:outline-none"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(
                            item.productId,
                            item.quantity + 1
                          ),
                          className: "w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors",
                          "aria-label": "Increase quantity",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 })
                        }
                      )
                    ] }) })
                  ] })
                ] })
              ]
            },
            item.productId.toString()
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/shop",
            "data-ocid": "cart.continue_shopping_link",
            className: "inline-flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-accent transition-colors",
            children: "← Continue Shopping"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "cart.order_summary",
          className: "w-full lg:w-80 xl:w-96 shrink-0",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 sticky top-24 shadow-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground mb-5 pb-3 border-b border-border", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm font-body", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  "Subtotal (",
                  cartCount,
                  " items)"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                  "₹",
                  subtotal.toLocaleString("en-IN")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                shipping === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 font-semibold", children: "FREE" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                  "₹",
                  shipping
                ] })
              ] }),
              shipping > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground bg-muted/60 rounded px-2 py-1.5", children: [
                "Add ₹",
                (SHIPPING_THRESHOLD - subtotal + 1).toLocaleString(
                  "en-IN"
                ),
                " ",
                "more for FREE shipping"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Tax (5%)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                  "₹",
                  tax.toLocaleString("en-IN")
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border mt-4 pt-4 flex justify-between items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-base text-foreground", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-accent", children: [
                "₹",
                total.toLocaleString("en-IN")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "promo-code-input",
                  className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-2 block",
                  children: "Promo Code"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tag,
                    {
                      size: 14,
                      className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "promo-code-input",
                      type: "text",
                      "data-ocid": "cart.promo_input",
                      value: promoCode,
                      onChange: (e) => {
                        setPromoCode(e.target.value.toUpperCase());
                        setPromoError("");
                      },
                      placeholder: "Enter code",
                      className: "w-full pl-8 pr-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "cart.apply_promo_button",
                    onClick: handleApplyPromo,
                    className: "px-3 py-2 text-sm font-display font-semibold bg-muted text-foreground rounded-lg hover:bg-accent hover:text-black transition-smooth whitespace-nowrap",
                    children: "Apply"
                  }
                )
              ] }),
              promoError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "cart.promo_error_state",
                  className: "text-destructive text-xs font-body mt-1.5",
                  children: promoError
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "cart.checkout_button",
                onClick: () => navigate({ to: "/checkout" }),
                className: "w-full mt-5 flex items-center justify-center gap-2 bg-accent text-black font-display font-bold text-base py-3.5 rounded-lg hover:opacity-90 transition-smooth shadow-md",
                children: [
                  "Proceed to Checkout ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground font-body", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🔒 Secure" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "📦 Fast Delivery" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "↩ Easy Return" })
            ] })
          ] })
        }
      )
    ] }) })
  ] });
}
export {
  CartPage as default
};
