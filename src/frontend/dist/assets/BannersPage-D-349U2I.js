import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, X, i as ue, m as ChevronDown } from "./index-D_1rkMg6.js";
import { B as Badge } from "./badge-BCu_QEmP.js";
import { B as Button } from "./button-CX314qqZ.js";
import { S as Skeleton } from "./skeleton-BoPVPpYA.js";
import { p as useAdminCreateBanner, q as useAdminUpdateBanner, r as useAdminBanners, s as useAdminDeleteBanner, A as AdminLayout } from "./hooks-BXiqpp6W.js";
import { I as Input } from "./input-Cpdo9Wjq.js";
import { L as Label } from "./label-Dtck8edG.js";
import { U as Upload } from "./upload-Cki2112w.js";
import { P as Plus } from "./plus-BXPaDBkJ.js";
import { C as ChevronUp } from "./chevron-up-Dp1I2vHY.js";
import { E as EyeOff } from "./eye-off-CYzFswhD.js";
import { E as Eye } from "./eye-MfcZLBHZ.js";
import { T as Trash2 } from "./trash-2-CWB8DBWL.js";
import "./index-BJlNBuhl.js";
import "./utils-2v2HxlWs.js";
import "./package-BnLh3B25.js";
import "./grid-3x3-CpD8Sg3Q.js";
import "./backend-RVtkjY4y.js";
import "./index-Bze1yzaL.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
  ["path", { d: "M10.41 10.41a2 2 0 1 1-2.83-2.83", key: "1bzlo9" }],
  ["line", { x1: "13.5", x2: "6", y1: "13.5", y2: "21", key: "1q0aeu" }],
  ["line", { x1: "18", x2: "21", y1: "12", y2: "15", key: "5mozeu" }],
  [
    "path",
    {
      d: "M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59",
      key: "mmje98"
    }
  ],
  ["path", { d: "M21 15V5a2 2 0 0 0-2-2H9", key: "43el77" }]
];
const ImageOff = createLucideIcon("image-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
function BannerFormModal({
  open,
  onClose,
  editBanner
}) {
  const createBanner = useAdminCreateBanner();
  const updateBanner = useAdminUpdateBanner();
  const [title, setTitle] = reactExports.useState("");
  const [subtitle, setSubtitle] = reactExports.useState("");
  const [ctaText, setCtaText] = reactExports.useState("");
  const [imageUrl, setImageUrl] = reactExports.useState("");
  const [isActive, setIsActive] = reactExports.useState(true);
  const [order, setOrder] = reactExports.useState("1");
  const [imagePreview, setImagePreview] = reactExports.useState("");
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  const overlayRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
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
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };
  reactExports.useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);
  const handleFileChange = (file) => {
    if (!file.type.startsWith("image/")) {
      ue.error("Please select an image file");
      return;
    }
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    const reader = new FileReader();
    reader.onload = (e) => {
      var _a;
      const result = (_a = e.target) == null ? void 0 : _a.result;
      setImageUrl(result);
    };
    reader.readAsDataURL(file);
  };
  const handleInputChange = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) handleFileChange(file);
  };
  const handleDrop = (e) => {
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
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      ue.error("Title is required");
      return;
    }
    if (!imageUrl.trim()) {
      ue.error("Banner image is required");
      return;
    }
    const orderNum = Number.parseInt(order, 10);
    const input = {
      title: title.trim(),
      subtitle: subtitle.trim(),
      ctaText: ctaText.trim(),
      imageUrl: imageUrl.trim(),
      isActive,
      order: BigInt(Number.isNaN(orderNum) ? 1 : orderNum)
    };
    try {
      if (editBanner) {
        await updateBanner.mutateAsync({ id: editBanner.id, input });
        ue.success("Banner updated");
      } else {
        await createBanner.mutateAsync(input);
        ue.success("Banner created");
      }
      onClose();
    } catch {
      ue.error("Failed to save banner");
    }
  };
  const isPending = createBanner.isPending || updateBanner.isPending;
  if (!open) return null;
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: modal overlay
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: overlayRef,
        onClick: handleOverlayClick,
        className: "fixed inset-0 z-50 flex items-center justify-center p-4",
        style: { background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" },
        "data-ocid": "banners.dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full max-w-lg rounded-2xl",
            style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-6 py-4",
                  style: { borderBottom: "1px solid #2a2a2a" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-white", children: editBanner ? "Edit Banner" : "Add Banner" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        "data-ocid": "banners.close_button",
                        className: "rounded-lg p-1.5 transition-colors",
                        style: { color: "#666" },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.color = "#fff";
                          e.currentTarget.style.background = "#2a2a2a";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.color = "#666";
                          e.currentTarget.style.background = "transparent";
                        },
                        "aria-label": "Close",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      className: "mb-1.5 block text-xs font-medium",
                      style: { color: "#999" },
                      children: "Banner Image *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      onDragEnter: () => setIsDragging(true),
                      onDragLeave: () => setIsDragging(false),
                      onDragOver: (e) => e.preventDefault(),
                      onDrop: handleDrop,
                      onClick: () => {
                        var _a;
                        return (_a = fileRef.current) == null ? void 0 : _a.click();
                      },
                      "data-ocid": "banners.dropzone",
                      className: "relative flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-xl transition-colors",
                      style: {
                        border: `2px dashed ${isDragging ? "#c9a84c" : "#333"}`,
                        background: isDragging ? "rgba(201,168,76,0.05)" : "#111"
                      },
                      children: imagePreview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: imagePreview,
                          alt: "Preview",
                          className: "h-28 w-full rounded-lg object-cover"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 py-6", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 22, style: { color: "#555" } }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#666" }, children: "Drop image here or click to browse" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: fileRef,
                      type: "file",
                      accept: "image/*",
                      className: "hidden",
                      onChange: handleInputChange,
                      "data-ocid": "banners.upload_button"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1", style: { background: "#2a2a2a" } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#555" }, children: "or paste URL" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1", style: { background: "#2a2a2a" } })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "url",
                      placeholder: "https://example.com/banner.jpg",
                      value: imageUrl.startsWith("data:") ? "" : imageUrl,
                      onChange: (e) => setImageUrl(e.target.value),
                      onBlur: handleUrlBlur,
                      "data-ocid": "banners.image_url_input",
                      className: "mt-2 h-8 text-sm",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "banner-title",
                      className: "mb-1.5 block text-xs font-medium",
                      style: { color: "#999" },
                      children: "Title *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "banner-title",
                      value: title,
                      onChange: (e) => setTitle(e.target.value),
                      placeholder: "Summer Sale — Up to 50% Off",
                      "data-ocid": "banners.title_input",
                      className: "h-9 text-sm",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff"
                      },
                      required: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "banner-subtitle",
                      className: "mb-1.5 block text-xs font-medium",
                      style: { color: "#999" },
                      children: "Subtitle"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "banner-subtitle",
                      value: subtitle,
                      onChange: (e) => setSubtitle(e.target.value),
                      placeholder: "Shop now and save big on all categories",
                      "data-ocid": "banners.subtitle_input",
                      className: "h-9 text-sm",
                      style: {
                        background: "#0f0f0f",
                        border: "1px solid #2a2a2a",
                        color: "#fff"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "banner-cta",
                        className: "mb-1.5 block text-xs font-medium",
                        style: { color: "#999" },
                        children: "CTA Text"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "banner-cta",
                        value: ctaText,
                        onChange: (e) => setCtaText(e.target.value),
                        placeholder: "Shop Now",
                        "data-ocid": "banners.cta_input",
                        className: "h-9 text-sm",
                        style: {
                          background: "#0f0f0f",
                          border: "1px solid #2a2a2a",
                          color: "#fff"
                        }
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "banner-order",
                        className: "mb-1.5 block text-xs font-medium",
                        style: { color: "#999" },
                        children: "Display Order"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "banner-order",
                        type: "number",
                        min: "1",
                        value: order,
                        onChange: (e) => setOrder(e.target.value),
                        "data-ocid": "banners.order_input",
                        className: "h-9 text-sm",
                        style: {
                          background: "#0f0f0f",
                          border: "1px solid #2a2a2a",
                          color: "#fff"
                        }
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setIsActive((v) => !v),
                      "data-ocid": "banners.active_toggle",
                      className: "relative h-5 w-9 rounded-full transition-colors",
                      style: { background: isActive ? "#c9a84c" : "#333" },
                      "aria-label": isActive ? "Deactivate banner" : "Activate banner",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform shadow-sm",
                          style: {
                            transform: isActive ? "translateX(16px)" : "translateX(2px)"
                          }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm",
                      style: { color: isActive ? "#c9a84c" : "#666" },
                      children: isActive ? "Active" : "Inactive"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex justify-end gap-2 pt-2",
                    style: { borderTop: "1px solid #2a2a2a" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          size: "sm",
                          onClick: onClose,
                          disabled: isPending,
                          "data-ocid": "banners.cancel_button",
                          style: {
                            border: "1px solid #333",
                            color: "#888",
                            background: "transparent"
                          },
                          children: "Cancel"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "submit",
                          size: "sm",
                          disabled: isPending,
                          "data-ocid": "banners.submit_button",
                          style: { background: "#c9a84c", color: "#000", border: "none" },
                          children: isPending ? "Saving…" : editBanner ? "Save Changes" : "Create Banner"
                        }
                      )
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  );
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function BannerCard({
  banner,
  index,
  total,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
  onToggleActive
}) {
  const [imgError, setImgError] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `banners.item.${index + 1}`,
      className: "group flex overflow-hidden rounded-xl transition-all",
      style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative h-40 w-52 shrink-0 overflow-hidden",
            style: { background: "#0f0f0f" },
            children: [
              imgError || !banner.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full w-full items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImageOff, { size: 28, style: { color: "#333" } }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: banner.imageUrl,
                  alt: banner.title,
                  className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105",
                  onError: () => setImgError(true)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                  style: { background: "#c9a84c", color: "#000" },
                  children: banner.order.toString()
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col justify-between px-5 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1 flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-white leading-tight truncate", children: banner.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  style: banner.isActive ? {
                    background: "rgba(74,222,128,0.1)",
                    color: "#4ade80",
                    border: "1px solid rgba(74,222,128,0.15)",
                    flexShrink: 0
                  } : {
                    background: "rgba(239,68,68,0.1)",
                    color: "#f87171",
                    border: "1px solid rgba(239,68,68,0.15)",
                    flexShrink: 0
                  },
                  children: banner.isActive ? "Active" : "Inactive"
                }
              )
            ] }),
            banner.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm line-clamp-2 mt-0.5",
                style: { color: "#888" },
                children: banner.subtitle
              }
            ),
            banner.ctaText && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "mt-2 inline-block rounded px-2 py-0.5 text-xs font-medium",
                style: {
                  background: "rgba(201,168,76,0.12)",
                  color: "#c9a84c",
                  border: "1px solid rgba(201,168,76,0.2)"
                },
                children: banner.ctaText
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", style: { color: "#555" }, children: [
              "Updated ",
              formatDate(banner.updatedAt)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  disabled: index === 0,
                  onClick: () => onMoveUp(banner),
                  "data-ocid": `banners.move_up.${index + 1}`,
                  "aria-label": "Move up",
                  className: "rounded p-1.5 transition-colors disabled:opacity-30",
                  style: { color: "#666" },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#c9a84c";
                    e.currentTarget.style.background = "rgba(201,168,76,0.08)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#666";
                    e.currentTarget.style.background = "transparent";
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 15 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  disabled: index === total - 1,
                  onClick: () => onMoveDown(banner),
                  "data-ocid": `banners.move_down.${index + 1}`,
                  "aria-label": "Move down",
                  className: "rounded p-1.5 transition-colors disabled:opacity-30",
                  style: { color: "#666" },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#c9a84c";
                    e.currentTarget.style.background = "rgba(201,168,76,0.08)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#666";
                    e.currentTarget.style.background = "transparent";
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 15 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => onToggleActive(banner),
                  "data-ocid": `banners.toggle_active.${index + 1}`,
                  "aria-label": banner.isActive ? "Deactivate" : "Activate",
                  className: "rounded p-1.5 transition-colors",
                  style: { color: "#666" },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#c9a84c";
                    e.currentTarget.style.background = "rgba(201,168,76,0.08)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#666";
                    e.currentTarget.style.background = "transparent";
                  },
                  children: banner.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => onEdit(banner),
                  "data-ocid": `banners.edit_button.${index + 1}`,
                  "aria-label": "Edit banner",
                  className: "rounded p-1.5 transition-colors",
                  style: { color: "#666" },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#c9a84c";
                    e.currentTarget.style.background = "rgba(201,168,76,0.08)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#666";
                    e.currentTarget.style.background = "transparent";
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 15 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => onDelete(banner.id),
                  "data-ocid": `banners.delete_button.${index + 1}`,
                  "aria-label": "Delete banner",
                  className: "rounded p-1.5 transition-colors",
                  style: { color: "#666" },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#f87171";
                    e.currentTarget.style.background = "rgba(239,68,68,0.08)";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#666";
                    e.currentTarget.style.background = "transparent";
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
function DeleteConfirm({
  open,
  onConfirm,
  onCancel,
  isLoading
}) {
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      style: { background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" },
      "data-ocid": "banners.delete_dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full max-w-sm rounded-2xl p-6",
          style: { background: "#1a1a1a", border: "1px solid #2a2a2a" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "mb-4 flex h-10 w-10 items-center justify-center rounded-full",
                style: { background: "rgba(239,68,68,0.12)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 18, style: { color: "#f87171" } })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1 font-semibold text-white", children: "Delete banner?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-5 text-sm", style: { color: "#888" }, children: "This action cannot be undone. The banner will be permanently removed." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: onCancel,
                  disabled: isLoading,
                  "data-ocid": "banners.delete_cancel_button",
                  style: {
                    border: "1px solid #333",
                    color: "#888",
                    background: "transparent"
                  },
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  onClick: onConfirm,
                  disabled: isLoading,
                  "data-ocid": "banners.delete_confirm_button",
                  style: { background: "#ef4444", color: "#fff", border: "none" },
                  children: isLoading ? "Deleting…" : "Delete"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function BannersPage() {
  const { data: banners = [], isLoading } = useAdminBanners();
  const deleteBanner = useAdminDeleteBanner();
  const updateBanner = useAdminUpdateBanner();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editBanner, setEditBanner] = reactExports.useState(null);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const sorted = [...banners].sort((a, b) => Number(a.order) - Number(b.order));
  const handleEdit = (b) => {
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
      ue.success("Banner deleted");
      setDeleteId(null);
    } catch {
      ue.error("Failed to delete banner");
    }
  };
  const handleMoveUp = async (b) => {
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
            order: prev.order
          }
        }),
        updateBanner.mutateAsync({
          id: prev.id,
          input: {
            title: prev.title,
            subtitle: prev.subtitle,
            ctaText: prev.ctaText,
            imageUrl: prev.imageUrl,
            isActive: prev.isActive,
            order: b.order
          }
        })
      ]);
      ue.success("Order updated");
    } catch {
      ue.error("Failed to reorder");
    }
  };
  const handleMoveDown = async (b) => {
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
            order: next.order
          }
        }),
        updateBanner.mutateAsync({
          id: next.id,
          input: {
            title: next.title,
            subtitle: next.subtitle,
            ctaText: next.ctaText,
            imageUrl: next.imageUrl,
            isActive: next.isActive,
            order: b.order
          }
        })
      ]);
      ue.success("Order updated");
    } catch {
      ue.error("Failed to reorder");
    }
  };
  const handleToggleActive = async (b) => {
    try {
      await updateBanner.mutateAsync({
        id: b.id,
        input: {
          title: b.title,
          subtitle: b.subtitle,
          ctaText: b.ctaText,
          imageUrl: b.imageUrl,
          isActive: !b.isActive,
          order: b.order
        }
      });
      ue.success(b.isActive ? "Banner deactivated" : "Banner activated");
    } catch {
      ue.error("Failed to update banner");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    AdminLayout,
    {
      title: "Banners",
      actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: handleAddNew,
          "data-ocid": "banners.add_banner_button",
          style: { background: "#c9a84c", color: "#000", border: "none" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1.5" }),
            "Add Banner"
          ]
        }
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm", style: { color: "#666" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-white", children: banners.length }),
            " ",
            "total"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#2a2a2a" }, children: "•" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm", style: { color: "#666" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", style: { color: "#4ade80" }, children: banners.filter((b) => b.isActive).length }),
            " ",
            "active"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#2a2a2a" }, children: "•" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm", style: { color: "#666" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", style: { color: "#f87171" }, children: banners.filter((b) => !b.isActive).length }),
            " ",
            "inactive"
          ] })
        ] }),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["bs1", "bs2", "bs3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Skeleton,
          {
            className: "h-40 w-full rounded-xl",
            style: { background: "#1a1a1a" }
          },
          k
        )) }),
        !isLoading && banners.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "banners.empty_state",
            className: "flex flex-col items-center justify-center rounded-2xl py-20 text-center",
            style: { border: "2px dashed #2a2a2a" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "mb-4 flex h-14 w-14 items-center justify-center rounded-full",
                  style: { background: "#1a1a1a" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImageOff, { size: 24, style: { color: "#555" } })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1 font-semibold text-white", children: "No banners yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-5 text-sm", style: { color: "#666" }, children: "Add your first banner to display on the homepage" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  onClick: handleAddNew,
                  "data-ocid": "banners.empty_add_button",
                  style: { background: "#c9a84c", color: "#000", border: "none" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1.5" }),
                    "Add Banner"
                  ]
                }
              )
            ]
          }
        ),
        !isLoading && banners.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: sorted.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          BannerCard,
          {
            banner: b,
            index: i,
            total: sorted.length,
            onEdit: handleEdit,
            onDelete: (id) => setDeleteId(id),
            onMoveUp: handleMoveUp,
            onMoveDown: handleMoveDown,
            onToggleActive: handleToggleActive
          },
          b.id.toString()
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          BannerFormModal,
          {
            open: modalOpen,
            onClose: handleModalClose,
            editBanner
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeleteConfirm,
          {
            open: deleteId !== null,
            onConfirm: handleDelete,
            onCancel: () => setDeleteId(null),
            isLoading: deleteBanner.isPending
          }
        )
      ]
    }
  );
}
export {
  BannersPage as default
};
