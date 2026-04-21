import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { useCartStore } from "../store/cart";

const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 50;
const TAX_RATE = 0.05;

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const cartCount = useCartStore((s) => s.itemCount());
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState("");
  const [promoError, setPromoError] = useState("");

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );
  const shipping = subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;

  const handleApplyPromo = () => {
    setPromoError("Invalid code. Please try a valid promo code.");
  };

  const handleQtyChange = (productId: bigint, val: string) => {
    const qty = Number.parseInt(val, 10);
    if (!Number.isNaN(qty) && qty > 0) updateQuantity(productId, qty);
  };

  if (items.length === 0) {
    return (
      <div
        data-ocid="cart.empty_state"
        className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 bg-background"
      >
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
          <ShoppingCart size={44} className="text-muted-foreground" />
        </div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-2">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground font-body text-center max-w-sm mb-8">
          Looks like you haven't added any items yet. Explore our collection!
        </p>
        <Link
          to="/shop"
          data-ocid="cart.start_shopping_button"
          className="inline-flex items-center gap-2 bg-accent text-black font-display font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-smooth"
        >
          Start Shopping <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb + Header */}
      <div className="bg-card border-b border-border px-4 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground font-body mb-2">
            <Link to="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-foreground">Cart</span>
          </nav>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Shopping Cart{" "}
            <span className="text-muted-foreground font-normal text-lg">
              ({cartCount} {cartCount === 1 ? "item" : "items"})
            </span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Cart Items */}
          <div className="flex-1 min-w-0">
            {/* Desktop Table Header */}
            <div className="hidden lg:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 bg-muted/50 rounded-lg px-4 py-3 mb-2 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider">
              <span>Product</span>
              <span className="text-center">Price</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Subtotal</span>
              <span />
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => {
                const itemSubtotal = Number(item.product.price) * item.quantity;
                const imageSrc =
                  item.product.images?.[0] ?? "/assets/images/placeholder.svg";
                const position = idx + 1;

                return (
                  <div
                    key={item.productId.toString()}
                    data-ocid={`cart.item.${position}`}
                    className="bg-card border border-border rounded-lg overflow-hidden"
                  >
                    {/* Desktop row */}
                    <div className="hidden lg:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center px-4 py-4">
                      {/* Product */}
                      <div className="flex items-center gap-3 min-w-0">
                        <Link
                          to="/product/$productId"
                          params={{ productId: item.productId.toString() }}
                          className="shrink-0"
                        >
                          <img
                            src={imageSrc}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-md object-cover border border-border"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "/assets/images/placeholder.svg";
                            }}
                          />
                        </Link>
                        <div className="min-w-0">
                          <Link
                            to="/product/$productId"
                            params={{ productId: item.productId.toString() }}
                            className="font-display font-semibold text-sm text-foreground hover:text-accent transition-colors line-clamp-2"
                          >
                            {item.product.name}
                          </Link>
                          <div className="flex items-center gap-1.5 mt-1">
                            <span className="text-xs text-muted-foreground font-body capitalize px-1.5 py-0.5 bg-muted rounded">
                              {item.product.category}
                            </span>
                            {item.product.subcategory && (
                              <span className="text-xs text-muted-foreground font-body capitalize px-1.5 py-0.5 bg-muted rounded">
                                {item.product.subcategory}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      {/* Price */}
                      <div className="text-center font-body text-sm text-foreground">
                        ₹{Number(item.product.price).toLocaleString("en-IN")}
                      </div>
                      {/* Quantity */}
                      <div className="flex items-center justify-center">
                        <div className="flex items-center border border-border rounded-lg overflow-hidden">
                          <button
                            type="button"
                            data-ocid={`cart.qty_minus.${position}`}
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors text-foreground"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <input
                            type="number"
                            data-ocid={`cart.qty_input.${position}`}
                            value={item.quantity}
                            onChange={(e) =>
                              handleQtyChange(item.productId, e.target.value)
                            }
                            min={1}
                            className="w-10 h-8 text-center text-sm font-body font-medium bg-transparent border-x border-border focus:outline-none text-foreground"
                          />
                          <button
                            type="button"
                            data-ocid={`cart.qty_plus.${position}`}
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors text-foreground"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      {/* Subtotal */}
                      <div className="text-right font-display font-semibold text-sm text-foreground">
                        ₹{itemSubtotal.toLocaleString("en-IN")}
                      </div>
                      {/* Remove */}
                      <button
                        type="button"
                        data-ocid={`cart.delete_button.${position}`}
                        onClick={() => removeItem(item.productId)}
                        aria-label="Remove item"
                        className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Mobile card */}
                    <div className="lg:hidden flex gap-3 p-3">
                      <Link
                        to="/product/$productId"
                        params={{ productId: item.productId.toString() }}
                        className="shrink-0"
                      >
                        <img
                          src={imageSrc}
                          alt={item.product.name}
                          className="w-20 h-20 rounded-md object-cover border border-border"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/assets/images/placeholder.svg";
                          }}
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <Link
                            to="/product/$productId"
                            params={{ productId: item.productId.toString() }}
                            className="font-display font-semibold text-sm text-foreground line-clamp-2 flex-1 min-w-0"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            data-ocid={`cart.delete_button.${position}`}
                            onClick={() => removeItem(item.productId)}
                            aria-label="Remove item"
                            className="shrink-0 w-7 h-7 flex items-center justify-center rounded text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <span className="text-xs text-muted-foreground font-body capitalize">
                          {item.product.category}
                        </span>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-body text-sm text-muted-foreground">
                            ₹
                            {Number(item.product.price).toLocaleString("en-IN")}
                          </span>
                          <span className="font-display font-bold text-sm text-foreground">
                            ₹{itemSubtotal.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div className="flex items-center mt-2">
                          <div className="flex items-center border border-border rounded-lg overflow-hidden">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity - 1,
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                handleQtyChange(item.productId, e.target.value)
                              }
                              min={1}
                              className="w-9 h-7 text-center text-xs font-body bg-transparent border-x border-border focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity + 1,
                                )
                              }
                              className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Continue Shopping */}
            <div className="mt-4">
              <Link
                to="/shop"
                data-ocid="cart.continue_shopping_link"
                className="inline-flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-accent transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div
            data-ocid="cart.order_summary"
            className="w-full lg:w-80 xl:w-96 shrink-0"
          >
            <div className="bg-card border border-border rounded-xl p-5 sticky top-24 shadow-card">
              <h2 className="font-display font-bold text-lg text-foreground mb-5 pb-3 border-b border-border">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm font-body">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Subtotal ({cartCount} items)
                  </span>
                  <span className="font-medium text-foreground">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    <span className="font-medium text-foreground">
                      ₹{shipping}
                    </span>
                  )}
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-muted-foreground bg-muted/60 rounded px-2 py-1.5">
                    Add ₹
                    {(SHIPPING_THRESHOLD - subtotal + 1).toLocaleString(
                      "en-IN",
                    )}{" "}
                    more for FREE shipping
                  </p>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (5%)</span>
                  <span className="font-medium text-foreground">
                    ₹{tax.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="border-t border-border mt-4 pt-4 flex justify-between items-center">
                <span className="font-display font-bold text-base text-foreground">
                  Total
                </span>
                <span className="font-display font-bold text-xl text-accent">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Promo Code */}
              <div className="mt-5">
                <label
                  htmlFor="promo-code-input"
                  className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-2 block"
                >
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      size={14}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      id="promo-code-input"
                      type="text"
                      data-ocid="cart.promo_input"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value.toUpperCase());
                        setPromoError("");
                      }}
                      placeholder="Enter code"
                      className="w-full pl-8 pr-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <button
                    type="button"
                    data-ocid="cart.apply_promo_button"
                    onClick={handleApplyPromo}
                    className="px-3 py-2 text-sm font-display font-semibold bg-muted text-foreground rounded-lg hover:bg-accent hover:text-black transition-smooth whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p
                    data-ocid="cart.promo_error_state"
                    className="text-destructive text-xs font-body mt-1.5"
                  >
                    {promoError}
                  </p>
                )}
              </div>

              {/* CTA */}
              <button
                type="button"
                data-ocid="cart.checkout_button"
                onClick={() => navigate({ to: "/checkout" })}
                className="w-full mt-5 flex items-center justify-center gap-2 bg-accent text-black font-display font-bold text-base py-3.5 rounded-lg hover:opacity-90 transition-smooth shadow-md"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              {/* Trust badges */}
              <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground font-body">
                <span>🔒 Secure</span>
                <span>📦 Fast Delivery</span>
                <span>↩ Easy Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
