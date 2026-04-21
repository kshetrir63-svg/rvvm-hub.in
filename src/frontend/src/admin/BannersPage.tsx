import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  ImageOff,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import AdminLayout from "./AdminLayout";
import BannerFormModal from "./components/BannerFormModal";
import {
  useAdminBanners,
  useAdminDeleteBanner,
  useAdminUpdateBanner,
} from "./hooks";
import type { Banner } from "./types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ─── Banner Card ─────────────────────────────────────────────────────────────

interface BannerCardProps {
  banner: Banner;
  index: number;
  total: number;
  onEdit: (b: Banner) => void;
  onDelete: (id: bigint) => void;
  onMoveUp: (b: Banner) => void;
  onMoveDown: (b: Banner) => void;
  onToggleActive: (b: Banner) => void;
}

function BannerCard({
  banner,
  index,
  total,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
  onToggleActive,
}: BannerCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      data-ocid={`banners.item.${index + 1}`}
      className="group flex overflow-hidden rounded-xl transition-all"
      style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
    >
      {/* Image */}
      <div
        className="relative h-40 w-52 shrink-0 overflow-hidden"
        style={{ background: "#0f0f0f" }}
      >
        {imgError || !banner.imageUrl ? (
          <div className="flex h-full w-full items-center justify-center">
            <ImageOff size={28} style={{ color: "#333" }} />
          </div>
        ) : (
          <img
            src={banner.imageUrl}
            alt={banner.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        )}
        {/* Order badge */}
        <div
          className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold"
          style={{ background: "#c9a84c", color: "#000" }}
        >
          {banner.order.toString()}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between px-5 py-4">
        <div>
          <div className="mb-1 flex items-start justify-between gap-2">
            <h3 className="font-semibold text-white leading-tight truncate">
              {banner.title}
            </h3>
            <Badge
              style={
                banner.isActive
                  ? {
                      background: "rgba(74,222,128,0.1)",
                      color: "#4ade80",
                      border: "1px solid rgba(74,222,128,0.15)",
                      flexShrink: 0,
                    }
                  : {
                      background: "rgba(239,68,68,0.1)",
                      color: "#f87171",
                      border: "1px solid rgba(239,68,68,0.15)",
                      flexShrink: 0,
                    }
              }
            >
              {banner.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
          {banner.subtitle && (
            <p
              className="text-sm line-clamp-2 mt-0.5"
              style={{ color: "#888" }}
            >
              {banner.subtitle}
            </p>
          )}
          {banner.ctaText && (
            <span
              className="mt-2 inline-block rounded px-2 py-0.5 text-xs font-medium"
              style={{
                background: "rgba(201,168,76,0.12)",
                color: "#c9a84c",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
            >
              {banner.ctaText}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-xs" style={{ color: "#555" }}>
            Updated {formatDate(banner.updatedAt)}
          </span>

          <div className="flex items-center gap-1">
            {/* Move up/down */}
            <button
              type="button"
              disabled={index === 0}
              onClick={() => onMoveUp(banner)}
              data-ocid={`banners.move_up.${index + 1}`}
              aria-label="Move up"
              className="rounded p-1.5 transition-colors disabled:opacity-30"
              style={{ color: "#666" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#c9a84c";
                e.currentTarget.style.background = "rgba(201,168,76,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#666";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <ChevronUp size={15} />
            </button>
            <button
              type="button"
              disabled={index === total - 1}
              onClick={() => onMoveDown(banner)}
              data-ocid={`banners.move_down.${index + 1}`}
              aria-label="Move down"
              className="rounded p-1.5 transition-colors disabled:opacity-30"
              style={{ color: "#666" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#c9a84c";
                e.currentTarget.style.background = "rgba(201,168,76,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#666";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <ChevronDown size={15} />
            </button>

            {/* Toggle active */}
            <button
              type="button"
              onClick={() => onToggleActive(banner)}
              data-ocid={`banners.toggle_active.${index + 1}`}
              aria-label={banner.isActive ? "Deactivate" : "Activate"}
              className="rounded p-1.5 transition-colors"
              style={{ color: "#666" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#c9a84c";
                e.currentTarget.style.background = "rgba(201,168,76,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#666";
                e.currentTarget.style.background = "transparent";
              }}
            >
              {banner.isActive ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>

            {/* Edit */}
            <button
              type="button"
              onClick={() => onEdit(banner)}
              data-ocid={`banners.edit_button.${index + 1}`}
              aria-label="Edit banner"
              className="rounded p-1.5 transition-colors"
              style={{ color: "#666" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#c9a84c";
                e.currentTarget.style.background = "rgba(201,168,76,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#666";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <Pencil size={15} />
            </button>

            {/* Delete */}
            <button
              type="button"
              onClick={() => onDelete(banner.id)}
              data-ocid={`banners.delete_button.${index + 1}`}
              aria-label="Delete banner"
              className="rounded p-1.5 transition-colors"
              style={{ color: "#666" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#f87171";
                e.currentTarget.style.background = "rgba(239,68,68,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#666";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Delete Confirm ───────────────────────────────────────────────────────────

function DeleteConfirm({
  open,
  onConfirm,
  onCancel,
  isLoading,
}: {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading: boolean;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
      data-ocid="banners.delete_dialog"
    >
      <div
        className="w-full max-w-sm rounded-2xl p-6"
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
      >
        <div
          className="mb-4 flex h-10 w-10 items-center justify-center rounded-full"
          style={{ background: "rgba(239,68,68,0.12)" }}
        >
          <Trash2 size={18} style={{ color: "#f87171" }} />
        </div>
        <h3 className="mb-1 font-semibold text-white">Delete banner?</h3>
        <p className="mb-5 text-sm" style={{ color: "#888" }}>
          This action cannot be undone. The banner will be permanently removed.
        </p>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            disabled={isLoading}
            data-ocid="banners.delete_cancel_button"
            style={{
              border: "1px solid #333",
              color: "#888",
              background: "transparent",
            }}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={onConfirm}
            disabled={isLoading}
            data-ocid="banners.delete_confirm_button"
            style={{ background: "#ef4444", color: "#fff", border: "none" }}
          >
            {isLoading ? "Deleting…" : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BannersPage() {
  const { data: banners = [], isLoading } = useAdminBanners();
  const deleteBanner = useAdminDeleteBanner();
  const updateBanner = useAdminUpdateBanner();

  const [modalOpen, setModalOpen] = useState(false);
  const [editBanner, setEditBanner] = useState<Banner | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const sorted = [...banners].sort((a, b) => Number(a.order) - Number(b.order));

  const handleEdit = (b: Banner) => {
    setEditBanner(b);
    setModalOpen(true);
  };

  const handleAddNew = () => {
    setEditBanner(null);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditBanner(null);
  };

  const handleDelete = async () => {
    if (deleteId === null) return;
    try {
      await deleteBanner.mutateAsync(deleteId);
      toast.success("Banner deleted");
      setDeleteId(null);
    } catch {
      toast.error("Failed to delete banner");
    }
  };

  const handleMoveUp = async (b: Banner) => {
    const idx = sorted.findIndex((x) => x.id === b.id);
    if (idx <= 0) return;
    const prev = sorted[idx - 1];
    try {
      await Promise.all([
        updateBanner.mutateAsync({
          id: b.id,
          input: {
            title: b.title,
            subtitle: b.subtitle,
            ctaText: b.ctaText,
            imageUrl: b.imageUrl,
            isActive: b.isActive,
            order: prev.order,
          },
        }),
        updateBanner.mutateAsync({
          id: prev.id,
          input: {
            title: prev.title,
            subtitle: prev.subtitle,
            ctaText: prev.ctaText,
            imageUrl: prev.imageUrl,
            isActive: prev.isActive,
            order: b.order,
          },
        }),
      ]);
      toast.success("Order updated");
    } catch {
      toast.error("Failed to reorder");
    }
  };

  const handleMoveDown = async (b: Banner) => {
    const idx = sorted.findIndex((x) => x.id === b.id);
    if (idx === -1 || idx >= sorted.length - 1) return;
    const next = sorted[idx + 1];
    try {
      await Promise.all([
        updateBanner.mutateAsync({
          id: b.id,
          input: {
            title: b.title,
            subtitle: b.subtitle,
            ctaText: b.ctaText,
            imageUrl: b.imageUrl,
            isActive: b.isActive,
            order: next.order,
          },
        }),
        updateBanner.mutateAsync({
          id: next.id,
          input: {
            title: next.title,
            subtitle: next.subtitle,
            ctaText: next.ctaText,
            imageUrl: next.imageUrl,
            isActive: next.isActive,
            order: b.order,
          },
        }),
      ]);
      toast.success("Order updated");
    } catch {
      toast.error("Failed to reorder");
    }
  };

  const handleToggleActive = async (b: Banner) => {
    try {
      await updateBanner.mutateAsync({
        id: b.id,
        input: {
          title: b.title,
          subtitle: b.subtitle,
          ctaText: b.ctaText,
          imageUrl: b.imageUrl,
          isActive: !b.isActive,
          order: b.order,
        },
      });
      toast.success(b.isActive ? "Banner deactivated" : "Banner activated");
    } catch {
      toast.error("Failed to update banner");
    }
  };

  return (
    <AdminLayout
      title="Banners"
      actions={
        <Button
          size="sm"
          onClick={handleAddNew}
          data-ocid="banners.add_banner_button"
          style={{ background: "#c9a84c", color: "#000", border: "none" }}
        >
          <Plus size={14} className="mr-1.5" />
          Add Banner
        </Button>
      }
    >
      {/* Stats row */}
      <div className="mb-5 flex items-center gap-4">
        <span className="text-sm" style={{ color: "#666" }}>
          <span className="font-semibold text-white">{banners.length}</span>{" "}
          total
        </span>
        <span style={{ color: "#2a2a2a" }}>•</span>
        <span className="text-sm" style={{ color: "#666" }}>
          <span className="font-semibold" style={{ color: "#4ade80" }}>
            {banners.filter((b) => b.isActive).length}
          </span>{" "}
          active
        </span>
        <span style={{ color: "#2a2a2a" }}>•</span>
        <span className="text-sm" style={{ color: "#666" }}>
          <span className="font-semibold" style={{ color: "#f87171" }}>
            {banners.filter((b) => !b.isActive).length}
          </span>{" "}
          inactive
        </span>
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="space-y-3">
          {["bs1", "bs2", "bs3"].map((k) => (
            <Skeleton
              key={k}
              className="h-40 w-full rounded-xl"
              style={{ background: "#1a1a1a" }}
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && banners.length === 0 && (
        <div
          data-ocid="banners.empty_state"
          className="flex flex-col items-center justify-center rounded-2xl py-20 text-center"
          style={{ border: "2px dashed #2a2a2a" }}
        >
          <div
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
            style={{ background: "#1a1a1a" }}
          >
            <ImageOff size={24} style={{ color: "#555" }} />
          </div>
          <h3 className="mb-1 font-semibold text-white">No banners yet</h3>
          <p className="mb-5 text-sm" style={{ color: "#666" }}>
            Add your first banner to display on the homepage
          </p>
          <Button
            size="sm"
            onClick={handleAddNew}
            data-ocid="banners.empty_add_button"
            style={{ background: "#c9a84c", color: "#000", border: "none" }}
          >
            <Plus size={14} className="mr-1.5" />
            Add Banner
          </Button>
        </div>
      )}

      {/* Banner grid */}
      {!isLoading && banners.length > 0 && (
        <div className="space-y-3">
          {sorted.map((b, i) => (
            <BannerCard
              key={b.id.toString()}
              banner={b}
              index={i}
              total={sorted.length}
              onEdit={handleEdit}
              onDelete={(id) => setDeleteId(id)}
              onMoveUp={handleMoveUp}
              onMoveDown={handleMoveDown}
              onToggleActive={handleToggleActive}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <BannerFormModal
        open={modalOpen}
        onClose={handleModalClose}
        editBanner={editBanner}
      />

      <DeleteConfirm
        open={deleteId !== null}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        isLoading={deleteBanner.isPending}
      />
    </AdminLayout>
  );
}
