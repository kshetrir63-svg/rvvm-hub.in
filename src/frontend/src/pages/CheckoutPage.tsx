import { Link, useNavigate } from "@tanstack/react-router";
import {
  Banknote,
  Building2,
  Check,
  ChevronRight,
  CreditCard,
  Loader2,
  MapPin,
  Smartphone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { usePlaceOrder } from "../hooks/use-backend";
import { useCartStore } from "../store/cart";
import type { Order } from "../types";

type Step = 1 | 2 | 3;

interface ShippingForm {
  fullName: string;
  email: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  pincode: string;
  saveAddress: boolean;
}

type PaymentMethod = "cod" | "upi" | "card" | "netbanking";

const INDIAN_STATES = [
  "Maharashtra",
  "Delhi",
  "Karnataka",
  "Tamil Nadu",
  "Gujarat",
  "Rajasthan",
  "Uttar Pradesh",
  "West Bengal",
  "Telangana",
  "Andhra Pradesh",
  "Kerala",
  "Punjab",
  "Haryana",
  "Madhya Pradesh",
  "Bihar",
  "Other",
];

const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 50;
const TAX_RATE = 0.05;

const STEPS = [
  { id: 1, label: "Shipping Address", short: "Shipping" },
  { id: 2, label: "Payment Method", short: "Payment" },
  { id: 3, label: "Review & Confirm", short: "Review" },
];

function StepIndicator({
  currentStep,
  onStepClick,
}: {
  currentStep: Step;
  onStepClick: (step: Step) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {STEPS.map((step, i) => {
        const isDone = currentStep > step.id;
        const isActive = currentStep === step.id;
        return (
          <div key={step.id} className="flex items-center">
            <button
              type="button"
              data-ocid={`checkout.step.${step.id}`}
              onClick={() => isDone && onStepClick(step.id as Step)}
              disabled={!isDone}
              className="flex items-center gap-2 group"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-display font-bold transition-smooth border-2 ${
                  isDone
                    ? "bg-accent border-accent text-black cursor-pointer"
                    : isActive
                      ? "bg-accent/10 border-accent text-accent"
                      : "bg-muted border-border text-muted-foreground"
                }`}
              >
                {isDone ? <Check size={16} strokeWidth={3} /> : step.id}
              </div>
              <span
                className={`hidden sm:block text-sm font-body transition-colors ${
                  isActive
                    ? "text-foreground font-semibold"
                    : isDone
                      ? "text-accent font-medium"
                      : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </button>
            {i < STEPS.length - 1 && (
              <div
                className={`w-12 sm:w-20 h-0.5 mx-2 transition-colors ${
                  currentStep > step.id ? "bg-accent" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function FieldError({ msg }: { msg: string }) {
  return msg ? (
    <p
      data-ocid="checkout.field_error"
      className="text-destructive text-xs mt-1 font-body"
    >
      {msg}
    </p>
  ) : null;
}

function SummaryRow({
  label,
  value,
  bold,
  accent,
}: {
  label: string;
  value: string;
  bold?: boolean;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex justify-between py-1.5 text-sm font-body ${bold ? "border-t border-border mt-2 pt-3" : ""}`}
    >
      <span
        className={
          bold
            ? "font-display font-bold text-foreground"
            : "text-muted-foreground"
        }
      >
        {label}
      </span>
      <span
        className={
          accent
            ? "font-display font-bold text-xl text-accent"
            : bold
              ? "font-display font-bold text-foreground"
              : "font-medium text-foreground"
        }
      >
        {value}
      </span>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const navigate = useNavigate();
  const placeOrderMutation = usePlaceOrder();

  const [step, setStep] = useState<Step>(1);
  const [shipping, setShipping] = useState<ShippingForm>({
    fullName: "",
    email: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    pincode: "",
    saveAddress: false,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ShippingForm, string>>
  >({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [addressOpen, setAddressOpen] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );
  const shippingCost = subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shippingCost + tax;

  useEffect(() => {
    if (items.length === 0) {
      navigate({ to: "/cart" });
    }
  }, [items.length, navigate]);

  const validateShipping = (): boolean => {
    const e: Partial<Record<keyof ShippingForm, string>> = {};
    if (!shipping.fullName.trim()) e.fullName = "Full name is required";
    if (!shipping.email.trim() || !/\S+@\S+\.\S+/.test(shipping.email))
      e.email = "Valid email is required";
    if (!shipping.phone.trim() || !/^\d{10}$/.test(shipping.phone))
      e.phone = "Enter a valid 10-digit phone number";
    if (!shipping.address1.trim()) e.address1 = "Address is required";
    if (!shipping.city.trim()) e.city = "City is required";
    if (!shipping.state) e.state = "Please select a state";
    if (!shipping.pincode.trim() || !/^\d{6}$/.test(shipping.pincode))
      e.pincode = "Enter a valid 6-digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = async () => {
    const orderId = `RVVM${Date.now().toString().slice(-8)}`;
    const order: Order = {
      id: orderId,
      items,
      totalAmount: BigInt(Math.round(total)),
      customerName: shipping.fullName,
      phone: shipping.phone,
      email: shipping.email,
      address: `${shipping.address1}${shipping.address2 ? `, ${shipping.address2}` : ""}`,
      city: shipping.city,
      state: shipping.state,
      pincode: shipping.pincode,
      paymentMethod,
      status: "pending",
      createdAt: BigInt(Date.now()),
    };

    try {
      await placeOrderMutation.mutateAsync(order);
      clearCart();
      navigate({
        to: "/checkout/confirmation",
        search: { orderId, paymentMethod },
      });
    } catch {
      toast.error("Failed to place order. Please try again.");
    }
  };

  const paymentOptions = [
    {
      id: "cod" as PaymentMethod,
      icon: <Banknote size={20} />,
      label: "Cash on Delivery",
      desc: "Pay when delivered",
      badge: "Recommended",
    },
    {
      id: "upi" as PaymentMethod,
      icon: <Smartphone size={20} />,
      label: "UPI",
      desc: "Pay via UPI apps (GPay, PhonePe, Paytm)",
    },
    {
      id: "card" as PaymentMethod,
      icon: <CreditCard size={20} />,
      label: "Credit / Debit Card",
      desc: "Visa, Mastercard, RuPay",
    },
    {
      id: "netbanking" as PaymentMethod,
      icon: <Building2 size={20} />,
      label: "Net Banking",
      desc: "Pay via Internet Banking",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 lg:px-8 py-4">
        <div className="max-w-5xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground font-body mb-2">
            <Link to="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/cart" className="hover:text-accent transition-colors">
              Cart
            </Link>
            <span>/</span>
            <span className="text-foreground">Checkout</span>
          </nav>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Checkout
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
        <StepIndicator currentStep={step} onStepClick={(s) => setStep(s)} />

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Steps Content */}
          <div className="flex-1 min-w-0">
            {/* ── STEP 1: Shipping ── */}
            {step === 1 && (
              <div
                data-ocid="checkout.shipping_section"
                className="bg-card border border-border rounded-xl p-6"
              >
                <h2 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
                  <MapPin size={20} className="text-accent" /> Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-full-name"
                      className="block text-sm font-body font-medium text-foreground mb-1"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="checkout-full-name"
                      type="text"
                      data-ocid="checkout.full_name_input"
                      value={shipping.fullName}
                      onChange={(e) => {
                        setShipping((p) => ({
                          ...p,
                          fullName: e.target.value,
                        }));
                        setErrors((p) => ({ ...p, fullName: "" }));
                      }}
                      placeholder="Rahul Kumar"
                      className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                    />
                    <FieldError msg={errors.fullName ?? ""} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="block text-sm font-body font-medium text-foreground mb-1"
                      >
                        Email <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        data-ocid="checkout.email_input"
                        value={shipping.email}
                        onChange={(e) => {
                          setShipping((p) => ({ ...p, email: e.target.value }));
                          setErrors((p) => ({ ...p, email: "" }));
                        }}
                        placeholder="you@example.com"
                        className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      />
                      <FieldError msg={errors.email ?? ""} />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="block text-sm font-body font-medium text-foreground mb-1"
                      >
                        Phone Number <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        data-ocid="checkout.phone_input"
                        value={shipping.phone}
                        onChange={(e) => {
                          setShipping((p) => ({
                            ...p,
                            phone: e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10),
                          }));
                          setErrors((p) => ({ ...p, phone: "" }));
                        }}
                        placeholder="9876543210"
                        className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      />
                      <FieldError msg={errors.phone ?? ""} />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address1"
                      className="block text-sm font-body font-medium text-foreground mb-1"
                    >
                      Address Line 1 <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="checkout-address1"
                      type="text"
                      data-ocid="checkout.address1_input"
                      value={shipping.address1}
                      onChange={(e) => {
                        setShipping((p) => ({
                          ...p,
                          address1: e.target.value,
                        }));
                        setErrors((p) => ({ ...p, address1: "" }));
                      }}
                      placeholder="House/Flat No., Street, Area"
                      className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                    />
                    <FieldError msg={errors.address1 ?? ""} />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address2"
                      className="block text-sm font-body font-medium text-foreground mb-1"
                    >
                      Address Line 2{" "}
                      <span className="text-muted-foreground text-xs">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="checkout-address2"
                      type="text"
                      data-ocid="checkout.address2_input"
                      value={shipping.address2}
                      onChange={(e) =>
                        setShipping((p) => ({ ...p, address2: e.target.value }))
                      }
                      placeholder="Landmark, Near..."
                      className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="block text-sm font-body font-medium text-foreground mb-1"
                      >
                        City <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        data-ocid="checkout.city_input"
                        value={shipping.city}
                        onChange={(e) => {
                          setShipping((p) => ({ ...p, city: e.target.value }));
                          setErrors((p) => ({ ...p, city: "" }));
                        }}
                        placeholder="Mumbai"
                        className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      />
                      <FieldError msg={errors.city ?? ""} />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-state"
                        className="block text-sm font-body font-medium text-foreground mb-1"
                      >
                        State <span className="text-destructive">*</span>
                      </label>
                      <select
                        id="checkout-state"
                        data-ocid="checkout.state_select"
                        value={shipping.state}
                        onChange={(e) => {
                          setShipping((p) => ({ ...p, state: e.target.value }));
                          setErrors((p) => ({ ...p, state: "" }));
                        }}
                        className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      >
                        <option value="">Select State</option>
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <FieldError msg={errors.state ?? ""} />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-pincode"
                        className="block text-sm font-body font-medium text-foreground mb-1"
                      >
                        PIN Code <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="checkout-pincode"
                        type="text"
                        data-ocid="checkout.pincode_input"
                        value={shipping.pincode}
                        onChange={(e) => {
                          setShipping((p) => ({
                            ...p,
                            pincode: e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 6),
                          }));
                          setErrors((p) => ({ ...p, pincode: "" }));
                        }}
                        placeholder="400001"
                        className="w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      />
                      <FieldError msg={errors.pincode ?? ""} />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      data-ocid="checkout.save_address_checkbox"
                      checked={shipping.saveAddress}
                      onChange={(e) =>
                        setShipping((p) => ({
                          ...p,
                          saveAddress: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 rounded border-input accent-accent"
                    />
                    <span className="text-sm font-body text-muted-foreground">
                      Save this address for later
                    </span>
                  </label>
                </div>

                <button
                  type="button"
                  data-ocid="checkout.next_payment_button"
                  onClick={() => {
                    if (validateShipping()) setStep(2);
                  }}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-accent text-black font-display font-bold py-3.5 rounded-lg hover:opacity-90 transition-smooth"
                >
                  Next: Payment Method <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* ── STEP 2: Payment ── */}
            {step === 2 && (
              <div
                data-ocid="checkout.payment_section"
                className="bg-card border border-border rounded-xl p-6"
              >
                <h2 className="font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2">
                  <CreditCard size={20} className="text-accent" /> Payment
                  Method
                </h2>

                <div className="space-y-3">
                  {paymentOptions.map((opt) => (
                    <label
                      key={opt.id}
                      data-ocid={`checkout.payment_${opt.id}_radio`}
                      className={`flex items-start gap-3 p-4 border-2 rounded-xl cursor-pointer transition-smooth ${
                        paymentMethod === opt.id
                          ? "border-accent bg-accent/5"
                          : "border-border hover:border-accent/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.id}
                        checked={paymentMethod === opt.id}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-0.5 accent-accent"
                      />
                      <div
                        className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                          paymentMethod === opt.id
                            ? "bg-accent text-black"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {opt.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display font-semibold text-sm text-foreground">
                            {opt.label}
                          </span>
                          {opt.badge && (
                            <span className="text-xs font-body font-semibold bg-accent text-black px-2 py-0.5 rounded-full">
                              {opt.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground font-body mt-0.5">
                          {opt.desc}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Card form */}
                {paymentMethod === "card" && (
                  <div
                    data-ocid="checkout.card_form"
                    className="mt-4 p-4 bg-muted/40 rounded-xl space-y-3 border border-border"
                  >
                    <p className="text-xs font-body text-muted-foreground mb-2">
                      🔒 Your card details are secure and encrypted
                    </p>
                    <div>
                      <label
                        htmlFor="checkout-card-number"
                        className="block text-xs font-body font-medium text-foreground mb-1"
                      >
                        Card Number
                      </label>
                      <input
                        id="checkout-card-number"
                        type="text"
                        data-ocid="checkout.card_number_input"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(
                            e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 16)
                              .replace(/(.{4})/g, "$1 ")
                              .trim(),
                          )
                        }
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="checkout-card-expiry"
                          className="block text-xs font-body font-medium text-foreground mb-1"
                        >
                          Expiry
                        </label>
                        <input
                          id="checkout-card-expiry"
                          type="text"
                          data-ocid="checkout.card_expiry_input"
                          value={cardExpiry}
                          onChange={(e) => {
                            const val = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 4);
                            setCardExpiry(
                              val.length > 2
                                ? `${val.slice(0, 2)}/${val.slice(2)}`
                                : val,
                            );
                          }}
                          placeholder="MM/YY"
                          className="w-full px-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="checkout-card-cvv"
                          className="block text-xs font-body font-medium text-foreground mb-1"
                        >
                          CVV
                        </label>
                        <input
                          id="checkout-card-cvv"
                          type="password"
                          data-ocid="checkout.card_cvv_input"
                          value={cardCVV}
                          onChange={(e) =>
                            setCardCVV(
                              e.target.value.replace(/\D/g, "").slice(0, 3),
                            )
                          }
                          placeholder="•••"
                          className="w-full px-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    data-ocid="checkout.back_button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 border-2 border-border rounded-lg font-display font-semibold text-sm text-foreground hover:border-accent hover:text-accent transition-smooth"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    data-ocid="checkout.next_review_button"
                    onClick={() => setStep(3)}
                    className="flex-[2] flex items-center justify-center gap-2 bg-accent text-black font-display font-bold py-3 rounded-lg hover:opacity-90 transition-smooth"
                  >
                    Next: Review Order <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* ── STEP 3: Review ── */}
            {step === 3 && (
              <div data-ocid="checkout.review_section" className="space-y-4">
                {/* Items */}
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-display font-bold text-base text-foreground mb-4">
                    Order Items ({items.length})
                  </h3>
                  <div className="space-y-3">
                    {items.map((item, idx) => {
                      const imageSrc =
                        item.product.images?.[0] ??
                        "/assets/images/placeholder.svg";
                      return (
                        <div
                          key={item.productId.toString()}
                          data-ocid={`checkout.review_item.${idx + 1}`}
                          className="flex items-center gap-3"
                        >
                          <img
                            src={imageSrc}
                            alt={item.product.name}
                            className="w-14 h-14 rounded-md object-cover border border-border shrink-0"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "/assets/images/placeholder.svg";
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-body font-semibold text-sm text-foreground line-clamp-1">
                              {item.product.name}
                            </p>
                            <p className="text-xs text-muted-foreground font-body capitalize">
                              {item.product.category} · Qty: {item.quantity}
                            </p>
                          </div>
                          <span className="font-display font-semibold text-sm text-foreground shrink-0">
                            ₹
                            {(
                              Number(item.product.price) * item.quantity
                            ).toLocaleString("en-IN")}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Shipping recap */}
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <button
                    type="button"
                    data-ocid="checkout.address_toggle"
                    onClick={() => setAddressOpen((o) => !o)}
                    className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/40 transition-colors"
                  >
                    <h3 className="font-display font-bold text-base text-foreground flex items-center gap-2">
                      <MapPin size={16} className="text-accent" /> Shipping
                      Address
                    </h3>
                    <span className="text-xs text-accent font-body">
                      {addressOpen ? "Hide" : "Show"}
                    </span>
                  </button>
                  {addressOpen && (
                    <div className="px-5 pb-4 text-sm font-body text-muted-foreground space-y-0.5">
                      <p className="font-semibold text-foreground">
                        {shipping.fullName}
                      </p>
                      <p>
                        {shipping.address1}
                        {shipping.address2 ? `, ${shipping.address2}` : ""}
                      </p>
                      <p>
                        {shipping.city}, {shipping.state} — {shipping.pincode}
                      </p>
                      <p>
                        📞 {shipping.phone} · ✉️ {shipping.email}
                      </p>
                    </div>
                  )}
                </div>

                {/* Payment recap */}
                <div className="bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-body">
                      Payment
                    </p>
                    <p className="font-display font-semibold text-sm text-foreground capitalize">
                      {
                        paymentOptions.find((p) => p.id === paymentMethod)
                          ?.label
                      }
                    </p>
                  </div>
                </div>

                {/* Price breakdown */}
                <div className="bg-card border border-border rounded-xl px-5 py-4">
                  <SummaryRow
                    label={`Subtotal (${items.length} items)`}
                    value={`₹${subtotal.toLocaleString("en-IN")}`}
                  />
                  <SummaryRow
                    label="Shipping"
                    value={shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                  />
                  <SummaryRow
                    label="Tax (5%)"
                    value={`₹${tax.toLocaleString("en-IN")}`}
                  />
                  <SummaryRow
                    label="Total"
                    value={`₹${total.toLocaleString("en-IN")}`}
                    bold
                    accent
                  />
                </div>

                {/* Place Order */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    data-ocid="checkout.back_button"
                    onClick={() => setStep(2)}
                    className="flex-1 py-3.5 border-2 border-border rounded-lg font-display font-semibold text-sm text-foreground hover:border-accent hover:text-accent transition-smooth"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    data-ocid="checkout.place_order_button"
                    onClick={handlePlaceOrder}
                    disabled={placeOrderMutation.isPending}
                    className="flex-[2] flex items-center justify-center gap-2 bg-accent text-black font-display font-bold text-base py-3.5 rounded-lg hover:opacity-90 transition-smooth disabled:opacity-70 shadow-md"
                  >
                    {placeOrderMutation.isPending ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Placing Order…
                      </>
                    ) : (
                      <>Place Order — ₹{total.toLocaleString("en-IN")}</>
                    )}
                  </button>
                </div>

                {placeOrderMutation.isError && (
                  <p
                    data-ocid="checkout.error_state"
                    className="text-center text-destructive text-sm font-body"
                  >
                    Failed to place order. Please try again.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Compact sidebar summary */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="bg-card border border-border rounded-xl p-5 sticky top-24 shadow-card">
              <h3 className="font-display font-bold text-sm text-foreground mb-3 pb-2 border-b border-border">
                Cart Summary
              </h3>
              <div className="space-y-2 text-sm font-body max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.productId.toString()}
                    className="flex justify-between gap-2"
                  >
                    <span className="text-muted-foreground line-clamp-1 flex-1">
                      {item.product.name}{" "}
                      <span className="text-xs">×{item.quantity}</span>
                    </span>
                    <span className="shrink-0 font-medium text-foreground">
                      ₹
                      {(
                        Number(item.product.price) * item.quantity
                      ).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-border space-y-1.5 text-sm font-body">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span
                    className={
                      shippingCost === 0 ? "text-green-600 font-semibold" : ""
                    }
                  >
                    {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>₹{tax.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border font-display font-bold text-base">
                  <span>Total</span>
                  <span className="text-accent">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
