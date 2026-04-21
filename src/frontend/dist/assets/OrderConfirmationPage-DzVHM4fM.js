import { e as useCartStore, u as useSearch, r as reactExports, j as jsxRuntimeExports, T as Truck, L as Link, M as MessageCircle } from "./index-D_1rkMg6.js";
import { C as CircleCheck } from "./circle-check-BtRUBBRB.js";
import { S as ShoppingBag } from "./shopping-bag-Gs-uBBHB.js";
function addDaysToToday(days) {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function paymentLabel(method) {
  const map = {
    cod: "Cash on Delivery",
    upi: "UPI",
    card: "Credit / Debit Card",
    netbanking: "Net Banking"
  };
  return method ? map[method] ?? method : "—";
}
function OrderConfirmationPage() {
  const clearCart = useCartStore((s) => s.clearCart);
  const search = useSearch({ strict: false });
  const orderId = search.orderId ?? `RVVM${Date.now().toString().slice(-8)}`;
  const paymentMethod = search.paymentMethod;
  reactExports.useEffect(() => {
    clearCart();
  }, [clearCart]);
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    `Hi RVVM HUB! I just placed an order. Order ID: #${orderId}. Can you help me track it?`
  )}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-screen flex items-start justify-center py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "confirmation.success_card",
        className: "bg-card border border-border rounded-2xl overflow-hidden shadow-hover",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-accent w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center px-8 pt-10 pb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleCheck,
                {
                  size: 44,
                  className: "text-black",
                  strokeWidth: 2
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-bounce", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs", children: "✓" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Order Placed Successfully!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground font-body text-sm", children: [
              "Thank you for shopping with",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: "RVVM HUB" }),
              ". We'll prepare your order right away."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "confirmation.order_details",
              className: "mx-6 mb-6 bg-muted/50 border border-border rounded-xl divide-y divide-border",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 16 }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Order ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-sm text-foreground", children: [
                      "#",
                      orderId
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 16 }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Estimated Delivery" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-sm text-foreground", children: [
                      addDaysToToday(3),
                      " – ",
                      addDaysToToday(7)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "3–7 business days" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "💳" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Payment Method" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: paymentLabel(paymentMethod) })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-8 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                "data-ocid": "confirmation.continue_shopping_button",
                className: "flex w-full items-center justify-center gap-2 bg-accent text-black font-display font-bold py-3.5 rounded-xl hover:opacity-90 transition-smooth text-base",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 18 }),
                  "Continue Shopping"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: whatsappUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-ocid": "confirmation.whatsapp_link",
                className: "flex w-full items-center justify-center gap-2 bg-green-500 text-white font-display font-semibold py-3.5 rounded-xl hover:bg-green-600 transition-smooth text-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
                  "Need help? Contact us on WhatsApp"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground font-body", children: "📦 Track your order status on WhatsApp anytime" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground font-body flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-1", children: "✅ Order Confirmed" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-1", children: "🔒 Secure Checkout" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-1", children: "↩ Easy Returns" })
    ] })
  ] }) });
}
export {
  OrderConfirmationPage as default
};
