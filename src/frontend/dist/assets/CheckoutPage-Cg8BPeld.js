import { c as createLucideIcon, e as useCartStore, f as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, C as ChevronRight, i as ue } from "./index-D_1rkMg6.js";
import { g as usePlaceOrder } from "./use-backend-xbZwsaey.js";
import { M as MapPin } from "./map-pin-OM5-OgN6.js";
import { C as Check } from "./check-Esj59FL1.js";
import "./backend-RVtkjY4y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
];
const Banknote = createLucideIcon("banknote", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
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
  "Other"
];
const SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 50;
const TAX_RATE = 0.05;
const STEPS = [
  { id: 1, label: "Shipping Address", short: "Shipping" },
  { id: 2, label: "Payment Method", short: "Payment" },
  { id: 3, label: "Review & Confirm", short: "Review" }
];
function StepIndicator({
  currentStep,
  onStepClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-0 mb-8", children: STEPS.map((step, i) => {
    const isDone = currentStep > step.id;
    const isActive = currentStep === step.id;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": `checkout.step.${step.id}`,
          onClick: () => isDone && onStepClick(step.id),
          disabled: !isDone,
          className: "flex items-center gap-2 group",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-display font-bold transition-smooth border-2 ${isDone ? "bg-accent border-accent text-black cursor-pointer" : isActive ? "bg-accent/10 border-accent text-accent" : "bg-muted border-border text-muted-foreground"}`,
                children: isDone ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16, strokeWidth: 3 }) : step.id
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `hidden sm:block text-sm font-body transition-colors ${isActive ? "text-foreground font-semibold" : isDone ? "text-accent font-medium" : "text-muted-foreground"}`,
                children: step.label
              }
            )
          ]
        }
      ),
      i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-12 sm:w-20 h-0.5 mx-2 transition-colors ${currentStep > step.id ? "bg-accent" : "bg-border"}`
        }
      )
    ] }, step.id);
  }) });
}
function FieldError({ msg }) {
  return msg ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    "p",
    {
      "data-ocid": "checkout.field_error",
      className: "text-destructive text-xs mt-1 font-body",
      children: msg
    }
  ) : null;
}
function SummaryRow({
  label,
  value,
  bold,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex justify-between py-1.5 text-sm font-body ${bold ? "border-t border-border mt-2 pt-3" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: bold ? "font-display font-bold text-foreground" : "text-muted-foreground",
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: accent ? "font-display font-bold text-xl text-accent" : bold ? "font-display font-bold text-foreground" : "font-medium text-foreground",
            children: value
          }
        )
      ]
    }
  );
}
function CheckoutPage() {
  var _a;
  const { items, clearCart } = useCartStore();
  const navigate = useNavigate();
  const placeOrderMutation = usePlaceOrder();
  const [step, setStep] = reactExports.useState(1);
  const [shipping, setShipping] = reactExports.useState({
    fullName: "",
    email: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    pincode: "",
    saveAddress: false
  });
  const [errors, setErrors] = reactExports.useState({});
  const [paymentMethod, setPaymentMethod] = reactExports.useState("cod");
  const [cardNumber, setCardNumber] = reactExports.useState("");
  const [cardExpiry, setCardExpiry] = reactExports.useState("");
  const [cardCVV, setCardCVV] = reactExports.useState("");
  const [addressOpen, setAddressOpen] = reactExports.useState(false);
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );
  const shippingCost = subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shippingCost + tax;
  reactExports.useEffect(() => {
    if (items.length === 0) {
      navigate({ to: "/cart" });
    }
  }, [items.length, navigate]);
  const validateShipping = () => {
    const e = {};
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
    const order = {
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
      createdAt: BigInt(Date.now())
    };
    try {
      await placeOrderMutation.mutateAsync(order);
      clearCart();
      navigate({
        to: "/checkout/confirmation",
        search: { orderId, paymentMethod }
      });
    } catch {
      ue.error("Failed to place order. Please try again.");
    }
  };
  const paymentOptions = [
    {
      id: "cod",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Banknote, { size: 20 }),
      label: "Cash on Delivery",
      desc: "Pay when delivered",
      badge: "Recommended"
    },
    {
      id: "upi",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { size: 20 }),
      label: "UPI",
      desc: "Pay via UPI apps (GPay, PhonePe, Paytm)"
    },
    {
      id: "card",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 20 }),
      label: "Credit / Debit Card",
      desc: "Visa, Mastercard, RuPay"
    },
    {
      id: "netbanking",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 20 }),
      label: "Net Banking",
      desc: "Pay via Internet Banking"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-4 lg:px-8 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-xs text-muted-foreground font-body mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-accent transition-colors", children: "Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/cart", className: "hover:text-accent transition-colors", children: "Cart" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Checkout" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Checkout" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 lg:px-8 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { currentStep: step, onStepClick: (s) => setStep(s) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-8 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "checkout.shipping_section",
              className: "bg-card border border-border rounded-xl p-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 20, className: "text-accent" }),
                  " Shipping Address"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "checkout-full-name",
                        className: "block text-sm font-body font-medium text-foreground mb-1",
                        children: [
                          "Full Name ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "checkout-full-name",
                        type: "text",
                        "data-ocid": "checkout.full_name_input",
                        value: shipping.fullName,
                        onChange: (e) => {
                          setShipping((p) => ({
                            ...p,
                            fullName: e.target.value
                          }));
                          setErrors((p) => ({ ...p, fullName: "" }));
                        },
                        placeholder: "Rahul Kumar",
                        className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.fullName ?? "" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "checkout-email",
                          className: "block text-sm font-body font-medium text-foreground mb-1",
                          children: [
                            "Email ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "checkout-email",
                          type: "email",
                          "data-ocid": "checkout.email_input",
                          value: shipping.email,
                          onChange: (e) => {
                            setShipping((p) => ({ ...p, email: e.target.value }));
                            setErrors((p) => ({ ...p, email: "" }));
                          },
                          placeholder: "you@example.com",
                          className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.email ?? "" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "checkout-phone",
                          className: "block text-sm font-body font-medium text-foreground mb-1",
                          children: [
                            "Phone Number ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "checkout-phone",
                          type: "tel",
                          "data-ocid": "checkout.phone_input",
                          value: shipping.phone,
                          onChange: (e) => {
                            setShipping((p) => ({
                              ...p,
                              phone: e.target.value.replace(/\D/g, "").slice(0, 10)
                            }));
                            setErrors((p) => ({ ...p, phone: "" }));
                          },
                          placeholder: "9876543210",
                          className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.phone ?? "" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "checkout-address1",
                        className: "block text-sm font-body font-medium text-foreground mb-1",
                        children: [
                          "Address Line 1 ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "checkout-address1",
                        type: "text",
                        "data-ocid": "checkout.address1_input",
                        value: shipping.address1,
                        onChange: (e) => {
                          setShipping((p) => ({
                            ...p,
                            address1: e.target.value
                          }));
                          setErrors((p) => ({ ...p, address1: "" }));
                        },
                        placeholder: "House/Flat No., Street, Area",
                        className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.address1 ?? "" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "label",
                      {
                        htmlFor: "checkout-address2",
                        className: "block text-sm font-body font-medium text-foreground mb-1",
                        children: [
                          "Address Line 2",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(Optional)" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "checkout-address2",
                        type: "text",
                        "data-ocid": "checkout.address2_input",
                        value: shipping.address2,
                        onChange: (e) => setShipping((p) => ({ ...p, address2: e.target.value })),
                        placeholder: "Landmark, Near...",
                        className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "checkout-city",
                          className: "block text-sm font-body font-medium text-foreground mb-1",
                          children: [
                            "City ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "checkout-city",
                          type: "text",
                          "data-ocid": "checkout.city_input",
                          value: shipping.city,
                          onChange: (e) => {
                            setShipping((p) => ({ ...p, city: e.target.value }));
                            setErrors((p) => ({ ...p, city: "" }));
                          },
                          placeholder: "Mumbai",
                          className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.city ?? "" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "checkout-state",
                          className: "block text-sm font-body font-medium text-foreground mb-1",
                          children: [
                            "State ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "select",
                        {
                          id: "checkout-state",
                          "data-ocid": "checkout.state_select",
                          value: shipping.state,
                          onChange: (e) => {
                            setShipping((p) => ({ ...p, state: e.target.value }));
                            setErrors((p) => ({ ...p, state: "" }));
                          },
                          className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select State" }),
                            INDIAN_STATES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.state ?? "" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "checkout-pincode",
                          className: "block text-sm font-body font-medium text-foreground mb-1",
                          children: [
                            "PIN Code ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "checkout-pincode",
                          type: "text",
                          "data-ocid": "checkout.pincode_input",
                          value: shipping.pincode,
                          onChange: (e) => {
                            setShipping((p) => ({
                              ...p,
                              pincode: e.target.value.replace(/\D/g, "").slice(0, 6)
                            }));
                            setErrors((p) => ({ ...p, pincode: "" }));
                          },
                          placeholder: "400001",
                          className: "w-full px-3 py-2.5 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent transition-colors"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.pincode ?? "" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer select-none", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "checkbox",
                        "data-ocid": "checkout.save_address_checkbox",
                        checked: shipping.saveAddress,
                        onChange: (e) => setShipping((p) => ({
                          ...p,
                          saveAddress: e.target.checked
                        })),
                        className: "w-4 h-4 rounded border-input accent-accent"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground", children: "Save this address for later" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "checkout.next_payment_button",
                    onClick: () => {
                      if (validateShipping()) setStep(2);
                    },
                    className: "mt-6 w-full flex items-center justify-center gap-2 bg-accent text-black font-display font-bold py-3.5 rounded-lg hover:opacity-90 transition-smooth",
                    children: [
                      "Next: Payment Method ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
                    ]
                  }
                )
              ]
            }
          ),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "checkout.payment_section",
              className: "bg-card border border-border rounded-xl p-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-lg text-foreground mb-5 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 20, className: "text-accent" }),
                  " Payment Method"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: paymentOptions.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    "data-ocid": `checkout.payment_${opt.id}_radio`,
                    className: `flex items-start gap-3 p-4 border-2 rounded-xl cursor-pointer transition-smooth ${paymentMethod === opt.id ? "border-accent bg-accent/5" : "border-border hover:border-accent/40"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "radio",
                          name: "payment",
                          value: opt.id,
                          checked: paymentMethod === opt.id,
                          onChange: () => setPaymentMethod(opt.id),
                          className: "mt-0.5 accent-accent"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${paymentMethod === opt.id ? "bg-accent text-black" : "bg-muted text-muted-foreground"}`,
                          children: opt.icon
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground", children: opt.label }),
                          opt.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold bg-accent text-black px-2 py-0.5 rounded-full", children: opt.badge })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: opt.desc })
                      ] })
                    ]
                  },
                  opt.id
                )) }),
                paymentMethod === "card" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": "checkout.card_form",
                    className: "mt-4 p-4 bg-muted/40 rounded-xl space-y-3 border border-border",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground mb-2", children: "🔒 Your card details are secure and encrypted" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "checkout-card-number",
                            className: "block text-xs font-body font-medium text-foreground mb-1",
                            children: "Card Number"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "checkout-card-number",
                            type: "text",
                            "data-ocid": "checkout.card_number_input",
                            value: cardNumber,
                            onChange: (e) => setCardNumber(
                              e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim()
                            ),
                            placeholder: "1234 5678 9012 3456",
                            className: "w-full px-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "label",
                            {
                              htmlFor: "checkout-card-expiry",
                              className: "block text-xs font-body font-medium text-foreground mb-1",
                              children: "Expiry"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              id: "checkout-card-expiry",
                              type: "text",
                              "data-ocid": "checkout.card_expiry_input",
                              value: cardExpiry,
                              onChange: (e) => {
                                const val = e.target.value.replace(/\D/g, "").slice(0, 4);
                                setCardExpiry(
                                  val.length > 2 ? `${val.slice(0, 2)}/${val.slice(2)}` : val
                                );
                              },
                              placeholder: "MM/YY",
                              className: "w-full px-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "label",
                            {
                              htmlFor: "checkout-card-cvv",
                              className: "block text-xs font-body font-medium text-foreground mb-1",
                              children: "CVV"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              id: "checkout-card-cvv",
                              type: "password",
                              "data-ocid": "checkout.card_cvv_input",
                              value: cardCVV,
                              onChange: (e) => setCardCVV(
                                e.target.value.replace(/\D/g, "").slice(0, 3)
                              ),
                              placeholder: "•••",
                              className: "w-full px-3 py-2 text-sm font-body border border-input rounded-lg bg-background focus:outline-none focus:border-accent"
                            }
                          )
                        ] })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "checkout.back_button",
                      onClick: () => setStep(1),
                      className: "flex-1 py-3 border-2 border-border rounded-lg font-display font-semibold text-sm text-foreground hover:border-accent hover:text-accent transition-smooth",
                      children: "← Back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "checkout.next_review_button",
                      onClick: () => setStep(3),
                      className: "flex-[2] flex items-center justify-center gap-2 bg-accent text-black font-display font-bold py-3 rounded-lg hover:opacity-90 transition-smooth",
                      children: [
                        "Next: Review Order ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
                      ]
                    }
                  )
                ] })
              ]
            }
          ),
          step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "checkout.review_section", className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-base text-foreground mb-4", children: [
                "Order Items (",
                items.length,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: items.map((item, idx) => {
                var _a2;
                const imageSrc = ((_a2 = item.product.images) == null ? void 0 : _a2[0]) ?? "/assets/images/placeholder.svg";
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": `checkout.review_item.${idx + 1}`,
                    className: "flex items-center gap-3",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: imageSrc,
                          alt: item.product.name,
                          className: "w-14 h-14 rounded-md object-cover border border-border shrink-0",
                          onError: (e) => {
                            e.target.src = "/assets/images/placeholder.svg";
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground line-clamp-1", children: item.product.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body capitalize", children: [
                          item.product.category,
                          " · Qty: ",
                          item.quantity
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-semibold text-sm text-foreground shrink-0", children: [
                        "₹",
                        (Number(item.product.price) * item.quantity).toLocaleString("en-IN")
                      ] })
                    ]
                  },
                  item.productId.toString()
                );
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "checkout.address_toggle",
                  onClick: () => setAddressOpen((o) => !o),
                  className: "w-full flex items-center justify-between px-5 py-4 hover:bg-muted/40 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-base text-foreground flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-accent" }),
                      " Shipping Address"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-accent font-body", children: addressOpen ? "Hide" : "Show" })
                  ]
                }
              ),
              addressOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-4 text-sm font-body text-muted-foreground space-y-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: shipping.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  shipping.address1,
                  shipping.address2 ? `, ${shipping.address2}` : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  shipping.city,
                  ", ",
                  shipping.state,
                  " — ",
                  shipping.pincode
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "📞 ",
                  shipping.phone,
                  " · ✉️ ",
                  shipping.email
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center text-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 18 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Payment" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground capitalize", children: (_a = paymentOptions.find((p) => p.id === paymentMethod)) == null ? void 0 : _a.label })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl px-5 py-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  label: `Subtotal (${items.length} items)`,
                  value: `₹${subtotal.toLocaleString("en-IN")}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  label: "Shipping",
                  value: shippingCost === 0 ? "FREE" : `₹${shippingCost}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  label: "Tax (5%)",
                  value: `₹${tax.toLocaleString("en-IN")}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  label: "Total",
                  value: `₹${total.toLocaleString("en-IN")}`,
                  bold: true,
                  accent: true
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "checkout.back_button",
                  onClick: () => setStep(2),
                  className: "flex-1 py-3.5 border-2 border-border rounded-lg font-display font-semibold text-sm text-foreground hover:border-accent hover:text-accent transition-smooth",
                  children: "← Back"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "checkout.place_order_button",
                  onClick: handlePlaceOrder,
                  disabled: placeOrderMutation.isPending,
                  className: "flex-[2] flex items-center justify-center gap-2 bg-accent text-black font-display font-bold text-base py-3.5 rounded-lg hover:opacity-90 transition-smooth disabled:opacity-70 shadow-md",
                  children: placeOrderMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 18, className: "animate-spin" }),
                    "Placing Order…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    "Place Order — ₹",
                    total.toLocaleString("en-IN")
                  ] })
                }
              )
            ] }),
            placeOrderMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                "data-ocid": "checkout.error_state",
                className: "text-center text-destructive text-sm font-body",
                children: "Failed to place order. Please try again."
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full lg:w-72 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 sticky top-24 shadow-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground mb-3 pb-2 border-b border-border", children: "Cart Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 text-sm font-body max-h-48 overflow-y-auto", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex justify-between gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground line-clamp-1 flex-1", children: [
                  item.product.name,
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", children: [
                    "×",
                    item.quantity
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0 font-medium text-foreground", children: [
                  "₹",
                  (Number(item.product.price) * item.quantity).toLocaleString("en-IN")
                ] })
              ]
            },
            item.productId.toString()
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border space-y-1.5 text-sm font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "₹",
                subtotal.toLocaleString("en-IN")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: shippingCost === 0 ? "text-green-600 font-semibold" : "",
                  children: shippingCost === 0 ? "FREE" : `₹${shippingCost}`
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Tax" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "₹",
                tax.toLocaleString("en-IN")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-2 border-t border-border font-display font-bold text-base", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent", children: [
                "₹",
                total.toLocaleString("en-IN")
              ] })
            ] })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  CheckoutPage as default
};
