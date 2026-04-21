import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCartStore } from "../store/cart";

interface HeaderProps {
  scrolled: boolean;
  onMenuOpen: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  {
    label: "Fashion",
    href: "/category/fashion",
    sub: [
      "Men's Clothing",
      "Women's Clothing",
      "Kids Fashion",
      "Bags & Wallets",
    ],
  },
  {
    label: "Beauty",
    href: "/category/beauty",
    sub: [
      "Bath & Shower",
      "Fragrances",
      "Hair Accessories",
      "Manicure & Pedicure",
    ],
  },
  {
    label: "Electronics",
    href: "/category/electronics",
    sub: [
      "Mobiles",
      "Phone Covers",
      "Computer Accessories",
      "Small Electronics",
    ],
  },
  {
    label: "Home & Kitchen",
    href: "/category/home-kitchen",
    sub: [
      "Home Essentials",
      "Kitchen Essentials",
      "Home Decor",
      "Kitchen Decor",
    ],
  },
  {
    label: "Jewelry",
    href: "/category/jewelry",
    sub: ["Men's Jewellery", "Women's Jewellery", "Bracelets", "Rings"],
  },
  {
    label: "Kids",
    href: "/category/kids-baby",
    sub: ["Baby Products", "Toys", "Kids Fashion"],
  },
  {
    label: "Gifts",
    href: "/category/gifts",
    sub: ["Men's Gifts", "Women's Gifts", "Birthday Gifts", "Gift Boxes"],
  },
  {
    label: "Automotive",
    href: "/category/automotive",
    sub: ["Car Accessories", "Bike Accessories", "Cleaning & Tools"],
  },
];

export default function Header({ scrolled, onMenuOpen }: HeaderProps) {
  const itemCount = useCartStore((s) => s.itemCount());
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      void navigate({ to: "/shop" });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const openDropdown = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(label);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <header
      data-ocid="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled ? "shadow-lg" : ""
      }`}
      style={{ backgroundColor: "#000000" }}
    >
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">
        <div className="flex items-center h-16 lg:h-20 gap-4">
          {/* Mobile hamburger */}
          <button
            type="button"
            data-ocid="header.menu_button"
            onClick={onMenuOpen}
            className="lg:hidden text-white p-1 rounded hover:text-accent transition-colors"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link
            to="/"
            data-ocid="header.logo_link"
            className="flex-shrink-0 flex flex-col leading-none"
          >
            <span className="font-display font-bold text-xl lg:text-2xl tracking-wide">
              <span className="text-accent">RVVM</span>
              <span className="text-white"> HUB</span>
            </span>
            <span className="hidden lg:block text-white/60 text-xs font-body tracking-widest">
              Fashion | Gadgets | Lifestyle
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            ref={dropdownRef}
            className="hidden lg:flex items-center gap-1 flex-1 mx-6"
          >
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.sub && openDropdown(item.label)}
                onMouseLeave={() => item.sub && scheduleClose()}
              >
                <Link
                  to={item.href}
                  data-ocid={`header.nav_${item.label.toLowerCase().replace(/[^a-z0-9]/g, "_")}_link`}
                  className="flex items-center gap-0.5 px-3 py-2 text-white/80 hover:text-accent text-sm font-body transition-colors whitespace-nowrap"
                >
                  {item.label}
                  {item.sub && <ChevronDown size={12} className="opacity-60" />}
                </Link>

                {item.sub && activeDropdown === item.label && (
                  <div
                    className="absolute top-full left-0 w-52 rounded-md shadow-xl border border-white/10 z-50 py-2"
                    style={{ backgroundColor: "#1a1a1a" }}
                    onMouseEnter={() => openDropdown(item.label)}
                    onMouseLeave={scheduleClose}
                  >
                    {item.sub.map((sub) => (
                      <Link
                        key={sub}
                        to={item.href}
                        className="block px-4 py-2 text-white/70 hover:text-accent hover:bg-white/5 text-sm transition-colors"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 ml-auto">
            {/* Desktop search */}
            <div className="hidden lg:flex items-center">
              {searchOpen ? (
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center"
                >
                  <input
                    data-ocid="header.search_input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="bg-white/10 border border-white/20 rounded-l-md px-3 py-1.5 text-white text-sm placeholder-white/40 outline-none focus:border-accent w-52"
                  />
                  <button
                    type="submit"
                    className="bg-accent text-black px-3 py-1.5 rounded-r-md hover:opacity-90 transition-opacity"
                    aria-label="Search"
                  >
                    <Search size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="ml-2 text-white/60 hover:text-white"
                    aria-label="Close search"
                  >
                    <X size={16} />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  data-ocid="header.search_button"
                  onClick={() => setSearchOpen(true)}
                  className="text-white/80 hover:text-accent p-2 transition-colors"
                  aria-label="Search"
                >
                  <Search size={20} />
                </button>
              )}
            </div>

            {/* Mobile search */}
            <button
              type="button"
              data-ocid="header.mobile_search_button"
              className="lg:hidden text-white/80 hover:text-accent p-1 transition-colors"
              aria-label="Search"
              onClick={() => void navigate({ to: "/shop" })}
            >
              <Search size={20} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              data-ocid="header.wishlist_link"
              className="text-white/80 hover:text-accent p-2 transition-colors"
              aria-label="Wishlist"
            >
              <Heart size={20} />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              data-ocid="header.cart_link"
              className="relative text-white/80 hover:text-accent p-2 transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-black text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
