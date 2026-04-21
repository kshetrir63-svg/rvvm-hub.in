import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Flame,
  RefreshCw,
  ShieldCheck,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/ui/SkeletonCard";
import {
  useCategories,
  useFeaturedProducts,
  useProducts,
  useTrendingProducts,
} from "../hooks/use-backend";

const trustPillars = [
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Delivered in 3-7 business days",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    desc: "100% safe & encrypted",
  },
  {
    icon: RefreshCw,
    title: "Easy Return",
    desc: "7-day hassle-free returns",
  },
  {
    icon: Star,
    title: "Quality Products",
    desc: "Verified & trusted products",
  },
];

const SKELETON_KEYS_8 = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];
const SKELETON_KEYS_6 = ["s1", "s2", "s3", "s4", "s5", "s6"];

function SectionTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-8">
      <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
        {children}
      </h2>
      <div className="mx-auto w-16 h-0.5 bg-accent rounded-full" />
      {subtitle && (
        <p className="text-muted-foreground font-body text-sm mt-3">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const { data: categories, isLoading: catLoading } = useCategories();
  const { data: trending, isLoading: trendLoading } = useTrendingProducts();
  const { data: featured, isLoading: featLoading } = useFeaturedProducts();
  const { data: allProducts } = useProducts();

  const newArrivals = allProducts?.filter((p) => p.isNew).slice(0, 6) ?? [];

  return (
    <div className="min-h-screen">
      {/* ── HERO ────────────────────────────────── */}
      <section
        data-ocid="hero.section"
        className="relative overflow-hidden bg-[#000000] min-h-[92vh] flex items-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1600x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40 z-0" />

        <div className="relative z-10 container mx-auto px-4 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 border border-accent/50 text-accent text-xs font-display font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
            >
              <Flame size={12} />
              India's Premium Shopping Hub
            </motion.div>

            {/* Brand name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-display font-bold text-6xl md:text-8xl text-accent leading-none tracking-tight mb-4"
            >
              RVVM
              <br />
              <span className="text-white">HUB</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="font-display font-semibold text-xl md:text-2xl text-white mb-2"
            >
              Har Trend, Har Zarurat, Ek Hi Jagah
            </motion.p>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-body text-sm text-white/60 tracking-widest uppercase mb-8"
            >
              Fashion · Gadgets · Jewelry · Home & Kitchen · And More
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/shop"
                data-ocid="hero.shop_now_button"
                className="inline-flex items-center gap-2 bg-accent text-black font-display font-bold px-8 py-3.5 rounded-full hover:bg-accent/90 transition-smooth shadow-lg shadow-accent/20"
              >
                Shop Now <ArrowRight size={16} />
              </Link>
              <a
                href="#categories"
                data-ocid="hero.explore_button"
                className="inline-flex items-center gap-2 border-2 border-accent text-accent font-display font-semibold px-8 py-3.5 rounded-full hover:bg-accent/10 transition-smooth"
              >
                Explore Categories
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Gold divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent z-10" />
      </section>

      {/* ── CATEGORIES ───────────────────────────── */}
      <section
        id="categories"
        data-ocid="categories.section"
        className="py-16 bg-background"
      >
        <div className="container mx-auto px-4">
          <SectionTitle subtitle="Browse our curated collection of 8 premium categories">
            Shop By Category
          </SectionTitle>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {catLoading
              ? SKELETON_KEYS_8.map((k) => (
                  <div
                    key={k}
                    className="h-28 bg-card border border-border rounded-xl animate-pulse"
                  />
                ))
              : (categories ?? []).map((cat, i) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                  >
                    <CategoryCard category={cat} index={i + 1} />
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* ── TRENDING ─────────────────────────────── */}
      <section data-ocid="trending.section" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground flex items-center gap-2 mb-2">
                <Flame className="text-accent" size={28} />
                Trending Now
              </h2>
              <div className="w-16 h-0.5 bg-accent rounded-full" />
            </div>
            <Link
              to="/shop"
              data-ocid="trending.view_all_link"
              className="inline-flex items-center gap-1.5 text-accent font-display font-semibold text-sm border border-accent/40 px-4 py-2 rounded-full hover:bg-accent/10 transition-smooth"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {trendLoading
              ? SKELETON_KEYS_8.map((k) => <SkeletonCard key={k} />)
              : (trending ?? []).slice(0, 8).map((product, i) => (
                  <motion.div
                    key={product.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                  >
                    <ProductCard product={product} index={i + 1} />
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* ── SPECIAL OFFER BANNER ─────────────────── */}
      <section
        data-ocid="offer.section"
        className="py-16 bg-accent relative overflow-hidden"
      >
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-black/10 text-black text-xs font-display font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              <Tag size={12} /> Limited Time Offer
            </div>
            <p className="font-display font-bold text-black text-5xl md:text-7xl leading-none mb-3">
              Up to 40% OFF
            </p>
            <p className="font-body text-black/70 text-lg mb-8">
              On Selected Products Across All Categories
            </p>
            <Link
              to="/shop"
              data-ocid="offer.shop_deals_button"
              className="inline-flex items-center gap-2 bg-black text-white font-display font-bold px-10 py-4 rounded-full hover:bg-black/80 transition-smooth shadow-lg text-lg"
            >
              Shop Deals <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ─────────────────────── */}
      <section data-ocid="featured.section" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
                Featured Products
              </h2>
              <div className="w-16 h-0.5 bg-accent rounded-full" />
            </div>
            <Link
              to="/shop"
              data-ocid="featured.view_all_link"
              className="inline-flex items-center gap-1.5 text-accent font-display font-semibold text-sm border border-accent/40 px-4 py-2 rounded-full hover:bg-accent/10 transition-smooth"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featLoading
              ? SKELETON_KEYS_8.map((k) => <SkeletonCard key={k} />)
              : (featured ?? []).slice(0, 8).map((product, i) => (
                  <motion.div
                    key={product.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                  >
                    <ProductCard product={product} index={i + 1} />
                  </motion.div>
                ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/shop"
              data-ocid="featured.view_all_products_button"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display font-semibold px-8 py-3.5 rounded-full hover:bg-accent hover:text-black transition-smooth"
            >
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────── */}
      <section data-ocid="trust.section" className="py-16 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-2">
              Why Choose RVVM HUB?
            </h2>
            <div className="mx-auto w-16 h-0.5 bg-accent rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="flex flex-col items-center text-center gap-4 p-6 rounded-xl border border-white/10 hover:border-accent/50 transition-smooth"
              >
                <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
                  <pillar.icon size={24} className="text-accent" />
                </div>
                <div>
                  <p className="font-display font-bold text-white text-base mb-1">
                    {pillar.title}
                  </p>
                  <p className="font-body text-white/50 text-xs leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ─────────────────────────── */}
      {(newArrivals.length > 0 || !allProducts) && (
        <section data-ocid="new_arrivals.section" className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <SectionTitle subtitle="Freshly stocked — be the first to own them">
              New Arrivals ✨
            </SectionTitle>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {!allProducts
                ? SKELETON_KEYS_6.map((k) => <SkeletonCard key={k} />)
                : newArrivals.slice(0, 6).map((product, i) => (
                    <motion.div
                      key={product.id.toString()}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07, duration: 0.4 }}
                    >
                      <ProductCard product={product} index={i + 1} />
                    </motion.div>
                  ))}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/shop"
                data-ocid="new_arrivals.see_all_button"
                className="inline-flex items-center gap-2 border-2 border-accent text-accent font-display font-semibold px-8 py-3.5 rounded-full hover:bg-accent/10 transition-smooth"
              >
                See All New Arrivals <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
