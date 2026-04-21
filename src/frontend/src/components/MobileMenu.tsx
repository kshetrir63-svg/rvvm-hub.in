import { Link } from "@tanstack/react-router";
import { ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "Fashion", href: "/category/fashion" },
  { label: "Beauty & Personal Care", href: "/category/beauty" },
  { label: "Electronics & Gadgets", href: "/category/electronics" },
  { label: "Home & Kitchen", href: "/category/home-kitchen" },
  { label: "Jewelry", href: "/category/jewelry" },
  { label: "Kids & Baby", href: "/category/kids" },
  { label: "Gifts & Occasions", href: "/category/gifts" },
  { label: "Automotive", href: "/category/automotive" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        data-ocid="mobile_menu.backdrop"
        className={`fixed inset-0 z-40 bg-black/70 transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="presentation"
      />

      {/* Drawer */}
      <dialog
        data-ocid="mobile_menu.drawer"
        open={isOpen}
        className="fixed top-0 left-0 bottom-0 z-50 w-72 max-w-[85vw] m-0 p-0 border-0 outline-none lg:hidden flex flex-col h-full max-h-screen overflow-hidden"
        style={{
          backgroundColor: "#0a0a0a",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease-in-out",
          display: "flex",
        }}
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0"
          style={{ borderColor: "#222" }}
        >
          <span className="font-display font-bold text-xl">
            <span className="text-accent">RVVM</span>
            <span className="text-white"> HUB</span>
          </span>
          <button
            type="button"
            data-ocid="mobile_menu.close_button"
            onClick={onClose}
            className="text-white/60 hover:text-white p-1 rounded transition-colors"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3">
          {MENU_ITEMS.map((item, idx) => (
            <Link
              key={item.href}
              to={item.href}
              data-ocid={`mobile_menu.item.${idx + 1}`}
              onClick={onClose}
              className="flex items-center justify-between px-5 py-3.5 text-white/80 hover:text-accent hover:bg-white/5 transition-colors font-body text-sm border-b"
              style={{ borderColor: "#141414" }}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} className="opacity-40" />
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div
          className="px-5 py-4 border-t flex-shrink-0"
          style={{ borderColor: "#222" }}
        >
          <p className="text-white/30 text-xs font-body text-center">
            Har Trend, Har Zarurat, Ek Hi Jagah
          </p>
        </div>
      </dialog>
    </>
  );
}
