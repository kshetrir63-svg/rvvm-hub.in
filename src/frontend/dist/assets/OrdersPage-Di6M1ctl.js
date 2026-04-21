import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, X, P as Phone, T as Truck, i as ue, a as Search, m as ChevronDown } from "./index-D_1rkMg6.js";
import { i as useAdminOrderById, j as useAdminUpdateOrderStatus, k as useAdminAddOrderNote, l as useAdminOrders, A as AdminLayout } from "./hooks-BXiqpp6W.js";
import { P as Primitive } from "./index-Bze1yzaL.js";
import { c as cn } from "./utils-2v2HxlWs.js";
import { O as ORDER_STATUS_OPTIONS } from "./types-C15_kjJ0.js";
import { U as User } from "./user-mW91aQWg.js";
import { M as MapPin } from "./map-pin-OM5-OgN6.js";
import { P as Package } from "./package-BnLh3B25.js";
import { C as CircleX } from "./circle-x-DOVrnil8.js";
import { C as CircleCheck } from "./circle-check-BtRUBBRB.js";
import { C as Clock } from "./clock-APPX5ayv.js";
import { E as Eye } from "./eye-MfcZLBHZ.js";
import "./grid-3x3-CpD8Sg3Q.js";
import "./backend-RVtkjY4y.js";
import "./index-BJlNBuhl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
  ["path", { d: "M7 20V4", key: "1yoxec" }],
  ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
  ["path", { d: "M17 4v16", key: "7dpous" }]
];
const ArrowDownUp = createLucideIcon("arrow-down-up", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const STATUS_STYLES$1 = {
  Pending: {
    bg: "rgba(234,179,8,0.15)",
    text: "#c9a84c",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12 })
  },
  Confirmed: {
    bg: "rgba(59,130,246,0.15)",
    text: "#60a5fa",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12 })
  },
  Shipped: {
    bg: "rgba(168,85,247,0.15)",
    text: "#c084fc",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 12 })
  },
  Delivered: {
    bg: "rgba(34,197,94,0.15)",
    text: "#4ade80",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 12 })
  },
  Completed: {
    bg: "rgba(201,168,76,0.18)",
    text: "#c9a84c",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12 })
  },
  Cancelled: {
    bg: "rgba(239,68,68,0.15)",
    text: "#f87171",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 12 })
  }
};
function StatusBadge$1({ status }) {
  const s = STATUS_STYLES$1[status] ?? {
    bg: "rgba(150,150,150,0.15)",
    text: "#aaa",
    icon: null
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
      style: { background: s.bg, color: s.text },
      children: [
        s.icon,
        status
      ]
    }
  );
}
function NoteTimeline({
  notes
}) {
  if (!notes || notes.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs py-2", style: { color: "#666" }, children: "No notes yet." });
  }
  const sorted = [...notes].sort(
    (a, b) => Number(b.addedAt) - Number(a.addedAt)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-40 overflow-y-auto pr-1", children: sorted.map((n, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex gap-2 rounded p-2",
      style: { background: "#1e1e1e", borderLeft: "2px solid #c9a84c" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MessageSquare,
          {
            size: 14,
            className: "mt-0.5 shrink-0",
            style: { color: "#c9a84c" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs break-words", style: { color: "#d4d4d4" }, children: n.note }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-0.5", style: { color: "#555" }, children: new Date(Number(n.addedAt) / 1e6).toLocaleString("en-IN") })
        ] })
      ]
    },
    i
  )) });
}
function SectionHeading({
  icon,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#c9a84c" }, children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "text-xs font-semibold uppercase tracking-wider",
        style: { color: "#888" },
        children: label
      }
    )
  ] });
}
function CancelPanel({ orderId, onDone }) {
  const [reason, setReason] = reactExports.useState("");
  const updateStatus = useAdminUpdateOrderStatus();
  const addNote = useAdminAddOrderNote();
  const handleCancel = async () => {
    if (!reason.trim()) {
      ue.error("Please provide a cancellation reason.");
      return;
    }
    try {
      await addNote.mutateAsync({
        orderId,
        note: `Cancelled — ${reason.trim()}`
      });
      await updateStatus.mutateAsync({ orderId, status: "Cancelled" });
      ue.success("Order cancelled.");
      onDone();
    } catch {
      ue.error("Failed to cancel order.");
    }
  };
  const busy = updateStatus.isPending || addNote.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded p-3 space-y-2 mt-3",
      style: {
        background: "rgba(239,68,68,0.06)",
        border: "1px solid rgba(239,68,68,0.25)"
      },
      "data-ocid": "orders.cancel_panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold", style: { color: "#f87171" }, children: "Cancel Order — provide reason" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: reason,
            onChange: (e) => {
              setReason(e.target.value);
            },
            rows: 2,
            placeholder: "Reason for cancellation…",
            className: "w-full rounded px-2 py-1.5 text-xs resize-none outline-none",
            style: {
              background: "#1a1a1a",
              border: "1px solid #333",
              color: "#e5e5e5"
            },
            "data-ocid": "orders.cancel_reason_textarea"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleCancel,
              disabled: busy,
              className: "flex items-center gap-1 rounded px-3 py-1.5 text-xs font-semibold transition-smooth",
              style: {
                background: "#ef4444",
                color: "#fff",
                opacity: busy ? 0.6 : 1
              },
              "data-ocid": "orders.cancel_confirm_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 12 }),
                busy ? "Cancelling…" : "Confirm Cancel"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onDone,
              className: "rounded px-3 py-1.5 text-xs font-semibold transition-smooth",
              style: { background: "#2a2a2a", color: "#aaa" },
              "data-ocid": "orders.cancel_abort_button",
              children: "Abort"
            }
          )
        ] })
      ]
    }
  );
}
function OrderDetailModal({
  orderId,
  onClose
}) {
  const { data: order, isLoading } = useAdminOrderById(orderId);
  const updateStatus = useAdminUpdateOrderStatus();
  const addNote = useAdminAddOrderNote();
  const [selectedStatus, setSelectedStatus] = reactExports.useState("");
  const [noteText, setNoteText] = reactExports.useState("");
  const [showCancel, setShowCancel] = reactExports.useState(false);
  const currentStatus = (order == null ? void 0 : order.status) ?? "";
  const effectiveSelected = selectedStatus || currentStatus;
  const handleUpdateStatus = async () => {
    if (!effectiveSelected || effectiveSelected === currentStatus) return;
    try {
      await updateStatus.mutateAsync({ orderId, status: effectiveSelected });
      ue.success(`Status updated to ${effectiveSelected}`);
    } catch {
      ue.error("Failed to update status.");
    }
  };
  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    try {
      await addNote.mutateAsync({ orderId, note: noteText.trim() });
      setNoteText("");
      ue.success("Note added.");
    } catch {
      ue.error("Failed to add note.");
    }
  };
  const formatDate2 = (ts) => new Date(Number(ts) / 1e6).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
  const formatAmount2 = (a) => `₹${(Number(a) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
  return (
    /* Backdrop */
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-start justify-end",
        style: { background: "rgba(0,0,0,0.7)" },
        "data-ocid": "orders.dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative flex h-full w-full max-w-xl flex-col overflow-hidden",
            style: { background: "#161616", borderLeft: "1px solid #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-5 py-4 shrink-0",
                  style: { borderBottom: "1px solid #2a2a2a", background: "#111" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-white truncate", children: [
                        "Order #",
                        orderId.slice(-8).toUpperCase()
                      ] }),
                      order && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge$1, { status: order.status })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        className: "shrink-0 rounded p-1.5 transition-smooth",
                        style: { color: "#888" },
                        "data-ocid": "orders.close_button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-5 py-4 space-y-5", children: [
                isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex items-center justify-center py-16",
                    "data-ocid": "orders.loading_state",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-8 w-8 rounded-full border-2 border-t-transparent animate-spin",
                        style: {
                          borderColor: "#c9a84c",
                          borderTopColor: "transparent"
                        }
                      }
                    )
                  }
                ),
                !isLoading && !order && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center py-16 gap-3",
                    "data-ocid": "orders.error_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 32, style: { color: "#c9a84c" } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "#888" }, children: "Order not found." })
                    ]
                  }
                ),
                order && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg p-4 space-y-2",
                      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 14 }), label: "Customer" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1 text-sm", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Name" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-white", children: order.customerName }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Email" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white truncate", children: order.email }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Phone" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white flex items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 12, style: { color: "#c9a84c" } }),
                            order.phone
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Placed" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: formatDate2(order.createdAt) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Payment" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: order.paymentMethod }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Amount" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold", style: { color: "#c9a84c" }, children: formatAmount2(order.totalAmount) })
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg p-4",
                      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SectionHeading,
                          {
                            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14 }),
                            label: "Shipping Address"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-white leading-relaxed", children: [
                          order.address,
                          ", ",
                          order.city,
                          ", ",
                          order.state,
                          " — ",
                          order.pincode
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg p-4",
                      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SectionHeading,
                          {
                            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 14 }),
                            label: `Items (${order.items.length})`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: order.items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex items-center justify-between rounded p-2",
                            style: {
                              background: "#222",
                              border: "1px solid #2a2a2a"
                            },
                            "data-ocid": `orders.item.${idx + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    className: "flex h-8 w-8 items-center justify-center rounded text-xs font-bold shrink-0",
                                    style: {
                                      background: "rgba(201,168,76,0.15)",
                                      color: "#c9a84c"
                                    },
                                    children: idx + 1
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-white truncate", children: [
                                  "Product #",
                                  String(item.productId)
                                ] }) })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 ml-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "span",
                                {
                                  className: "rounded px-2 py-0.5 text-xs font-semibold",
                                  style: { background: "#2a2a2a", color: "#c9a84c" },
                                  children: [
                                    "×",
                                    String(item.quantity)
                                  ]
                                }
                              ) })
                            ]
                          },
                          `${String(item.productId)}-${idx}`
                        )) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { style: { background: "#2a2a2a" } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg p-4 space-y-3",
                      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SectionHeading,
                          {
                            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 14 }),
                            label: "Update Status"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "select",
                            {
                              value: effectiveSelected,
                              onChange: (e) => {
                                setSelectedStatus(e.target.value);
                              },
                              className: "flex-1 rounded px-3 py-2 text-sm outline-none",
                              style: {
                                background: "#222",
                                border: "1px solid #333",
                                color: "#e5e5e5"
                              },
                              "data-ocid": "orders.status_select",
                              children: ORDER_STATUS_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handleUpdateStatus,
                              disabled: updateStatus.isPending || !effectiveSelected || effectiveSelected === currentStatus,
                              className: "rounded px-4 py-2 text-sm font-semibold transition-smooth",
                              style: {
                                background: "#c9a84c",
                                color: "#111",
                                opacity: updateStatus.isPending || !effectiveSelected || effectiveSelected === currentStatus ? 0.5 : 1
                              },
                              "data-ocid": "orders.update_status_button",
                              children: updateStatus.isPending ? "Saving…" : "Update"
                            }
                          )
                        ] }),
                        currentStatus !== "Cancelled" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "button",
                            {
                              type: "button",
                              onClick: () => {
                                setShowCancel((v) => !v);
                              },
                              className: "flex items-center gap-1 text-xs transition-smooth",
                              style: { color: "#f87171" },
                              "data-ocid": "orders.cancel_toggle_button",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 13 }),
                                showCancel ? "Hide cancel form" : "Cancel this order…"
                              ]
                            }
                          ),
                          showCancel && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            CancelPanel,
                            {
                              orderId,
                              onDone: () => {
                                setShowCancel(false);
                              }
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg p-4 space-y-3",
                      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SectionHeading,
                          {
                            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 14 }),
                            label: "Order Notes"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(NoteTimeline, { notes: order.notes }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "textarea",
                            {
                              value: noteText,
                              onChange: (e) => {
                                setNoteText(e.target.value);
                              },
                              rows: 2,
                              placeholder: "Add internal note…",
                              className: "flex-1 rounded px-2 py-1.5 text-xs resize-none outline-none",
                              style: {
                                background: "#222",
                                border: "1px solid #333",
                                color: "#e5e5e5"
                              },
                              "data-ocid": "orders.note_textarea"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handleAddNote,
                              disabled: addNote.isPending || !noteText.trim(),
                              className: "rounded px-3 py-1.5 text-xs font-semibold self-end transition-smooth",
                              style: {
                                background: "#c9a84c",
                                color: "#111",
                                opacity: addNote.isPending || !noteText.trim() ? 0.5 : 1
                              },
                              "data-ocid": "orders.add_note_button",
                              children: addNote.isPending ? "…" : "Add"
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex justify-end gap-2 px-5 py-3 shrink-0",
                  style: { borderTop: "1px solid #2a2a2a", background: "#111" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: onClose,
                      className: "rounded px-4 py-2 text-sm font-semibold transition-smooth",
                      style: { background: "#2a2a2a", color: "#aaa" },
                      "data-ocid": "orders.cancel_button",
                      children: "Close"
                    }
                  )
                }
              )
            ]
          }
        )
      }
    )
  );
}
const STATUS_STYLES = {
  Pending: { bg: "rgba(234,179,8,0.15)", text: "#c9a84c" },
  Confirmed: { bg: "rgba(59,130,246,0.15)", text: "#60a5fa" },
  Shipped: { bg: "rgba(168,85,247,0.15)", text: "#c084fc" },
  Delivered: { bg: "rgba(34,197,94,0.15)", text: "#4ade80" },
  Completed: { bg: "rgba(201,168,76,0.18)", text: "#c9a84c" },
  Cancelled: { bg: "rgba(239,68,68,0.15)", text: "#f87171" }
};
function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] ?? {
    bg: "rgba(150,150,150,0.15)",
    text: "#aaa"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
      style: { background: s.bg, color: s.text },
      children: status
    }
  );
}
function SummaryCards({ orders }) {
  const counts = reactExports.useMemo(() => {
    const map = {};
    for (const o of orders) {
      map[o.status] = (map[o.status] ?? 0) + 1;
    }
    return map;
  }, [orders]);
  const cards = [
    { label: "Total", value: orders.length, color: "#c9a84c" },
    { label: "Pending", value: counts.Pending ?? 0, color: "#c9a84c" },
    { label: "Confirmed", value: counts.Confirmed ?? 0, color: "#60a5fa" },
    { label: "Shipped", value: counts.Shipped ?? 0, color: "#c084fc" },
    { label: "Delivered", value: counts.Delivered ?? 0, color: "#4ade80" },
    { label: "Cancelled", value: counts.Cancelled ?? 0, color: "#f87171" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-5", children: cards.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg px-4 py-3",
      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mb-1", style: { color: "#666" }, children: c.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold", style: { color: c.color }, children: c.value })
      ]
    },
    c.label
  )) });
}
function TableSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "orders.loading_state", children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "h-12 rounded animate-pulse",
      style: { background: "#1e1e1e" }
    },
    i
  )) });
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function formatAmount(a) {
  return `₹${(Number(a) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}
const ALL_TABS = ["All", ...ORDER_STATUS_OPTIONS.map((o) => o.value)];
function OrdersPage() {
  const { data: orders = [], isLoading } = useAdminOrders();
  const [activeTab, setActiveTab] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const [sortField, setSortField] = reactExports.useState("date");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [selectedOrderId, setSelectedOrderId] = reactExports.useState(null);
  const [showSort, setShowSort] = reactExports.useState(false);
  const filtered = reactExports.useMemo(() => {
    let list = [...orders];
    if (activeTab !== "All") {
      list = list.filter((o) => o.status === activeTab);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (o) => o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q)
      );
    }
    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      list = list.filter((o) => Number(o.createdAt) / 1e6 >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime() + 864e5;
      list = list.filter((o) => Number(o.createdAt) / 1e6 <= to);
    }
    list.sort((a, b) => {
      let cmp = 0;
      if (sortField === "date") cmp = Number(a.createdAt) - Number(b.createdAt);
      else if (sortField === "total")
        cmp = Number(a.totalAmount) - Number(b.totalAmount);
      else if (sortField === "status")
        cmp = a.status.localeCompare(b.status);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [orders, activeTab, search, sortField, sortDir, dateFrom, dateTo]);
  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => d === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
    setShowSort(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    AdminLayout,
    {
      title: "Orders",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", style: { color: "#666" }, children: [
        filtered.length,
        " of ",
        orders.length,
        " orders"
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryCards, { orders }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg mb-4 p-3 flex flex-wrap gap-3 items-center",
            style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative flex-1 min-w-[180px]",
                  "data-ocid": "orders.search_input",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Search,
                      {
                        size: 14,
                        className: "absolute left-2.5 top-1/2 -translate-y-1/2",
                        style: { color: "#555" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "text",
                        value: search,
                        onChange: (e) => {
                          setSearch(e.target.value);
                        },
                        placeholder: "Search order ID or customer…",
                        className: "w-full rounded pl-8 pr-3 py-2 text-sm outline-none",
                        style: {
                          background: "#222",
                          border: "1px solid #333",
                          color: "#e5e5e5"
                        }
                      }
                    ),
                    search && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          setSearch("");
                        },
                        className: "absolute right-2 top-1/2 -translate-y-1/2",
                        style: { color: "#555" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14, style: { color: "#666" } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "date",
                    value: dateFrom,
                    onChange: (e) => {
                      setDateFrom(e.target.value);
                    },
                    className: "rounded px-2 py-2 text-xs outline-none",
                    style: {
                      background: "#222",
                      border: "1px solid #333",
                      color: "#e5e5e5"
                    },
                    "data-ocid": "orders.date_from_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#555" }, children: "to" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "date",
                    value: dateTo,
                    onChange: (e) => {
                      setDateTo(e.target.value);
                    },
                    className: "rounded px-2 py-2 text-xs outline-none",
                    style: {
                      background: "#222",
                      border: "1px solid #333",
                      color: "#e5e5e5"
                    },
                    "data-ocid": "orders.date_to_input"
                  }
                ),
                (dateFrom || dateTo) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setDateFrom("");
                      setDateTo("");
                    },
                    style: { color: "#555" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setShowSort((v) => !v);
                    },
                    className: "flex items-center gap-1.5 rounded px-3 py-2 text-xs font-medium transition-smooth",
                    style: {
                      background: "#222",
                      border: "1px solid #333",
                      color: "#c9a84c"
                    },
                    "data-ocid": "orders.sort_toggle",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownUp, { size: 13 }),
                      "Sort: ",
                      sortField,
                      " ",
                      sortDir === "asc" ? "↑" : "↓",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 })
                    ]
                  }
                ),
                showSort && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute right-0 top-full mt-1 z-20 rounded-lg py-1 min-w-[160px]",
                    style: {
                      background: "#1e1e1e",
                      border: "1px solid #333",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.5)"
                    },
                    "data-ocid": "orders.sort_dropdown",
                    children: ["date", "total", "status"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          toggleSort(f);
                        },
                        className: "flex w-full items-center justify-between px-3 py-2 text-xs transition-smooth",
                        style: { color: sortField === f ? "#c9a84c" : "#aaa" },
                        "data-ocid": `orders.sort_option_${f}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "capitalize", children: f }),
                          sortField === f && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: sortDir === "asc" ? "↑" : "↓" })
                        ]
                      },
                      f
                    ))
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex overflow-x-auto gap-0 mb-4 rounded-lg",
            style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
            "data-ocid": "orders.filter.tab",
            children: ALL_TABS.map((tab) => {
              const count = tab === "All" ? orders.length : orders.filter((o) => o.status === tab).length;
              const active = activeTab === tab;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setActiveTab(tab);
                  },
                  className: "flex items-center gap-1.5 whitespace-nowrap px-4 py-2.5 text-xs font-medium transition-smooth first:rounded-l-lg last:rounded-r-lg",
                  style: {
                    background: active ? "rgba(201,168,76,0.15)" : "transparent",
                    color: active ? "#c9a84c" : "#888",
                    borderBottom: active ? "2px solid #c9a84c" : "2px solid transparent"
                  },
                  "data-ocid": `orders.tab_${tab.toLowerCase()}`,
                  children: [
                    tab,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "rounded-full px-1.5 py-0 text-xs",
                        style: {
                          background: active ? "rgba(201,168,76,0.25)" : "#2a2a2a",
                          color: active ? "#c9a84c" : "#555"
                        },
                        children: count
                      }
                    )
                  ]
                },
                tab
              );
            })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg overflow-hidden",
            style: { border: "1px solid #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "grid text-xs font-semibold uppercase tracking-wider px-4 py-2.5",
                  style: {
                    gridTemplateColumns: "minmax(80px,1fr) 1.5fr 100px 60px 90px 90px 100px 52px",
                    background: "#111",
                    color: "#666",
                    borderBottom: "1px solid #2a2a2a"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Order ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Customer" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Date" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Items" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: "Total" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Payment" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
                  ]
                }
              ),
              isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, {}) }),
              !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center py-16 gap-3",
                  "data-ocid": "orders.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 36, style: { color: "#333" } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "#555" }, children: "No orders found" }),
                    (search || activeTab !== "All") && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          setSearch("");
                          setActiveTab("All");
                        },
                        className: "text-xs px-3 py-1.5 rounded transition-smooth",
                        style: { background: "#2a2a2a", color: "#c9a84c" },
                        children: "Clear filters"
                      }
                    )
                  ]
                }
              ),
              !isLoading && filtered.map((order, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "grid items-center px-4 py-3 transition-smooth",
                  style: {
                    gridTemplateColumns: "minmax(80px,1fr) 1.5fr 100px 60px 90px 90px 100px 52px",
                    borderBottom: "1px solid #1e1e1e",
                    background: idx % 2 === 0 ? "#161616" : "#181818"
                  },
                  "data-ocid": `orders.row.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "font-mono text-xs font-semibold truncate",
                        style: { color: "#c9a84c" },
                        children: [
                          "#",
                          order.id.slice(-8).toUpperCase()
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 pr-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-white truncate", children: order.customerName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs truncate", style: { color: "#555" }, children: order.email })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#888" }, children: formatDate(order.createdAt) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-sm text-white", children: order.items.length }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-right text-sm font-semibold",
                        style: { color: "#c9a84c" },
                        children: formatAmount(order.totalAmount)
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-xs", style: { color: "#888" }, children: order.paymentMethod }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: order.status }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          setSelectedOrderId(order.id);
                        },
                        className: "flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium transition-smooth",
                        style: {
                          background: "rgba(201,168,76,0.1)",
                          color: "#c9a84c"
                        },
                        "data-ocid": `orders.view_button.${idx + 1}`,
                        "aria-label": `View order ${order.id}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 13 })
                      }
                    ) })
                  ]
                },
                order.id
              ))
            ]
          }
        ),
        selectedOrderId && /* @__PURE__ */ jsxRuntimeExports.jsx(
          OrderDetailModal,
          {
            orderId: selectedOrderId,
            onClose: () => {
              setSelectedOrderId(null);
            }
          }
        ),
        showSort && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "fixed inset-0 z-10",
            role: "presentation",
            onClick: () => {
              setShowSort(false);
            },
            onKeyDown: (e) => {
              if (e.key === "Escape") setShowSort(false);
            }
          }
        )
      ]
    }
  );
}
export {
  OrdersPage as default
};
