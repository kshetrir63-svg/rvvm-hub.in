import {
  ChevronDown,
  ChevronRight,
  Edit2,
  Plus,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Skeleton } from "../components/ui/skeleton";
import AdminLayout from "./AdminLayout";
import CategoryFormModal from "./components/CategoryFormModal";
import {
  useAdminCategories,
  useAdminDeleteCategory,
  useAdminUpdateCategory,
} from "./hooks";
import type { Category } from "./types";

// ─── Inline subcategory row ───────────────────────────────────────────────────

function SubcategoryRow({
  category,
  onClose,
}: {
  category: Category;
  onClose: () => void;
}) {
  const updateCat = useAdminUpdateCategory();
  const [newSub, setNewSub] = useState("");

  async function handleAdd() {
    const trimmed = newSub.trim();
    if (!trimmed) return;
    if (category.subcategories.includes(trimmed)) {
      toast.error("Subcategory already exists");
      return;
    }
    const updated = [...category.subcategories, trimmed];
    try {
      await updateCat.mutateAsync({
        id: category.id,
        input: {
          id: category.id,
          name: category.name,
          icon: category.icon,
          subcategories: updated,
        },
      });
      setNewSub("");
      toast.success("Subcategory added");
    } catch {
      toast.error("Failed to add subcategory");
    }
  }

  async function handleRemove(sub: string) {
    const updated = category.subcategories.filter((s) => s !== sub);
    try {
      await updateCat.mutateAsync({
        id: category.id,
        input: {
          id: category.id,
          name: category.name,
          icon: category.icon,
          subcategories: updated,
        },
      });
      toast.success("Subcategory removed");
    } catch {
      toast.error("Failed to remove subcategory");
    }
  }

  return (
    <tr style={{ background: "#141414" }}>
      <td colSpan={5} className="px-6 pb-4 pt-0">
        <div
          className="rounded-lg p-4 space-y-3"
          style={{ background: "#0d0d0d", border: "1px solid #222" }}
        >
          <div className="flex items-center justify-between">
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "#c9a84c" }}
            >
              Subcategories — {category.name}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="text-xs transition-colors"
              style={{ color: "#555" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#555";
              }}
            >
              Collapse
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 min-h-[2rem]">
            {category.subcategories.length === 0 && (
              <span className="text-xs" style={{ color: "#444" }}>
                No subcategories yet.
              </span>
            )}
            {category.subcategories.map((sub, i) => (
              <span
                key={sub}
                data-ocid={`categories.subcategory.item.${i + 1}`}
                className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium"
                style={{
                  background: "rgba(201,168,76,0.1)",
                  color: "#c9a84c",
                  border: "1px solid rgba(201,168,76,0.2)",
                }}
              >
                <Tag size={9} />
                {sub}
                <button
                  type="button"
                  onClick={() => {
                    handleRemove(sub);
                  }}
                  data-ocid={`categories.subcategory.delete_button.${i + 1}`}
                  className="ml-0.5 opacity-50 hover:opacity-100 transition-opacity"
                  disabled={updateCat.isPending}
                >
                  <X size={10} />
                </button>
              </span>
            ))}
          </div>

          {/* Add inline */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newSub}
              onChange={(e) => {
                setNewSub(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAdd();
                }
              }}
              placeholder="Add subcategory…"
              data-ocid="categories.inline_subcategory_input"
              className="flex-1 rounded px-3 py-1.5 text-xs text-white placeholder-[#444] outline-none"
              style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#c9a84c";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#2a2a2a";
              }}
            />
            <button
              type="button"
              onClick={handleAdd}
              disabled={!newSub.trim() || updateCat.isPending}
              data-ocid="categories.inline_add_subcategory_button"
              className="flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40"
              style={{
                background: "rgba(201,168,76,0.15)",
                border: "1px solid rgba(201,168,76,0.3)",
                color: "#c9a84c",
              }}
            >
              <Plus size={12} />
              Add
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
}

// ─── Delete confirmation ───────────────────────────────────────────────────────

interface DeleteDialogProps {
  category: Category;
  productCount: number;
  onConfirm: () => void;
  onCancel: () => void;
  isPending: boolean;
}

function DeleteDialog({
  category,
  productCount,
  onConfirm,
  onCancel,
  isPending,
}: DeleteDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)" }}
      data-ocid="categories.delete.dialog"
    >
      <div
        className="w-full max-w-sm rounded-xl p-5 space-y-4"
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
      >
        <div className="flex items-start gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            style={{ background: "rgba(239,68,68,0.12)" }}
          >
            <Trash2 size={16} style={{ color: "#f87171" }} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">
              Delete Category?
            </h3>
            <p className="mt-1 text-xs" style={{ color: "#888" }}>
              You are about to delete{" "}
              <span style={{ color: "#c9a84c" }}>"{category.name}"</span>
              {productCount > 0 && (
                <span style={{ color: "#f87171" }}>
                  {" "}
                  — Warning: {productCount} product
                  {productCount !== 1 ? "s" : ""} are linked to this category.
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            data-ocid="categories.delete.cancel_button"
            className="rounded px-4 py-2 text-xs font-medium transition-colors"
            style={{
              background: "#222",
              border: "1px solid #333",
              color: "#a0a0a0",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#a0a0a0";
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            data-ocid="categories.delete.confirm_button"
            className="rounded px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-50"
            style={{
              background: "rgba(239,68,68,0.15)",
              border: "1px solid rgba(239,68,68,0.4)",
              color: "#f87171",
            }}
          >
            {isPending ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useAdminCategories();
  const deleteCat = useAdminDeleteCategory();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  function handleEdit(cat: Category) {
    setEditing(cat);
    setModalOpen(true);
  }

  function handleAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function handleModalClose() {
    setModalOpen(false);
    setEditing(null);
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteCat.mutateAsync(deleteTarget.id);
      toast.success("Category deleted");
      setDeleteTarget(null);
      if (expanded === deleteTarget.id) setExpanded(null);
    } catch {
      toast.error("Failed to delete category");
    }
  }

  function toggleExpand(id: string) {
    setExpanded((prev) => (prev === id ? null : id));
  }

  return (
    <AdminLayout
      title="Categories"
      actions={
        <button
          type="button"
          onClick={handleAdd}
          data-ocid="categories.add_button"
          className="flex items-center gap-2 rounded px-4 py-2 text-sm font-semibold transition-colors"
          style={{ background: "#c9a84c", color: "#000" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#d4b566";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#c9a84c";
          }}
        >
          <Plus size={15} />
          Add Category
        </button>
      }
    >
      {/* Stats bar */}
      <div className="mb-5 flex items-center gap-6">
        <div
          className="flex items-center gap-2 rounded-lg px-4 py-2.5"
          style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
        >
          <span className="text-lg">
            {categories.length > 0 ? categories[0].icon : "🗂️"}
          </span>
          <div>
            <p className="text-xs" style={{ color: "#666" }}>
              Total Categories
            </p>
            <p className="text-lg font-bold text-white">{categories.length}</p>
          </div>
        </div>
        <div
          className="flex items-center gap-2 rounded-lg px-4 py-2.5"
          style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
        >
          <Tag size={18} style={{ color: "#c9a84c" }} />
          <div>
            <p className="text-xs" style={{ color: "#666" }}>
              Total Subcategories
            </p>
            <p className="text-lg font-bold text-white">
              {categories.reduce((acc, c) => acc + c.subcategories.length, 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
        data-ocid="categories.table"
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: "1px solid #2a2a2a" }}>
              <th className="w-8 px-4 py-3" />
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                style={{ color: "#666" }}
              >
                Icon
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                style={{ color: "#666" }}
              >
                Category ID
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                style={{ color: "#666" }}
              >
                Name
              </th>
              <th
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                style={{ color: "#666" }}
              >
                Subcategories
              </th>
              <th
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider"
                style={{ color: "#666" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading &&
              ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((key) => (
                <tr key={key} style={{ borderBottom: "1px solid #1e1e1e" }}>
                  <td className="px-4 py-3" colSpan={6}>
                    <Skeleton
                      className="h-9 w-full rounded"
                      style={{ background: "#222" }}
                    />
                  </td>
                </tr>
              ))}

            {!isLoading && categories.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="py-16 text-center"
                  data-ocid="categories.empty_state"
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-4xl">🗂️</span>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "#666" }}
                    >
                      No categories yet
                    </p>
                    <button
                      type="button"
                      onClick={handleAdd}
                      data-ocid="categories.empty_add_button"
                      className="mt-2 rounded px-4 py-2 text-xs font-semibold"
                      style={{
                        background: "rgba(201,168,76,0.15)",
                        border: "1px solid rgba(201,168,76,0.3)",
                        color: "#c9a84c",
                      }}
                    >
                      Add first category
                    </button>
                  </div>
                </td>
              </tr>
            )}

            {!isLoading &&
              categories.map((cat, idx) => {
                const isExpanded = expanded === cat.id;
                const isImageUrl = cat.icon.startsWith("http");
                return (
                  <>
                    <tr
                      key={cat.id}
                      data-ocid={`categories.item.${idx + 1}`}
                      style={{
                        borderBottom: isExpanded ? "none" : "1px solid #1e1e1e",
                        background: isExpanded ? "#141414" : "transparent",
                      }}
                      className="transition-colors group"
                      onMouseEnter={(e) => {
                        if (!isExpanded)
                          e.currentTarget.style.background = "#1e1e1e";
                      }}
                      onMouseLeave={(e) => {
                        if (!isExpanded)
                          e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {/* Expand toggle */}
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            toggleExpand(cat.id);
                          }}
                          data-ocid={`categories.expand_button.${idx + 1}`}
                          className="flex h-6 w-6 items-center justify-center rounded transition-colors"
                          style={{ color: isExpanded ? "#c9a84c" : "#555" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = "#c9a84c";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = isExpanded
                              ? "#c9a84c"
                              : "#555";
                          }}
                        >
                          {isExpanded ? (
                            <ChevronDown size={14} />
                          ) : (
                            <ChevronRight size={14} />
                          )}
                        </button>
                      </td>

                      {/* Icon */}
                      <td className="px-4 py-3">
                        <div
                          className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden"
                          style={{
                            background: "#222",
                            border: "1px solid #2a2a2a",
                          }}
                        >
                          {isImageUrl ? (
                            <img
                              src={cat.icon}
                              alt={cat.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-lg">{cat.icon}</span>
                          )}
                        </div>
                      </td>

                      {/* ID */}
                      <td className="px-4 py-3">
                        <code
                          className="rounded px-2 py-0.5 text-xs font-mono"
                          style={{
                            background: "#111",
                            color: "#a0a0a0",
                            border: "1px solid #2a2a2a",
                          }}
                        >
                          {cat.id}
                        </code>
                      </td>

                      {/* Name */}
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium text-white">
                          {cat.name}
                        </span>
                      </td>

                      {/* Subcategory count + preview chips */}
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-1">
                          <span
                            className="rounded px-2 py-0.5 text-xs font-semibold"
                            style={{
                              background: "rgba(201,168,76,0.15)",
                              color: "#c9a84c",
                              border: "1px solid rgba(201,168,76,0.25)",
                            }}
                          >
                            {cat.subcategories.length} subs
                          </span>
                          {cat.subcategories.slice(0, 3).map((sub) => (
                            <span
                              key={sub}
                              className="rounded px-2 py-0.5 text-xs"
                              style={{
                                background: "#222",
                                color: "#888",
                                border: "1px solid #2a2a2a",
                              }}
                            >
                              {sub}
                            </span>
                          ))}
                          {cat.subcategories.length > 3 && (
                            <span className="text-xs" style={{ color: "#555" }}>
                              +{cat.subcategories.length - 3} more
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              handleEdit(cat);
                            }}
                            data-ocid={`categories.edit_button.${idx + 1}`}
                            className="flex h-7 w-7 items-center justify-center rounded transition-colors"
                            style={{
                              background: "#222",
                              border: "1px solid #2a2a2a",
                              color: "#a0a0a0",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = "#c9a84c";
                              e.currentTarget.style.borderColor =
                                "rgba(201,168,76,0.4)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = "#a0a0a0";
                              e.currentTarget.style.borderColor = "#2a2a2a";
                            }}
                            title="Edit category"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteTarget(cat);
                            }}
                            data-ocid={`categories.delete_button.${idx + 1}`}
                            className="flex h-7 w-7 items-center justify-center rounded transition-colors"
                            style={{
                              background: "#222",
                              border: "1px solid #2a2a2a",
                              color: "#a0a0a0",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = "#f87171";
                              e.currentTarget.style.borderColor =
                                "rgba(239,68,68,0.4)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = "#a0a0a0";
                              e.currentTarget.style.borderColor = "#2a2a2a";
                            }}
                            title="Delete category"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* Expanded subcategory panel */}
                    {isExpanded && (
                      <SubcategoryRow
                        key={`${cat.id}-subs`}
                        category={cat}
                        onClose={() => {
                          setExpanded(null);
                        }}
                      />
                    )}
                  </>
                );
              })}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      <CategoryFormModal
        open={modalOpen}
        onClose={handleModalClose}
        editing={editing}
      />

      {deleteTarget && (
        <DeleteDialog
          category={deleteTarget}
          productCount={0}
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            setDeleteTarget(null);
          }}
          isPending={deleteCat.isPending}
        />
      )}
    </AdminLayout>
  );
}
