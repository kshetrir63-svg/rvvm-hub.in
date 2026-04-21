import { Plus, Tag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { toast } from "sonner";
import { useAdminCreateCategory, useAdminUpdateCategory } from "../hooks";
import type { Category, CategoryInput } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  editing?: Category | null;
}

// Predefined emoji options for quick pick
const EMOJI_PRESETS = [
  "👗",
  "💄",
  "📱",
  "🏠",
  "💍",
  "👶",
  "🎁",
  "🚗",
  "👟",
  "📚",
  "🍳",
  "🔧",
  "🎮",
  "🏋️",
  "🌸",
  "🎨",
  "🛒",
  "🧴",
  "🪴",
  "🛍️",
  "⌚",
  "💻",
  "🎧",
  "🧸",
];

export default function CategoryFormModal({ open, onClose, editing }: Props) {
  const create = useAdminCreateCategory();
  const update = useAdminUpdateCategory();

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🛒");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [subcategories, setSubcategories] = useState<string[]>([]);
  const [newSub, setNewSub] = useState("");
  const idRef = useRef<HTMLInputElement>(null);

  // Prefill when editing changes or modal opens
  useEffect(() => {
    if (editing) {
      setId(editing.id);
      setName(editing.name);
      setIcon(editing.icon);
      setSubcategories([...editing.subcategories]);
    } else {
      setId("");
      setName("");
      setIcon("🛒");
      setSubcategories([]);
    }
    setNewSub("");
    setShowEmojiPicker(false);
  }, [editing]);

  // Focus first field when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => idRef.current?.focus(), 60);
    }
  }, [open]);

  function handleAddSub() {
    const trimmed = newSub.trim();
    if (!trimmed) return;
    if (subcategories.includes(trimmed)) {
      toast.error("Subcategory already exists");
      return;
    }
    setSubcategories((prev) => [...prev, trimmed]);
    setNewSub("");
  }

  function handleRemoveSub(sub: string) {
    setSubcategories((prev) => prev.filter((s) => s !== sub));
  }

  function handleSubKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSub();
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!id.trim()) {
      toast.error("Category ID is required");
      return;
    }
    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }

    const input: CategoryInput = {
      id: id.trim(),
      name: name.trim(),
      icon: icon.trim() || "🛒",
      subcategories,
    };

    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, input });
        toast.success("Category updated");
      } else {
        await create.mutateAsync(input);
        toast.success("Category created");
      }
      onClose();
    } catch {
      toast.error("Failed to save category");
    }
  }

  if (!open) return null;

  const isPending = create.isPending || update.isPending;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
      data-ocid="category_form.dialog"
    >
      <div
        className="w-full max-w-lg rounded-xl shadow-2xl flex flex-col max-h-[90vh]"
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
      >
        {/* Header */}
        <div
          className="flex h-12 items-center justify-between px-5 shrink-0"
          style={{ borderBottom: "1px solid #2a2a2a" }}
        >
          <h2 className="text-sm font-semibold text-white">
            {editing ? "Edit Category" : "Add New Category"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            data-ocid="category_form.close_button"
            className="flex h-7 w-7 items-center justify-center rounded transition-colors"
            style={{ color: "#666" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#c9a84c";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#666";
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col flex-1 overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* ID + Name row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="cat-id"
                  className="text-xs font-medium"
                  style={{ color: "#a0a0a0" }}
                >
                  Category ID <span style={{ color: "#c9a84c" }}>*</span>
                </label>
                <input
                  id="cat-id"
                  ref={idRef}
                  type="text"
                  value={id}
                  onChange={(e) => {
                    setId(e.target.value);
                  }}
                  placeholder="e.g. fashion"
                  disabled={!!editing}
                  data-ocid="category_form.id_input"
                  className="w-full rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none transition-colors disabled:opacity-50"
                  style={{ background: "#111", border: "1px solid #333" }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#c9a84c";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#333";
                  }}
                />
                {editing && (
                  <p className="text-xs" style={{ color: "#555" }}>
                    ID cannot be changed
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="cat-name"
                  className="text-xs font-medium"
                  style={{ color: "#a0a0a0" }}
                >
                  Display Name <span style={{ color: "#c9a84c" }}>*</span>
                </label>
                <input
                  id="cat-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                  placeholder="e.g. Fashion"
                  data-ocid="category_form.name_input"
                  className="w-full rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none transition-colors"
                  style={{ background: "#111", border: "1px solid #333" }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#c9a84c";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#333";
                  }}
                />
              </div>
            </div>

            {/* Icon */}
            <div className="space-y-1.5">
              <label
                htmlFor="cat-icon"
                className="text-xs font-medium"
                style={{ color: "#a0a0a0" }}
              >
                Icon (emoji or image URL)
              </label>
              <div className="flex gap-2">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-xl"
                  style={{ background: "#111", border: "1px solid #333" }}
                >
                  {icon}
                </div>
                <input
                  id="cat-icon"
                  type="text"
                  value={icon}
                  onChange={(e) => {
                    setIcon(e.target.value);
                  }}
                  placeholder="Emoji or image URL"
                  data-ocid="category_form.icon_input"
                  className="flex-1 rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none"
                  style={{ background: "#111", border: "1px solid #333" }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#c9a84c";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#333";
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowEmojiPicker((p) => !p);
                  }}
                  data-ocid="category_form.emoji_picker_toggle"
                  className="rounded px-3 py-2 text-xs font-medium transition-colors"
                  style={{
                    background: showEmojiPicker
                      ? "rgba(201,168,76,0.15)"
                      : "#1f1f1f",
                    border: "1px solid #333",
                    color: showEmojiPicker ? "#c9a84c" : "#a0a0a0",
                  }}
                >
                  Quick Pick
                </button>
              </div>
              {showEmojiPicker && (
                <div
                  className="grid grid-cols-8 gap-1 rounded-lg p-2"
                  style={{ background: "#111", border: "1px solid #2a2a2a" }}
                >
                  {EMOJI_PRESETS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      aria-label={`Select emoji ${em}`}
                      onClick={() => {
                        setIcon(em);
                        setShowEmojiPicker(false);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded text-lg transition-colors"
                      style={{
                        background:
                          icon === em ? "rgba(201,168,76,0.2)" : "transparent",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(201,168,76,0.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          icon === em ? "rgba(201,168,76,0.2)" : "transparent";
                      }}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Subcategories */}
            <div className="space-y-2">
              <label
                htmlFor="cat-sub-input"
                className="text-xs font-medium"
                style={{ color: "#a0a0a0" }}
              >
                Subcategories ({subcategories.length})
              </label>

              {/* Add input */}
              <div className="flex gap-2">
                <input
                  id="cat-sub-input"
                  type="text"
                  value={newSub}
                  onChange={(e) => {
                    setNewSub(e.target.value);
                  }}
                  onKeyDown={handleSubKeyDown}
                  placeholder="Add subcategory…"
                  data-ocid="category_form.subcategory_input"
                  className="flex-1 rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none"
                  style={{ background: "#111", border: "1px solid #333" }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#c9a84c";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#333";
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddSub}
                  aria-label="Add subcategory"
                  data-ocid="category_form.add_subcategory_button"
                  disabled={!newSub.trim()}
                  className="flex h-9 w-9 items-center justify-center rounded transition-colors disabled:opacity-40"
                  style={{
                    background: "rgba(201,168,76,0.15)",
                    border: "1px solid rgba(201,168,76,0.3)",
                    color: "#c9a84c",
                  }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Tag list */}
              {subcategories.length > 0 && (
                <div
                  className="flex flex-wrap gap-1.5 rounded-lg p-3"
                  style={{ background: "#111", border: "1px solid #222" }}
                >
                  {subcategories.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium"
                      style={{
                        background: "rgba(201,168,76,0.12)",
                        color: "#c9a84c",
                        border: "1px solid rgba(201,168,76,0.25)",
                      }}
                    >
                      <Tag size={10} aria-hidden="true" />
                      {sub}
                      <button
                        type="button"
                        aria-label={`Remove ${sub}`}
                        onClick={() => {
                          handleRemoveSub(sub);
                        }}
                        className="ml-0.5 opacity-60 hover:opacity-100 transition-opacity"
                      >
                        <X size={10} aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              {subcategories.length === 0 && (
                <p className="text-xs" style={{ color: "#444" }}>
                  No subcategories yet. Add some above.
                </p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div
            className="flex items-center justify-end gap-2 px-5 py-3 shrink-0"
            style={{ borderTop: "1px solid #2a2a2a" }}
          >
            <button
              type="button"
              onClick={onClose}
              data-ocid="category_form.cancel_button"
              className="rounded px-4 py-2 text-sm font-medium transition-colors"
              style={{
                background: "#222",
                border: "1px solid #333",
                color: "#a0a0a0",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#555";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#333";
                e.currentTarget.style.color = "#a0a0a0";
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              data-ocid="category_form.submit_button"
              className="flex items-center gap-2 rounded px-5 py-2 text-sm font-semibold transition-colors disabled:opacity-50"
              style={{ background: "#c9a84c", color: "#000" }}
              onMouseEnter={(e) => {
                if (!isPending) e.currentTarget.style.background = "#d4b566";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#c9a84c";
              }}
            >
              {isPending ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                  Saving…
                </>
              ) : editing ? (
                "Update Category"
              ) : (
                "Create Category"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
