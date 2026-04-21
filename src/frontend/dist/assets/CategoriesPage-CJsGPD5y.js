import { r as reactExports, j as jsxRuntimeExports, X, i as ue, m as ChevronDown, C as ChevronRight } from "./index-D_1rkMg6.js";
import { S as Skeleton } from "./skeleton-BoPVPpYA.js";
import { m as useAdminCreateCategory, n as useAdminUpdateCategory, c as useAdminCategories, o as useAdminDeleteCategory, A as AdminLayout } from "./hooks-BXiqpp6W.js";
import { P as Plus } from "./plus-BXPaDBkJ.js";
import { T as Tag } from "./tag-DKohuhv_.js";
import { P as Pen } from "./pen-CmPbfEnh.js";
import { T as Trash2 } from "./trash-2-CWB8DBWL.js";
import "./utils-2v2HxlWs.js";
import "./package-BnLh3B25.js";
import "./grid-3x3-CpD8Sg3Q.js";
import "./backend-RVtkjY4y.js";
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
  "🧸"
];
function CategoryFormModal({ open, onClose, editing }) {
  const create = useAdminCreateCategory();
  const update = useAdminUpdateCategory();
  const [id, setId] = reactExports.useState("");
  const [name, setName] = reactExports.useState("");
  const [icon, setIcon] = reactExports.useState("🛒");
  const [showEmojiPicker, setShowEmojiPicker] = reactExports.useState(false);
  const [subcategories, setSubcategories] = reactExports.useState([]);
  const [newSub, setNewSub] = reactExports.useState("");
  const idRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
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
  reactExports.useEffect(() => {
    if (open) {
      setTimeout(() => {
        var _a;
        return (_a = idRef.current) == null ? void 0 : _a.focus();
      }, 60);
    }
  }, [open]);
  function handleAddSub() {
    const trimmed = newSub.trim();
    if (!trimmed) return;
    if (subcategories.includes(trimmed)) {
      ue.error("Subcategory already exists");
      return;
    }
    setSubcategories((prev) => [...prev, trimmed]);
    setNewSub("");
  }
  function handleRemoveSub(sub) {
    setSubcategories((prev) => prev.filter((s) => s !== sub));
  }
  function handleSubKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSub();
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!id.trim()) {
      ue.error("Category ID is required");
      return;
    }
    if (!name.trim()) {
      ue.error("Category name is required");
      return;
    }
    const input = {
      id: id.trim(),
      name: name.trim(),
      icon: icon.trim() || "🛒",
      subcategories
    };
    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, input });
        ue.success("Category updated");
      } else {
        await create.mutateAsync(input);
        ue.success("Category created");
      }
      onClose();
    } catch {
      ue.error("Failed to save category");
    }
  }
  if (!open) return null;
  const isPending = create.isPending || update.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      style: { background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" },
      "data-ocid": "category_form.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full max-w-lg rounded-xl shadow-2xl flex flex-col max-h-[90vh]",
          style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex h-12 items-center justify-between px-5 shrink-0",
                style: { borderBottom: "1px solid #2a2a2a" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-white", children: editing ? "Edit Category" : "Add New Category" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: onClose,
                      "aria-label": "Close modal",
                      "data-ocid": "category_form.close_button",
                      className: "flex h-7 w-7 items-center justify-center rounded transition-colors",
                      style: { color: "#666" },
                      onMouseEnter: (e) => {
                        e.currentTarget.style.color = "#c9a84c";
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.color = "#666";
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleSubmit,
                className: "flex flex-col flex-1 overflow-hidden",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "label",
                          {
                            htmlFor: "cat-id",
                            className: "text-xs font-medium",
                            style: { color: "#a0a0a0" },
                            children: [
                              "Category ID ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#c9a84c" }, children: "*" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "cat-id",
                            ref: idRef,
                            type: "text",
                            value: id,
                            onChange: (e) => {
                              setId(e.target.value);
                            },
                            placeholder: "e.g. fashion",
                            disabled: !!editing,
                            "data-ocid": "category_form.id_input",
                            className: "w-full rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none transition-colors disabled:opacity-50",
                            style: { background: "#111", border: "1px solid #333" },
                            onFocus: (e) => {
                              e.currentTarget.style.borderColor = "#c9a84c";
                            },
                            onBlur: (e) => {
                              e.currentTarget.style.borderColor = "#333";
                            }
                          }
                        ),
                        editing && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#555" }, children: "ID cannot be changed" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "label",
                          {
                            htmlFor: "cat-name",
                            className: "text-xs font-medium",
                            style: { color: "#a0a0a0" },
                            children: [
                              "Display Name ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#c9a84c" }, children: "*" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "cat-name",
                            type: "text",
                            value: name,
                            onChange: (e) => {
                              setName(e.target.value);
                            },
                            placeholder: "e.g. Fashion",
                            "data-ocid": "category_form.name_input",
                            className: "w-full rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none transition-colors",
                            style: { background: "#111", border: "1px solid #333" },
                            onFocus: (e) => {
                              e.currentTarget.style.borderColor = "#c9a84c";
                            },
                            onBlur: (e) => {
                              e.currentTarget.style.borderColor = "#333";
                            }
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "cat-icon",
                          className: "text-xs font-medium",
                          style: { color: "#a0a0a0" },
                          children: "Icon (emoji or image URL)"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            "aria-hidden": "true",
                            className: "flex h-9 w-9 shrink-0 items-center justify-center rounded text-xl",
                            style: { background: "#111", border: "1px solid #333" },
                            children: icon
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "cat-icon",
                            type: "text",
                            value: icon,
                            onChange: (e) => {
                              setIcon(e.target.value);
                            },
                            placeholder: "Emoji or image URL",
                            "data-ocid": "category_form.icon_input",
                            className: "flex-1 rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none",
                            style: { background: "#111", border: "1px solid #333" },
                            onFocus: (e) => {
                              e.currentTarget.style.borderColor = "#c9a84c";
                            },
                            onBlur: (e) => {
                              e.currentTarget.style.borderColor = "#333";
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => {
                              setShowEmojiPicker((p) => !p);
                            },
                            "data-ocid": "category_form.emoji_picker_toggle",
                            className: "rounded px-3 py-2 text-xs font-medium transition-colors",
                            style: {
                              background: showEmojiPicker ? "rgba(201,168,76,0.15)" : "#1f1f1f",
                              border: "1px solid #333",
                              color: showEmojiPicker ? "#c9a84c" : "#a0a0a0"
                            },
                            children: "Quick Pick"
                          }
                        )
                      ] }),
                      showEmojiPicker && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "grid grid-cols-8 gap-1 rounded-lg p-2",
                          style: { background: "#111", border: "1px solid #2a2a2a" },
                          children: EMOJI_PRESETS.map((em) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              "aria-label": `Select emoji ${em}`,
                              onClick: () => {
                                setIcon(em);
                                setShowEmojiPicker(false);
                              },
                              className: "flex h-8 w-8 items-center justify-center rounded text-lg transition-colors",
                              style: {
                                background: icon === em ? "rgba(201,168,76,0.2)" : "transparent"
                              },
                              onMouseEnter: (e) => {
                                e.currentTarget.style.background = "rgba(201,168,76,0.1)";
                              },
                              onMouseLeave: (e) => {
                                e.currentTarget.style.background = icon === em ? "rgba(201,168,76,0.2)" : "transparent";
                              },
                              children: em
                            },
                            em
                          ))
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "cat-sub-input",
                          className: "text-xs font-medium",
                          style: { color: "#a0a0a0" },
                          children: [
                            "Subcategories (",
                            subcategories.length,
                            ")"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "cat-sub-input",
                            type: "text",
                            value: newSub,
                            onChange: (e) => {
                              setNewSub(e.target.value);
                            },
                            onKeyDown: handleSubKeyDown,
                            placeholder: "Add subcategory…",
                            "data-ocid": "category_form.subcategory_input",
                            className: "flex-1 rounded px-3 py-2 text-sm text-white placeholder-[#444] outline-none",
                            style: { background: "#111", border: "1px solid #333" },
                            onFocus: (e) => {
                              e.currentTarget.style.borderColor = "#c9a84c";
                            },
                            onBlur: (e) => {
                              e.currentTarget.style.borderColor = "#333";
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: handleAddSub,
                            "aria-label": "Add subcategory",
                            "data-ocid": "category_form.add_subcategory_button",
                            disabled: !newSub.trim(),
                            className: "flex h-9 w-9 items-center justify-center rounded transition-colors disabled:opacity-40",
                            style: {
                              background: "rgba(201,168,76,0.15)",
                              border: "1px solid rgba(201,168,76,0.3)",
                              color: "#c9a84c"
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 })
                          }
                        )
                      ] }),
                      subcategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "flex flex-wrap gap-1.5 rounded-lg p-3",
                          style: { background: "#111", border: "1px solid #222" },
                          children: subcategories.map((sub) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              className: "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium",
                              style: {
                                background: "rgba(201,168,76,0.12)",
                                color: "#c9a84c",
                                border: "1px solid rgba(201,168,76,0.25)"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 10, "aria-hidden": "true" }),
                                sub,
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    "aria-label": `Remove ${sub}`,
                                    onClick: () => {
                                      handleRemoveSub(sub);
                                    },
                                    className: "ml-0.5 opacity-60 hover:opacity-100 transition-opacity",
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, "aria-hidden": "true" })
                                  }
                                )
                              ]
                            },
                            sub
                          ))
                        }
                      ),
                      subcategories.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#444" }, children: "No subcategories yet. Add some above." })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-end gap-2 px-5 py-3 shrink-0",
                      style: { borderTop: "1px solid #2a2a2a" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: onClose,
                            "data-ocid": "category_form.cancel_button",
                            className: "rounded px-4 py-2 text-sm font-medium transition-colors",
                            style: {
                              background: "#222",
                              border: "1px solid #333",
                              color: "#a0a0a0"
                            },
                            onMouseEnter: (e) => {
                              e.currentTarget.style.borderColor = "#555";
                              e.currentTarget.style.color = "#fff";
                            },
                            onMouseLeave: (e) => {
                              e.currentTarget.style.borderColor = "#333";
                              e.currentTarget.style.color = "#a0a0a0";
                            },
                            children: "Cancel"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "submit",
                            disabled: isPending,
                            "data-ocid": "category_form.submit_button",
                            className: "flex items-center gap-2 rounded px-5 py-2 text-sm font-semibold transition-colors disabled:opacity-50",
                            style: { background: "#c9a84c", color: "#000" },
                            onMouseEnter: (e) => {
                              if (!isPending) e.currentTarget.style.background = "#d4b566";
                            },
                            onMouseLeave: (e) => {
                              e.currentTarget.style.background = "#c9a84c";
                            },
                            children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "svg",
                                {
                                  className: "animate-spin h-4 w-4",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  "aria-hidden": "true",
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "circle",
                                      {
                                        className: "opacity-25",
                                        cx: "12",
                                        cy: "12",
                                        r: "10",
                                        stroke: "currentColor",
                                        strokeWidth: "4"
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "path",
                                      {
                                        className: "opacity-75",
                                        fill: "currentColor",
                                        d: "M4 12a8 8 0 018-8v8z"
                                      }
                                    )
                                  ]
                                }
                              ),
                              "Saving…"
                            ] }) : editing ? "Update Category" : "Create Category"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  );
}
function SubcategoryRow({
  category,
  onClose
}) {
  const updateCat = useAdminUpdateCategory();
  const [newSub, setNewSub] = reactExports.useState("");
  async function handleAdd() {
    const trimmed = newSub.trim();
    if (!trimmed) return;
    if (category.subcategories.includes(trimmed)) {
      ue.error("Subcategory already exists");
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
          subcategories: updated
        }
      });
      setNewSub("");
      ue.success("Subcategory added");
    } catch {
      ue.error("Failed to add subcategory");
    }
  }
  async function handleRemove(sub) {
    const updated = category.subcategories.filter((s) => s !== sub);
    try {
      await updateCat.mutateAsync({
        id: category.id,
        input: {
          id: category.id,
          name: category.name,
          icon: category.icon,
          subcategories: updated
        }
      });
      ue.success("Subcategory removed");
    } catch {
      ue.error("Failed to remove subcategory");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { background: "#141414" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, className: "px-6 pb-4 pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg p-4 space-y-3",
      style: { background: "#0d0d0d", border: "1px solid #222" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs font-semibold uppercase tracking-wider",
              style: { color: "#c9a84c" },
              children: [
                "Subcategories — ",
                category.name
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "text-xs transition-colors",
              style: { color: "#555" },
              onMouseEnter: (e) => {
                e.currentTarget.style.color = "#fff";
              },
              onMouseLeave: (e) => {
                e.currentTarget.style.color = "#555";
              },
              children: "Collapse"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 min-h-[2rem]", children: [
          category.subcategories.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#444" }, children: "No subcategories yet." }),
          category.subcategories.map((sub, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              "data-ocid": `categories.subcategory.item.${i + 1}`,
              className: "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium",
              style: {
                background: "rgba(201,168,76,0.1)",
                color: "#c9a84c",
                border: "1px solid rgba(201,168,76,0.2)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 9 }),
                sub,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      handleRemove(sub);
                    },
                    "data-ocid": `categories.subcategory.delete_button.${i + 1}`,
                    className: "ml-0.5 opacity-50 hover:opacity-100 transition-opacity",
                    disabled: updateCat.isPending,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 })
                  }
                )
              ]
            },
            sub
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: newSub,
              onChange: (e) => {
                setNewSub(e.target.value);
              },
              onKeyDown: (e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAdd();
                }
              },
              placeholder: "Add subcategory…",
              "data-ocid": "categories.inline_subcategory_input",
              className: "flex-1 rounded px-3 py-1.5 text-xs text-white placeholder-[#444] outline-none",
              style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
              onFocus: (e) => {
                e.currentTarget.style.borderColor = "#c9a84c";
              },
              onBlur: (e) => {
                e.currentTarget.style.borderColor = "#2a2a2a";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleAdd,
              disabled: !newSub.trim() || updateCat.isPending,
              "data-ocid": "categories.inline_add_subcategory_button",
              className: "flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40",
              style: {
                background: "rgba(201,168,76,0.15)",
                border: "1px solid rgba(201,168,76,0.3)",
                color: "#c9a84c"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                "Add"
              ]
            }
          )
        ] })
      ]
    }
  ) }) });
}
function DeleteDialog({
  category,
  productCount,
  onConfirm,
  onCancel,
  isPending
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      style: { background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)" },
      "data-ocid": "categories.delete.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full max-w-sm rounded-xl p-5 space-y-4",
          style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                  style: { background: "rgba(239,68,68,0.12)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16, style: { color: "#f87171" } })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-white", children: "Delete Category?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs", style: { color: "#888" }, children: [
                  "You are about to delete",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#c9a84c" }, children: [
                    '"',
                    category.name,
                    '"'
                  ] }),
                  productCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#f87171" }, children: [
                    " ",
                    "— Warning: ",
                    productCount,
                    " product",
                    productCount !== 1 ? "s" : "",
                    " are linked to this category."
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onCancel,
                  "data-ocid": "categories.delete.cancel_button",
                  className: "rounded px-4 py-2 text-xs font-medium transition-colors",
                  style: {
                    background: "#222",
                    border: "1px solid #333",
                    color: "#a0a0a0"
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#fff";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#a0a0a0";
                  },
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onConfirm,
                  disabled: isPending,
                  "data-ocid": "categories.delete.confirm_button",
                  className: "rounded px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-50",
                  style: {
                    background: "rgba(239,68,68,0.15)",
                    border: "1px solid rgba(239,68,68,0.4)",
                    color: "#f87171"
                  },
                  children: isPending ? "Deleting…" : "Delete"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function CategoriesPage() {
  const { data: categories = [], isLoading } = useAdminCategories();
  const deleteCat = useAdminDeleteCategory();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [expanded, setExpanded] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  function handleEdit(cat) {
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
      ue.success("Category deleted");
      setDeleteTarget(null);
      if (expanded === deleteTarget.id) setExpanded(null);
    } catch {
      ue.error("Failed to delete category");
    }
  }
  function toggleExpand(id) {
    setExpanded((prev) => prev === id ? null : id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    AdminLayout,
    {
      title: "Categories",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleAdd,
          "data-ocid": "categories.add_button",
          className: "flex items-center gap-2 rounded px-4 py-2 text-sm font-semibold transition-colors",
          style: { background: "#c9a84c", color: "#000" },
          onMouseEnter: (e) => {
            e.currentTarget.style.background = "#d4b566";
          },
          onMouseLeave: (e) => {
            e.currentTarget.style.background = "#c9a84c";
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            "Add Category"
          ]
        }
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 rounded-lg px-4 py-2.5",
              style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: categories.length > 0 ? categories[0].icon : "🗂️" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#666" }, children: "Total Categories" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-white", children: categories.length })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 rounded-lg px-4 py-2.5",
              style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 18, style: { color: "#c9a84c" } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#666" }, children: "Total Subcategories" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-white", children: categories.reduce((acc, c) => acc + c.subcategories.length, 0) })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "rounded-xl overflow-hidden",
            style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
            "data-ocid": "categories.table",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderBottom: "1px solid #2a2a2a" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-8 px-4 py-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider",
                    style: { color: "#666" },
                    children: "Icon"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider",
                    style: { color: "#666" },
                    children: "Category ID"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider",
                    style: { color: "#666" },
                    children: "Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider",
                    style: { color: "#666" },
                    children: "Subcategories"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider",
                    style: { color: "#666" },
                    children: "Actions"
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                isLoading && ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { borderBottom: "1px solid #1e1e1e" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", colSpan: 6, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Skeleton,
                  {
                    className: "h-9 w-full rounded",
                    style: { background: "#222" }
                  }
                ) }) }, key)),
                !isLoading && categories.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 6,
                    className: "py-16 text-center",
                    "data-ocid": "categories.empty_state",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "🗂️" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm font-medium",
                          style: { color: "#666" },
                          children: "No categories yet"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: handleAdd,
                          "data-ocid": "categories.empty_add_button",
                          className: "mt-2 rounded px-4 py-2 text-xs font-semibold",
                          style: {
                            background: "rgba(201,168,76,0.15)",
                            border: "1px solid rgba(201,168,76,0.3)",
                            color: "#c9a84c"
                          },
                          children: "Add first category"
                        }
                      )
                    ] })
                  }
                ) }),
                !isLoading && categories.map((cat, idx) => {
                  const isExpanded = expanded === cat.id;
                  const isImageUrl = cat.icon.startsWith("http");
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "tr",
                      {
                        "data-ocid": `categories.item.${idx + 1}`,
                        style: {
                          borderBottom: isExpanded ? "none" : "1px solid #1e1e1e",
                          background: isExpanded ? "#141414" : "transparent"
                        },
                        className: "transition-colors group",
                        onMouseEnter: (e) => {
                          if (!isExpanded)
                            e.currentTarget.style.background = "#1e1e1e";
                        },
                        onMouseLeave: (e) => {
                          if (!isExpanded)
                            e.currentTarget.style.background = "transparent";
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => {
                                toggleExpand(cat.id);
                              },
                              "data-ocid": `categories.expand_button.${idx + 1}`,
                              className: "flex h-6 w-6 items-center justify-center rounded transition-colors",
                              style: { color: isExpanded ? "#c9a84c" : "#555" },
                              onMouseEnter: (e) => {
                                e.currentTarget.style.color = "#c9a84c";
                              },
                              onMouseLeave: (e) => {
                                e.currentTarget.style.color = isExpanded ? "#c9a84c" : "#555";
                              },
                              children: isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden",
                              style: {
                                background: "#222",
                                border: "1px solid #2a2a2a"
                              },
                              children: isImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: cat.icon,
                                  alt: cat.name,
                                  className: "h-full w-full object-cover"
                                }
                              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: cat.icon })
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "code",
                            {
                              className: "rounded px-2 py-0.5 text-xs font-mono",
                              style: {
                                background: "#111",
                                color: "#a0a0a0",
                                border: "1px solid #2a2a2a"
                              },
                              children: cat.id
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-white", children: cat.name }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "span",
                              {
                                className: "rounded px-2 py-0.5 text-xs font-semibold",
                                style: {
                                  background: "rgba(201,168,76,0.15)",
                                  color: "#c9a84c",
                                  border: "1px solid rgba(201,168,76,0.25)"
                                },
                                children: [
                                  cat.subcategories.length,
                                  " subs"
                                ]
                              }
                            ),
                            cat.subcategories.slice(0, 3).map((sub) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "rounded px-2 py-0.5 text-xs",
                                style: {
                                  background: "#222",
                                  color: "#888",
                                  border: "1px solid #2a2a2a"
                                },
                                children: sub
                              },
                              sub
                            )),
                            cat.subcategories.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", style: { color: "#555" }, children: [
                              "+",
                              cat.subcategories.length - 3,
                              " more"
                            ] })
                          ] }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => {
                                  handleEdit(cat);
                                },
                                "data-ocid": `categories.edit_button.${idx + 1}`,
                                className: "flex h-7 w-7 items-center justify-center rounded transition-colors",
                                style: {
                                  background: "#222",
                                  border: "1px solid #2a2a2a",
                                  color: "#a0a0a0"
                                },
                                onMouseEnter: (e) => {
                                  e.currentTarget.style.color = "#c9a84c";
                                  e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)";
                                },
                                onMouseLeave: (e) => {
                                  e.currentTarget.style.color = "#a0a0a0";
                                  e.currentTarget.style.borderColor = "#2a2a2a";
                                },
                                title: "Edit category",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 13 })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => {
                                  setDeleteTarget(cat);
                                },
                                "data-ocid": `categories.delete_button.${idx + 1}`,
                                className: "flex h-7 w-7 items-center justify-center rounded transition-colors",
                                style: {
                                  background: "#222",
                                  border: "1px solid #2a2a2a",
                                  color: "#a0a0a0"
                                },
                                onMouseEnter: (e) => {
                                  e.currentTarget.style.color = "#f87171";
                                  e.currentTarget.style.borderColor = "rgba(239,68,68,0.4)";
                                },
                                onMouseLeave: (e) => {
                                  e.currentTarget.style.color = "#a0a0a0";
                                  e.currentTarget.style.borderColor = "#2a2a2a";
                                },
                                title: "Delete category",
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                              }
                            )
                          ] }) })
                        ]
                      },
                      cat.id
                    ),
                    isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SubcategoryRow,
                      {
                        category: cat,
                        onClose: () => {
                          setExpanded(null);
                        }
                      },
                      `${cat.id}-subs`
                    )
                  ] });
                })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CategoryFormModal,
          {
            open: modalOpen,
            onClose: handleModalClose,
            editing
          }
        ),
        deleteTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeleteDialog,
          {
            category: deleteTarget,
            productCount: 0,
            onConfirm: handleConfirmDelete,
            onCancel: () => {
              setDeleteTarget(null);
            },
            isPending: deleteCat.isPending
          }
        )
      ]
    }
  );
}
export {
  CategoriesPage as default
};
