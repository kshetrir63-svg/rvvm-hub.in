import { Link } from "@tanstack/react-router";
import {
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  Shield,
  Star,
  Truck,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

const CATEGORIES = [
  { label: "Fashion", href: "/category/fashion" },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Jewelry", href: "/category/jewelry" },
  { label: "Home & Kitchen", href: "/category/home-kitchen" },
  { label: "Gifts", href: "/category/gifts" },
  { label: "Automotive", href: "/category/automotive" },
];

const TRUST_BADGES = [
  { icon: Truck, label: "Fast Delivery" },
  { icon: Shield, label: "Secure Payment" },
  { icon: RotateCcw, label: "Easy Return" },
  { icon: Star, label: "Quality Products" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "rvvmhub",
  );

  return (
    <footer data-ocid="footer" style={{ backgroundColor: "#000000" }}>
      {/* Trust badges */}
      <div
        className="border-y"
        style={{ borderColor: "#1f1f1f", backgroundColor: "#0d0d0d" }}
      >
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 py-3 rounded-lg border transition-smooth hover:border-accent/40"
                style={{ borderColor: "#1f1f1f" }}
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Icon size={18} className="text-accent" />
                </div>
                <span className="text-white/80 text-xs font-body font-medium text-center">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="space-y-4">
            <div>
              <span className="font-display font-bold text-2xl">
                <span className="text-accent">RVVM</span>
                <span className="text-white"> HUB</span>
              </span>
              <p className="text-white/50 text-xs mt-1 tracking-widest font-body">
                Fashion | Gadgets | Lifestyle
              </p>
            </div>
            <p className="text-white/60 text-sm font-body leading-relaxed">
              Har Trend, Har Zarurat, Ek Hi Jagah. Premium multi-category online
              shopping for fashion-forward India.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram_link"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:bg-accent/10 transition-smooth"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp_link"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:bg-accent/10 transition-smooth"
                aria-label="WhatsApp"
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                    className="text-white/60 hover:text-accent text-sm font-body transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm mb-4 uppercase tracking-wider">
              Categories
            </h4>
            <ul className="space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.href}>
                  <Link
                    to={cat.href}
                    data-ocid={`footer.cat_${cat.label.toLowerCase().replace(/[^a-z0-9]/g, "_")}_link`}
                    className="text-white/60 hover:text-accent text-sm font-body transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display font-semibold text-sm mb-4 uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white/60 text-sm font-body">
                <Mail size={14} className="text-accent flex-shrink-0" />
                <span>info@rvvmhub.com</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm font-body">
                <Phone size={14} className="text-accent flex-shrink-0" />
                <span>+91 90000 00000</span>
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm font-body">
                <MessageCircle
                  size={14}
                  className="text-accent flex-shrink-0 mt-0.5"
                />
                <a
                  href="https://wa.me/919000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  WhatsApp Support
                </a>
              </li>
            </ul>

            <div
              className="mt-5 p-3 rounded-lg"
              style={{ backgroundColor: "#0d0d0d" }}
            >
              <p className="text-white/40 text-xs font-body">
                Delivery: 3–7 working days
              </p>
              <p className="text-white/40 text-xs font-body mt-1">
                Returns: 7 days easy return
              </p>
              <p className="text-white/40 text-xs font-body mt-1">
                Payment: UPI | Card | COD
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "#1a1a1a", backgroundColor: "#050505" }}
      >
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs font-body">
            © {year} RVVM HUB. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/60 hover:text-accent transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-2">
            <span className="text-white/20 text-xs font-body">Payments:</span>
            {["COD", "UPI", "CARD"].map((method) => (
              <span
                key={method}
                className="px-2 py-0.5 rounded text-xs font-body text-white/40 border"
                style={{ borderColor: "#2a2a2a" }}
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
