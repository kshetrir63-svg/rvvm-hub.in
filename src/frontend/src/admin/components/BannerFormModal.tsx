import { Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useAdminCreateBanner, useAdminUpdateBanner } from "../hooks";
import type { Banner, BannerInput } from "../types";

interface BannerFormModalProps {
  open: boolean;
  onClose: () => void;
  editBanner?: Banner | null;
}

export default function BannerFormModal({
  open,
  onClose,
  editBanner,
}: BannerFormModalProps) {
  const createBanner = useAdminCreateBanner();
  const updateBanner = useAdminUpdateBanner();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [ctaText, setCtaText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [order, setOrder] = useState("1");
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Reset / prefill form when editBanner changes
  useEffect(() => {
    if (editBanner) {
      setTitle(editBanner.title);
      setSubtitle(editBanner.subtitle);
      setCtaText(editBanner.ctaText);
      setImageUrl(editBanner.imageUrl);
      setImagePreview(editBanner.imageUrl);
      setIsActive(editBanner.isActive);
      setOrder(editBanner.order.toString());
    } else {
      setTitle("");
      setSubtitle("");
      setCtaText("");
      setImageUrl("");
      setImagePreview("");
      setIsActive(true);
      setOrder("1");
    }
  }, [editBanner]);

  // Close on overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const handleFileChange = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    // Store as data URL for object-storage submission
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImageUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileChange(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileChange(file);
  };

  const handleUrlBlur = () => {
    if (imageUrl.startsWith("http")) {
      setImagePreview(imageUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }
    if (!imageUrl.trim()) {
      toast.error("Banner image is required");
      return;
    }

    const orderNum = Number.parseInt(order, 10);
    const input: BannerInput = {
      title: title.trim(),
      subtitle: subtitle.trim(),
      ctaText: ctaText.trim(),
      imageUrl: imageUrl.trim(),
      isActive,
      order: BigInt(Number.isNaN(orderNum) ? 1 : orderNum),
    };

    try {
      if (editBanner) {
        await updateBanner.mutateAsync({ id: editBanner.id, input });
        toast.success("Banner updated");
      } else {
        await createBanner.mutateAsync(input);
        toast.success("Banner created");
      }
      onClose();
    } catch {
      toast.error("Failed to save banner");
    }
  };

  const isPending = createBanner.isPending || updateBanner.isPending;

  if (!open) return null;

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: modal overlay
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
      data-ocid="banners.dialog"
    >
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: stop propagation */}
      <div
        className="w-full max-w-lg rounded-2xl"
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid #2a2a2a" }}
        >
          <h2 className="text-base font-semibold text-white">
            {editBanner ? "Edit Banner" : "Add Banner"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            data-ocid="banners.close_button"
            className="rounded-lg p-1.5 transition-colors"
            style={{ color: "#666" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.background = "#2a2a2a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#666";
              e.currentTarget.style.background = "transparent";
            }}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Image upload */}
          <div>
            <Label
              className="mb-1.5 block text-xs font-medium"
              style={{ color: "#999" }}
            >
              Banner Image *
            </Label>
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: file picker trigger */}
            <div
              onDragEnter={() => setIsDragging(true)}
              onDragLeave={() => setIsDragging(false)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
              data-ocid="banners.dropzone"
              className="relative flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-xl transition-colors"
              style={{
                border: `2px dashed ${isDragging ? "#c9a84c" : "#333"}`,
                background: isDragging ? "rgba(201,168,76,0.05)" : "#111",
              }}
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-28 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 py-6">
                  <Upload size={22} style={{ color: "#555" }} />
                  <p className="text-xs" style={{ color: "#666" }}>
                    Drop image here or click to browse
                  </p>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleInputChange}
              data-ocid="banners.upload_button"
            />
            <div className="mt-2 flex items-center gap-2">
              <div className="h-px flex-1" style={{ background: "#2a2a2a" }} />
              <span className="text-xs" style={{ color: "#555" }}>
                or paste URL
              </span>
              <div className="h-px flex-1" style={{ background: "#2a2a2a" }} />
            </div>
            <Input
              type="url"
              placeholder="https://example.com/banner.jpg"
              value={imageUrl.startsWith("data:") ? "" : imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              onBlur={handleUrlBlur}
              data-ocid="banners.image_url_input"
              className="mt-2 h-8 text-sm"
              style={{
                background: "#0f0f0f",
                border: "1px solid #2a2a2a",
                color: "#fff",
              }}
            />
          </div>

          {/* Title */}
          <div>
            <Label
              htmlFor="banner-title"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: "#999" }}
            >
              Title *
            </Label>
            <Input
              id="banner-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summer Sale — Up to 50% Off"
              data-ocid="banners.title_input"
              className="h-9 text-sm"
              style={{
                background: "#0f0f0f",
                border: "1px solid #2a2a2a",
                color: "#fff",
              }}
              required
            />
          </div>

          {/* Subtitle */}
          <div>
            <Label
              htmlFor="banner-subtitle"
              className="mb-1.5 block text-xs font-medium"
              style={{ color: "#999" }}
            >
              Subtitle
            </Label>
            <Input
              id="banner-subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Shop now and save big on all categories"
              data-ocid="banners.subtitle_input"
              className="h-9 text-sm"
              style={{
                background: "#0f0f0f",
                border: "1px solid #2a2a2a",
                color: "#fff",
              }}
            />
          </div>

          {/* CTA + Order */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label
                htmlFor="banner-cta"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: "#999" }}
              >
                CTA Text
              </Label>
              <Input
                id="banner-cta"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                placeholder="Shop Now"
                data-ocid="banners.cta_input"
                className="h-9 text-sm"
                style={{
                  background: "#0f0f0f",
                  border: "1px solid #2a2a2a",
                  color: "#fff",
                }}
              />
            </div>
            <div>
              <Label
                htmlFor="banner-order"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: "#999" }}
              >
                Display Order
              </Label>
              <Input
                id="banner-order"
                type="number"
                min="1"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                data-ocid="banners.order_input"
                className="h-9 text-sm"
                style={{
                  background: "#0f0f0f",
                  border: "1px solid #2a2a2a",
                  color: "#fff",
                }}
              />
            </div>
          </div>

          {/* Active toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsActive((v) => !v)}
              data-ocid="banners.active_toggle"
              className="relative h-5 w-9 rounded-full transition-colors"
              style={{ background: isActive ? "#c9a84c" : "#333" }}
              aria-label={isActive ? "Deactivate banner" : "Activate banner"}
            >
              <span
                className="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform shadow-sm"
                style={{
                  transform: isActive ? "translateX(16px)" : "translateX(2px)",
                }}
              />
            </button>
            <span
              className="text-sm"
              style={{ color: isActive ? "#c9a84c" : "#666" }}
            >
              {isActive ? "Active" : "Inactive"}
            </span>
          </div>

          {/* Actions */}
          <div
            className="flex justify-end gap-2 pt-2"
            style={{ borderTop: "1px solid #2a2a2a" }}
          >
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={isPending}
              data-ocid="banners.cancel_button"
              style={{
                border: "1px solid #333",
                color: "#888",
                background: "transparent",
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isPending}
              data-ocid="banners.submit_button"
              style={{ background: "#c9a84c", color: "#000", border: "none" }}
            >
              {isPending
                ? "Saving…"
                : editBanner
                  ? "Save Changes"
                  : "Create Banner"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
