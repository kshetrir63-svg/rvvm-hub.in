import { Separator } from "@/components/ui/separator";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Truck,
  User,
  X,
  XCircle,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAdminAddOrderNote,
  useAdminOrderById,
  useAdminUpdateOrderStatus,
} from "../hooks";
import { ORDER_STATUS_OPTIONS } from "../types";
import type { AdminOrder, OrderStatus } from "../types";

// ─── Status badge ──────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<
  string,
  { bg: string; text: string; icon: React.ReactNode }
> = {
  Pending: {
    bg: "rgba(234,179,8,0.15)",
    text: "#c9a84c",
    icon: <Clock size={12} />,
  },
  Confirmed: {
    bg: "rgba(59,130,246,0.15)",
    text: "#60a5fa",
    icon: <CheckCircle2 size={12} />,
  },
  Shipped: {
    bg: "rgba(168,85,247,0.15)",
    text: "#c084fc",
    icon: <Truck size={12} />,
  },
  Delivered: {
    bg: "rgba(34,197,94,0.15)",
    text: "#4ade80",
    icon: <Package size={12} />,
  },
  Completed: {
    bg: "rgba(201,168,76,0.18)",
    text: "#c9a84c",
    icon: <CheckCircle2 size={12} />,
  },
  Cancelled: {
    bg: "rgba(239,68,68,0.15)",
    text: "#f87171",
    icon: <XCircle size={12} />,
  },
};

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_STYLES[status] ?? {
    bg: "rgba(150,150,150,0.15)",
    text: "#aaa",
    icon: null,
  };
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
      style={{ background: s.bg, color: s.text }}
    >
      {s.icon}
      {status}
    </span>
  );
}

// ─── Timeline note ─────────────────────────────────────────────────────────────

function NoteTimeline({
  notes,
}: { notes: Array<{ note: string; addedAt: bigint }> }) {
  if (!notes || notes.length === 0) {
    return (
      <p className="text-xs py-2" style={{ color: "#666" }}>
        No notes yet.
      </p>
    );
  }
  const sorted = [...notes].sort(
    (a, b) => Number(b.addedAt) - Number(a.addedAt),
  );
  return (
    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
      {sorted.map((n, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: static
          key={i}
          className="flex gap-2 rounded p-2"
          style={{ background: "#1e1e1e", borderLeft: "2px solid #c9a84c" }}
        >
          <MessageSquare
            size={14}
            className="mt-0.5 shrink-0"
            style={{ color: "#c9a84c" }}
          />
          <div className="min-w-0">
            <p className="text-xs break-words" style={{ color: "#d4d4d4" }}>
              {n.note}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "#555" }}>
              {new Date(Number(n.addedAt) / 1_000_000).toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Section heading ───────────────────────────────────────────────────────────

function SectionHeading({
  icon,
  label,
}: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <span style={{ color: "#c9a84c" }}>{icon}</span>
      <span
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: "#888" }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Cancel dialog ─────────────────────────────────────────────────────────────

interface CancelPanelProps {
  orderId: string;
  onDone: () => void;
}

function CancelPanel({ orderId, onDone }: CancelPanelProps) {
  const [reason, setReason] = useState("");
  const updateStatus = useAdminUpdateOrderStatus();
  const addNote = useAdminAddOrderNote();

  const handleCancel = async () => {
    if (!reason.trim()) {
      toast.error("Please provide a cancellation reason.");
      return;
    }
    try {
      await addNote.mutateAsync({
        orderId,
        note: `Cancelled — ${reason.trim()}`,
      });
      await updateStatus.mutateAsync({ orderId, status: "Cancelled" });
      toast.success("Order cancelled.");
      onDone();
    } catch {
      toast.error("Failed to cancel order.");
    }
  };

  const busy = updateStatus.isPending || addNote.isPending;

  return (
    <div
      className="rounded p-3 space-y-2 mt-3"
      style={{
        background: "rgba(239,68,68,0.06)",
        border: "1px solid rgba(239,68,68,0.25)",
      }}
      data-ocid="orders.cancel_panel"
    >
      <p className="text-xs font-semibold" style={{ color: "#f87171" }}>
        Cancel Order — provide reason
      </p>
      <textarea
        value={reason}
        onChange={(e) => {
          setReason(e.target.value);
        }}
        rows={2}
        placeholder="Reason for cancellation…"
        className="w-full rounded px-2 py-1.5 text-xs resize-none outline-none"
        style={{
          background: "#1a1a1a",
          border: "1px solid #333",
          color: "#e5e5e5",
        }}
        data-ocid="orders.cancel_reason_textarea"
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleCancel}
          disabled={busy}
          className="flex items-center gap-1 rounded px-3 py-1.5 text-xs font-semibold transition-smooth"
          style={{
            background: "#ef4444",
            color: "#fff",
            opacity: busy ? 0.6 : 1,
          }}
          data-ocid="orders.cancel_confirm_button"
        >
          <XCircle size={12} />
          {busy ? "Cancelling…" : "Confirm Cancel"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="rounded px-3 py-1.5 text-xs font-semibold transition-smooth"
          style={{ background: "#2a2a2a", color: "#aaa" }}
          data-ocid="orders.cancel_abort_button"
        >
          Abort
        </button>
      </div>
    </div>
  );
}

// ─── Main modal ────────────────────────────────────────────────────────────────

interface OrderDetailModalProps {
  orderId: string;
  onClose: () => void;
}

export default function OrderDetailModal({
  orderId,
  onClose,
}: OrderDetailModalProps) {
  const { data: order, isLoading } = useAdminOrderById(orderId);
  const updateStatus = useAdminUpdateOrderStatus();
  const addNote = useAdminAddOrderNote();

  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [noteText, setNoteText] = useState("");
  const [showCancel, setShowCancel] = useState(false);

  // sync selectedStatus when order loads
  const currentStatus = order?.status ?? "";
  const effectiveSelected = selectedStatus || (currentStatus as string);

  const handleUpdateStatus = async () => {
    if (!effectiveSelected || effectiveSelected === currentStatus) return;
    try {
      await updateStatus.mutateAsync({ orderId, status: effectiveSelected });
      toast.success(`Status updated to ${effectiveSelected}`);
    } catch {
      toast.error("Failed to update status.");
    }
  };

  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    try {
      await addNote.mutateAsync({ orderId, note: noteText.trim() });
      setNoteText("");
      toast.success("Note added.");
    } catch {
      toast.error("Failed to add note.");
    }
  };

  const formatDate = (ts: bigint) =>
    new Date(Number(ts) / 1_000_000).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const formatAmount = (a: bigint) =>
    `₹${(Number(a) / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-start justify-end"
      style={{ background: "rgba(0,0,0,0.7)" }}
      data-ocid="orders.dialog"
    >
      {/* Drawer panel */}
      <div
        className="relative flex h-full w-full max-w-xl flex-col overflow-hidden"
        style={{ background: "#161616", borderLeft: "1px solid #2a2a2a" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: "1px solid #2a2a2a", background: "#111" }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-sm font-bold text-white truncate">
              Order #{orderId.slice(-8).toUpperCase()}
            </span>
            {order && <StatusBadge status={order.status as string} />}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded p-1.5 transition-smooth"
            style={{ color: "#888" }}
            data-ocid="orders.close_button"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {isLoading && (
            <div
              className="flex items-center justify-center py-16"
              data-ocid="orders.loading_state"
            >
              <div
                className="h-8 w-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{
                  borderColor: "#c9a84c",
                  borderTopColor: "transparent",
                }}
              />
            </div>
          )}

          {!isLoading && !order && (
            <div
              className="flex flex-col items-center py-16 gap-3"
              data-ocid="orders.error_state"
            >
              <AlertCircle size={32} style={{ color: "#c9a84c" }} />
              <p className="text-sm" style={{ color: "#888" }}>
                Order not found.
              </p>
            </div>
          )}

          {order && (
            <>
              {/* Customer info */}
              <div
                className="rounded-lg p-4 space-y-2"
                style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
              >
                <SectionHeading icon={<User size={14} />} label="Customer" />
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                  <span style={{ color: "#888" }}>Name</span>
                  <span className="font-medium text-white">
                    {order.customerName}
                  </span>
                  <span style={{ color: "#888" }}>Email</span>
                  <span className="text-white truncate">{order.email}</span>
                  <span style={{ color: "#888" }}>Phone</span>
                  <span className="text-white flex items-center gap-1">
                    <Phone size={12} style={{ color: "#c9a84c" }} />
                    {order.phone}
                  </span>
                  <span style={{ color: "#888" }}>Placed</span>
                  <span className="text-white">
                    {formatDate(order.createdAt)}
                  </span>
                  <span style={{ color: "#888" }}>Payment</span>
                  <span className="text-white">{order.paymentMethod}</span>
                  <span style={{ color: "#888" }}>Amount</span>
                  <span className="font-bold" style={{ color: "#c9a84c" }}>
                    {formatAmount(order.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Shipping address */}
              <div
                className="rounded-lg p-4"
                style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
              >
                <SectionHeading
                  icon={<MapPin size={14} />}
                  label="Shipping Address"
                />
                <p className="text-sm text-white leading-relaxed">
                  {order.address}, {order.city}, {order.state} — {order.pincode}
                </p>
              </div>

              {/* Order items */}
              <div
                className="rounded-lg p-4"
                style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
              >
                <SectionHeading
                  icon={<Package size={14} />}
                  label={`Items (${order.items.length})`}
                />
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${String(item.productId)}-${idx}`}
                      className="flex items-center justify-between rounded p-2"
                      style={{
                        background: "#222",
                        border: "1px solid #2a2a2a",
                      }}
                      data-ocid={`orders.item.${idx + 1}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded text-xs font-bold shrink-0"
                          style={{
                            background: "rgba(201,168,76,0.15)",
                            color: "#c9a84c",
                          }}
                        >
                          {idx + 1}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-white truncate">
                            Product #{String(item.productId)}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 ml-4">
                        <span
                          className="rounded px-2 py-0.5 text-xs font-semibold"
                          style={{ background: "#2a2a2a", color: "#c9a84c" }}
                        >
                          ×{String(item.quantity)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator style={{ background: "#2a2a2a" }} />

              {/* Status update */}
              <div
                className="rounded-lg p-4 space-y-3"
                style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
              >
                <SectionHeading
                  icon={<Truck size={14} />}
                  label="Update Status"
                />
                <div className="flex gap-2">
                  <select
                    value={effectiveSelected}
                    onChange={(e) => {
                      setSelectedStatus(e.target.value);
                    }}
                    className="flex-1 rounded px-3 py-2 text-sm outline-none"
                    style={{
                      background: "#222",
                      border: "1px solid #333",
                      color: "#e5e5e5",
                    }}
                    data-ocid="orders.status_select"
                  >
                    {ORDER_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleUpdateStatus}
                    disabled={
                      updateStatus.isPending ||
                      !effectiveSelected ||
                      effectiveSelected === (currentStatus as string)
                    }
                    className="rounded px-4 py-2 text-sm font-semibold transition-smooth"
                    style={{
                      background: "#c9a84c",
                      color: "#111",
                      opacity:
                        updateStatus.isPending ||
                        !effectiveSelected ||
                        effectiveSelected === (currentStatus as string)
                          ? 0.5
                          : 1,
                    }}
                    data-ocid="orders.update_status_button"
                  >
                    {updateStatus.isPending ? "Saving…" : "Update"}
                  </button>
                </div>

                {/* Cancel with reason */}
                {(currentStatus as string) !== "Cancelled" && (
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCancel((v) => !v);
                      }}
                      className="flex items-center gap-1 text-xs transition-smooth"
                      style={{ color: "#f87171" }}
                      data-ocid="orders.cancel_toggle_button"
                    >
                      <XCircle size={13} />
                      {showCancel ? "Hide cancel form" : "Cancel this order…"}
                    </button>
                    {showCancel && (
                      <CancelPanel
                        orderId={orderId}
                        onDone={() => {
                          setShowCancel(false);
                        }}
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Notes timeline */}
              <div
                className="rounded-lg p-4 space-y-3"
                style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
              >
                <SectionHeading
                  icon={<MessageSquare size={14} />}
                  label="Order Notes"
                />
                <NoteTimeline notes={order.notes} />
                <div className="flex gap-2 pt-1">
                  <textarea
                    value={noteText}
                    onChange={(e) => {
                      setNoteText(e.target.value);
                    }}
                    rows={2}
                    placeholder="Add internal note…"
                    className="flex-1 rounded px-2 py-1.5 text-xs resize-none outline-none"
                    style={{
                      background: "#222",
                      border: "1px solid #333",
                      color: "#e5e5e5",
                    }}
                    data-ocid="orders.note_textarea"
                  />
                  <button
                    type="button"
                    onClick={handleAddNote}
                    disabled={addNote.isPending || !noteText.trim()}
                    className="rounded px-3 py-1.5 text-xs font-semibold self-end transition-smooth"
                    style={{
                      background: "#c9a84c",
                      color: "#111",
                      opacity: addNote.isPending || !noteText.trim() ? 0.5 : 1,
                    }}
                    data-ocid="orders.add_note_button"
                  >
                    {addNote.isPending ? "…" : "Add"}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex justify-end gap-2 px-5 py-3 shrink-0"
          style={{ borderTop: "1px solid #2a2a2a", background: "#111" }}
        >
          <button
            type="button"
            onClick={onClose}
            className="rounded px-4 py-2 text-sm font-semibold transition-smooth"
            style={{ background: "#2a2a2a", color: "#aaa" }}
            data-ocid="orders.cancel_button"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
