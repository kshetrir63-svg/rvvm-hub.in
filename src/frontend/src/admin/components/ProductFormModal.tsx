import { Plus, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useAdminCreateProduct, useAdminUpdateProduct } from "../hooks";
import type { Category, Product, ProductInput } from "../types";

// ─── Constants ────────────────────────────────────────────────────────────────

const GOLD = "#c9a84c";

const inputStyle: React.CSSProperties = {
  background: "#0f0f0f",
  border: "1px solid #2a2a2a",
  color: "#fff",
};

const labelStyle: React.CSSProperties = {
  color: "#999",
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  display: "block",
  marginBottom: 5,
};

// ─── Field wrapper ────────────────────────────────────────────────────────────

function Field({
  label,
  children,
  required,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <span style={labelStyle}>
        {label}
        {required && <span style={{ color: "#ef4444", marginLeft: 2 }}>*</span>}
      </span>
      {children}
    </div>
  );
}

// ─── Feature tags input ───────────────────────────────────────────────────────

function FeaturesInput({
  features,
  onChange,
}: { features: string[]; onChange: (f: string[]) => void }) {
  const [input, setInput] = useState("");

  const addFeature = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || features.includes(trimmed)) return;
    onChange([...features, trimmed]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addFeature(input);
    }
    if (e.key === "Backspace" && !input && features.length > 0) {
      onChange(features.slice(0, -1));
    }
  };

  return (
    <div>
      <div
        style={{
          background: "#0f0f0f",
          border: "1px solid #2a2a2a",
          borderRadius: 6,
          padding: "6px 8px",
          minHeight: 40,
          display: "flex",
          flexWrap: "wrap",
          gap: 5,
          cursor: "text",
        }}
        onClick={() => {
          const inp = document.getElementById("features-input");
          if (inp) inp.focus();
        }}
        onKeyDown={() => undefined}
        role="presentation"
      >
        {features.map((f) => (
          <span
            key={f}
            style={{
              background: "rgba(201,168,76,0.12)",
              border: "1px solid rgba(201,168,76,0.3)",
              color: GOLD,
              borderRadius: 4,
              fontSize: 11,
              padding: "2px 6px",
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {f}
            <button
              type="button"
              aria-label={`Remove ${f}`}
              onClick={(e) => {
                e.stopPropagation();
                onChange(features.filter((x) => x !== f));
              }}
              style={{
                background: "transparent",
                border: "none",
                color: "#c9a84c80",
                cursor: "pointer",
                padding: 0,
                lineHeight: 1,
              }}
            >
              <X size={10} />
            </button>
          </span>
        ))}
        <input
          id="features-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (input.trim()) addFeature(input);
          }}
          placeholder={
            features.length === 0 ? "Type feature, press Enter…" : ""
          }
          data-ocid="product_form.features_input"
          style={{
            flex: 1,
            minWidth: 120,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#fff",
            fontSize: 13,
            padding: "1px 2px",
          }}
        />
      </div>
      <p style={{ color: "#555", fontSize: 11, marginTop: 3 }}>
        Press Enter or comma to add. Backspace to remove last.
      </p>
    </div>
  );
}

// ─── Image uploader ───────────────────────────────────────────────────────────

function ImageUploader({
  images,
  onChange,
}: { images: string[]; onChange: (imgs: string[]) => void }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const readAsDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      if (!file.type.startsWith("image/")) {
        reject(new Error("Not an image"));
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const addFiles = async (files: FileList | File[]) => {
    const arr = Array.from(files);
    try {
      const urls = await Promise.all(arr.map(readAsDataUrl));
      onChange([...images, ...urls]);
    } catch {
      toast.error("Only image files are accepted");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) addFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  const removeImage = (idx: number) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <button
        type="button"
        onDragEnter={() => setIsDragging(true)}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
        aria-label="Upload product images"
        data-ocid="product_form.dropzone"
        style={{
          border: `2px dashed ${isDragging ? GOLD : "#333"}`,
          background: isDragging ? "rgba(201,168,76,0.04)" : "#0f0f0f",
          borderRadius: 8,
          padding: "16px",
          textAlign: "center",
          cursor: "pointer",
          transition: "border-color 0.15s, background 0.15s",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Upload size={20} style={{ color: "#555", marginBottom: 6 }} />
        <p style={{ color: "#666", fontSize: 12 }}>
          Drop images here or click to browse
        </p>
        <p style={{ color: "#444", fontSize: 11, marginTop: 2 }}>
          PNG, JPG, WEBP supported
        </p>
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleInputChange}
        data-ocid="product_form.upload_button"
      />
      {images.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 10,
          }}
        >
          {images.map((src, i) => (
            <div
              key={src.slice(0, 32)}
              style={{ position: "relative", width: 64, height: 64 }}
            >
              <img
                src={src}
                alt={`Product ${i + 1}`}
                style={{
                  width: 64,
                  height: 64,
                  objectFit: "cover",
                  borderRadius: 6,
                  border: `1px solid ${i === 0 ? GOLD : "#2a2a2a"}`,
                }}
              />
              {i === 0 && (
                <span
                  style={{
                    position: "absolute",
                    bottom: 2,
                    left: 2,
                    background: GOLD,
                    color: "#111",
                    fontSize: 9,
                    fontWeight: 700,
                    padding: "1px 3px",
                    borderRadius: 2,
                  }}
                >
                  MAIN
                </span>
              )}
              <button
                type="button"
                aria-label="Remove image"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(i);
                }}
                style={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: "50%",
                  width: 16,
                  height: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <X size={9} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Toggle switch ────────────────────────────────────────────────────────────

function ToggleBadge({
  label,
  checked,
  onToggle,
  ocid,
}: { label: string; checked: boolean; onToggle: () => void; ocid: string }) {
  const id = `toggle-${ocid}`;
  return (
    <label
      htmlFor={id}
      data-ocid={ocid}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 7,
        cursor: "pointer",
        padding: "6px 10px",
        borderRadius: 6,
        border: `1px solid ${checked ? "rgba(201,168,76,0.4)" : "#2a2a2a"}`,
        background: checked ? "rgba(201,168,76,0.08)" : "#111",
        transition: "border-color 0.15s, background 0.15s",
      }}
    >
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={onToggle}
        style={{ borderColor: checked ? GOLD : "#444" }}
      />
      <span
        style={{
          color: checked ? GOLD : "#777",
          fontSize: 12,
          fontWeight: checked ? 600 : 400,
        }}
      >
        {label}
      </span>
    </label>
  );
}

// ─── Main modal ───────────────────────────────────────────────────────────────

interface ProductFormModalProps {
  product: Product | null;
  categories: Category[];
  onClose: () => void;
}

export default function ProductFormModal({
  product,
  categories,
  onClose,
}: ProductFormModalProps) {
  const createProduct = useAdminCreateProduct();
  const updateProduct = useAdminUpdateProduct();
  const overlayRef = useRef<HTMLDivElement>(null);

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [stock, setStock] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [isNew, setIsNew] = useState(false);
  const [isTrending, setIsTrending] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Subcategory options derived from selected category
  const selectedCategory = categories.find((c) => c.id === category);
  const subcategoryOptions = selectedCategory?.subcategories ?? [];

  // Prefill when editing
  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description);
      setCategory(product.category);
      setSubcategory(product.subcategory);
      setPrice(String(product.price));
      setOriginalPrice(
        product.originalPrice ? String(product.originalPrice) : "",
      );
      setStock(String(product.stock));
      setFeatures([...product.features]);
      setImages([...product.images]);
      setIsNew(product.isNew);
      setIsTrending(product.isTrending);
      setIsFeatured(product.isFeatured);
    } else {
      setName("");
      setDescription("");
      setCategory("");
      setSubcategory("");
      setPrice("");
      setOriginalPrice("");
      setStock("");
      setFeatures([]);
      setImages([]);
      setIsNew(false);
      setIsTrending(false);
      setIsFeatured(false);
    }
    setErrors({});
  }, [product]);

  // Reset subcategory when category changes
  const handleCategoryChange = (val: string) => {
    setCategory(val);
    setSubcategory("");
  };

  // Escape to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Product name is required";
    if (!category) errs.category = "Category is required";
    if (!price || Number(price) <= 0) errs.price = "Valid price is required";
    if (!stock || Number(stock) < 0) errs.stock = "Valid stock is required";
    if (images.length === 0) errs.images = "At least one image is required";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const priceVal = BigInt(Math.max(0, Math.round(Number(price))));
    const origPriceVal = originalPrice
      ? BigInt(Math.max(0, Math.round(Number(originalPrice))))
      : undefined;
    const stockVal = BigInt(Math.max(0, Math.round(Number(stock))));

    const input: ProductInput = {
      name: name.trim(),
      description: description.trim(),
      category,
      subcategory,
      price: priceVal,
      originalPrice: origPriceVal,
      stock: stockVal,
      features,
      images,
      isNew,
      isTrending,
      isFeatured,
      rating: product?.rating ?? 0,
      reviewCount: product?.reviewCount ?? BigInt(0),
    };

    try {
      if (product) {
        await updateProduct.mutateAsync({ id: product.id, input });
        toast.success(`"${name}" updated successfully`);
      } else {
        await createProduct.mutateAsync(input);
        toast.success(`"${name}" created successfully`);
      }
      onClose();
    } catch {
      toast.error("Failed to save product. Please try again.");
    }
  };

  const isPending = createProduct.isPending || updateProduct.isPending;

  const selectStyle: React.CSSProperties = {
    background: "#0f0f0f",
    border: "1px solid #2a2a2a",
    color: "#fff",
    borderRadius: 6,
    padding: "6px 10px",
    fontSize: 13,
    width: "100%",
    height: 36,
    outline: "none",
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: modal overlay click-outside
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)" }}
      data-ocid="product_form.dialog"
    >
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: stop propagation */}
      <div
        className="my-8 w-full max-w-2xl rounded-2xl"
        style={{
          background: "#1a1a1a",
          border: "1px solid #2a2a2a",
          boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid #2a2a2a" }}
        >
          <div>
            <h2 className="text-base font-bold text-white">
              {product ? "Edit Product" : "Add New Product"}
            </h2>
            <p style={{ color: "#555", fontSize: 12, marginTop: 1 }}>
              {product
                ? "Update product details and save changes"
                : "Fill in the details to add a new product"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="product_form.close_button"
            aria-label="Close modal"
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
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-6"
          style={{ display: "flex", flexDirection: "column", gap: 18 }}
        >
          {/* ── Images ──────────────────────────────────────────────── */}
          <Field label="Product Images" required>
            <ImageUploader images={images} onChange={setImages} />
            {errors.images && (
              <p
                data-ocid="product_form.images.field_error"
                style={{ color: "#ef4444", fontSize: 11, marginTop: 3 }}
              >
                {errors.images}
              </p>
            )}
          </Field>

          {/* ── Name ────────────────────────────────────────────────── */}
          <Field label="Product Name" required>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Premium Cotton T-Shirt"
              data-ocid="product_form.name_input"
              className="h-9 text-sm"
              style={inputStyle}
            />
            {errors.name && (
              <p
                data-ocid="product_form.name.field_error"
                style={{ color: "#ef4444", fontSize: 11, marginTop: 3 }}
              >
                {errors.name}
              </p>
            )}
          </Field>

          {/* ── Description ─────────────────────────────────────────── */}
          <Field label="Description">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the product — materials, fit, use case…"
              data-ocid="product_form.description_textarea"
              rows={3}
              style={{
                ...inputStyle,
                borderRadius: 6,
                padding: "8px 10px",
                fontSize: 13,
                width: "100%",
                resize: "vertical",
                lineHeight: 1.5,
                outline: "none",
              }}
            />
          </Field>

          {/* ── Category / Subcategory ───────────────────────────────── */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Category" required>
              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                data-ocid="product_form.category_select"
                style={selectStyle}
              >
                <option value="">Select category…</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p
                  data-ocid="product_form.category.field_error"
                  style={{ color: "#ef4444", fontSize: 11, marginTop: 3 }}
                >
                  {errors.category}
                </p>
              )}
            </Field>

            <Field label="Subcategory">
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                data-ocid="product_form.subcategory_select"
                style={{
                  ...selectStyle,
                  color: subcategoryOptions.length === 0 ? "#555" : "#fff",
                }}
                disabled={subcategoryOptions.length === 0}
              >
                <option value="">
                  {subcategoryOptions.length === 0
                    ? "Select category first"
                    : "Select subcategory…"}
                </option>
                {subcategoryOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          {/* ── Price / MRP / Stock ──────────────────────────────────── */}
          <div className="grid grid-cols-3 gap-4">
            <Field label="Price (₹)" required>
              <Input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="999"
                data-ocid="product_form.price_input"
                className="h-9 text-sm"
                style={inputStyle}
              />
              {errors.price && (
                <p
                  data-ocid="product_form.price.field_error"
                  style={{ color: "#ef4444", fontSize: 11, marginTop: 3 }}
                >
                  {errors.price}
                </p>
              )}
            </Field>

            <Field label="MRP / Original (₹)">
              <Input
                type="number"
                min="0"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="1299 (optional)"
                data-ocid="product_form.mrp_input"
                className="h-9 text-sm"
                style={inputStyle}
              />
            </Field>

            <Field label="Stock Qty" required>
              <Input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="100"
                data-ocid="product_form.stock_input"
                className="h-9 text-sm"
                style={inputStyle}
              />
              {errors.stock && (
                <p
                  data-ocid="product_form.stock.field_error"
                  style={{ color: "#ef4444", fontSize: 11, marginTop: 3 }}
                >
                  {errors.stock}
                </p>
              )}
            </Field>
          </div>

          {/* ── Features ────────────────────────────────────────────── */}
          <Field label="Features / Highlights">
            <FeaturesInput features={features} onChange={setFeatures} />
          </Field>

          {/* ── Badges ──────────────────────────────────────────────── */}
          <div>
            <span style={{ ...labelStyle, marginBottom: 8 }}>
              Product Badges
            </span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <ToggleBadge
                label="🆕 New Arrival"
                checked={isNew}
                onToggle={() => setIsNew((v) => !v)}
                ocid="product_form.is_new.checkbox"
              />
              <ToggleBadge
                label="🔥 Trending"
                checked={isTrending}
                onToggle={() => setIsTrending((v) => !v)}
                ocid="product_form.is_trending.checkbox"
              />
              <ToggleBadge
                label="⭐ Featured"
                checked={isFeatured}
                onToggle={() => setIsFeatured((v) => !v)}
                ocid="product_form.is_featured.checkbox"
              />
            </div>
          </div>

          {/* ── Discount indicator ──────────────────────────────────── */}
          {price && originalPrice && Number(originalPrice) > Number(price) && (
            <div
              style={{
                background: "rgba(74,222,128,0.08)",
                border: "1px solid rgba(74,222,128,0.2)",
                borderRadius: 6,
                padding: "8px 12px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Plus
                size={13}
                style={{ color: "#4ade80", transform: "rotate(45deg)" }}
              />
              <span style={{ color: "#4ade80", fontSize: 12, fontWeight: 600 }}>
                {Math.round(
                  ((Number(originalPrice) - Number(price)) /
                    Number(originalPrice)) *
                    100,
                )}
                % discount — customers will see "₹{price}" vs MRP "₹
                {originalPrice}"
              </span>
            </div>
          )}

          {/* ── Actions ─────────────────────────────────────────────── */}
          <div
            className="flex justify-end gap-3 pt-2"
            style={{ borderTop: "1px solid #2a2a2a" }}
          >
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={isPending}
              data-ocid="product_form.cancel_button"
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
              data-ocid="product_form.submit_button"
              style={{
                background: GOLD,
                color: "#111",
                fontWeight: 700,
                border: "none",
                minWidth: 120,
              }}
            >
              {isPending
                ? "Saving…"
                : product
                  ? "Save Changes"
                  : "Create Product"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
