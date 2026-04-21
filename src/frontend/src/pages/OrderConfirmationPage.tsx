import { Link, useSearch } from "@tanstack/react-router";
import { CheckCircle2, MessageCircle, ShoppingBag, Truck } from "lucide-react";
import { useEffect } from "react";
import { useCartStore } from "../store/cart";

interface ConfirmationSearch {
  orderId?: string;
  paymentMethod?: string;
}

function addDaysToToday(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function paymentLabel(method?: string): string {
  const map: Record<string, string> = {
    cod: "Cash on Delivery",
    upi: "UPI",
    card: "Credit / Debit Card",
    netbanking: "Net Banking",
  };
  return method ? (map[method] ?? method) : "—";
}

export default function OrderConfirmationPage() {
  const clearCart = useCartStore((s) => s.clearCart);
  const search = useSearch({ strict: false }) as ConfirmationSearch;

  const orderId = search.orderId ?? `RVVM${Date.now().toString().slice(-8)}`;
  const paymentMethod = search.paymentMethod;

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    `Hi RVVM HUB! I just placed an order. Order ID: #${orderId}. Can you help me track it?`,
  )}`;

  return (
    <div className="bg-background min-h-screen flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-lg">
        {/* Success Card */}
        <div
          data-ocid="confirmation.success_card"
          className="bg-card border border-border rounded-2xl overflow-hidden shadow-hover"
        >
          {/* Gold top bar */}
          <div className="h-1.5 bg-accent w-full" />

          {/* Hero */}
          <div className="flex flex-col items-center text-center px-8 pt-10 pb-8">
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-md">
                <CheckCircle2
                  size={44}
                  className="text-black"
                  strokeWidth={2}
                />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            <h1 className="font-display font-bold text-2xl text-foreground mb-2">
              Order Placed Successfully!
            </h1>
            <p className="text-muted-foreground font-body text-sm">
              Thank you for shopping with{" "}
              <span className="text-accent font-semibold">RVVM HUB</span>. We'll
              prepare your order right away.
            </p>
          </div>

          {/* Order Details */}
          <div
            data-ocid="confirmation.order_details"
            className="mx-6 mb-6 bg-muted/50 border border-border rounded-xl divide-y divide-border"
          >
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                <ShoppingBag size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-body">
                  Order ID
                </p>
                <p className="font-display font-bold text-sm text-foreground">
                  #{orderId}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                <Truck size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-body">
                  Estimated Delivery
                </p>
                <p className="font-display font-semibold text-sm text-foreground">
                  {addDaysToToday(3)} – {addDaysToToday(7)}
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  3–7 business days
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                <span className="text-sm">💳</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-body">
                  Payment Method
                </p>
                <p className="font-display font-semibold text-sm text-foreground">
                  {paymentLabel(paymentMethod)}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="px-6 pb-8 space-y-3">
            <Link
              to="/"
              data-ocid="confirmation.continue_shopping_button"
              className="flex w-full items-center justify-center gap-2 bg-accent text-black font-display font-bold py-3.5 rounded-xl hover:opacity-90 transition-smooth text-base"
            >
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="confirmation.whatsapp_link"
              className="flex w-full items-center justify-center gap-2 bg-green-500 text-white font-display font-semibold py-3.5 rounded-xl hover:bg-green-600 transition-smooth text-sm"
            >
              <MessageCircle size={18} />
              Need help? Contact us on WhatsApp
            </a>

            <p className="text-center text-xs text-muted-foreground font-body">
              📦 Track your order status on WhatsApp anytime
            </p>
          </div>
        </div>

        {/* Trust info */}
        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground font-body flex-wrap">
          <span className="flex items-center gap-1">✅ Order Confirmed</span>
          <span className="flex items-center gap-1">🔒 Secure Checkout</span>
          <span className="flex items-center gap-1">↩ Easy Returns</span>
        </div>
      </div>
    </div>
  );
}
