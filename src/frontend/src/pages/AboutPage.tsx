import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Car,
  CheckCircle,
  Clock,
  Gem,
  Gift,
  Home,
  Package,
  Shield,
  ShoppingBag,
  Smile,
  Sparkles,
  Star,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const values = [
  {
    icon: Shield,
    title: "Trust & Quality",
    desc: "We source only verified, quality products from trusted suppliers across India.",
  },
  {
    icon: Smile,
    title: "Customer First",
    desc: "Your satisfaction is our top priority — every decision we make starts with you.",
  },
  {
    icon: Star,
    title: "Best Prices",
    desc: "Competitive pricing with regular offers and deals so you always get the best value.",
  },
];

const whyUs = [
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Delivered in 3-7 working days all over India.",
  },
  {
    icon: Package,
    title: "Easy Returns",
    desc: "7-day hassle-free return policy, no questions asked.",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    desc: "UPI, Card, Net Banking, and COD available.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    desc: "WhatsApp support always available for you.",
  },
];

const categories = [
  {
    icon: ShoppingBag,
    name: "Fashion",
    desc: "Clothing for men, women & kids",
  },
  { icon: Sparkles, name: "Beauty", desc: "Fragrances, hair & personal care" },
  { icon: Zap, name: "Electronics", desc: "Mobiles, covers & gadgets" },
  { icon: Home, name: "Home & Kitchen", desc: "Essentials, decor & more" },
  { icon: Gem, name: "Jewelry", desc: "Rings, necklaces & bracelets" },
  { icon: Users, name: "Kids & Baby", desc: "Toys, clothing & baby products" },
  { icon: Gift, name: "Gifts", desc: "For every occasion & person" },
  { icon: Car, name: "Automotive", desc: "Car & bike accessories" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function AboutPage() {
  return (
    <div className="font-body">
      {/* Hero */}
      <section className="relative bg-foreground text-background overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-accent blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-32 text-center">
          <motion.div {...fadeUp()}>
            <Badge
              variant="outline"
              className="mb-4 border-accent text-accent bg-accent/10 text-xs tracking-widest uppercase px-4 py-1"
            >
              Our Story
            </Badge>
          </motion.div>
          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          >
            About <span className="text-accent">RVVM HUB</span>
          </motion.h1>
          <motion.p
            {...fadeUp(0.2)}
            className="text-lg md:text-xl text-background/70 max-w-2xl mx-auto leading-relaxed"
          >
            Har Trend, Har Zarurat, Ek Hi Jagah
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp()}>
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 text-xs tracking-widest uppercase px-4 py-1 font-semibold">
              Who We Are
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              Our Story
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              RVVM HUB ek modern online shopping platform hai jahan aapko
              fashion, gadgets, jewelry, shoes, home decor aur daily use ke
              products ek hi jagah milte hain. Hamara goal hai customers ko
              latest trends, best quality aur affordable prices par products
              provide karna.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              RVVM HUB ka mission hai ek trusted aur popular brand banna jahan
              har customer ko value mile aur shopping easy aur enjoyable ho. We
              believe in making premium products accessible to everyone.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">1000+</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">8</p>
                <p className="text-sm text-muted-foreground">Categories</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-accent">Pan-India</p>
                <p className="text-sm text-muted-foreground">Delivery</p>
              </div>
            </div>
          </motion.div>
          <motion.div {...fadeUp(0.15)} className="relative">
            <div className="rounded-2xl overflow-hidden shadow-hover">
              <img
                src="https://picsum.photos/800/600?grayscale"
                alt="RVVM HUB store"
                className="w-full object-cover h-72 md:h-96"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-foreground text-background rounded-xl px-5 py-4 shadow-hover">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-accent" />
                <span className="text-sm font-semibold">Trusted Brand</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-muted/40 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp()} className="text-center mb-12">
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 text-xs tracking-widest uppercase px-4 py-1 font-semibold">
              What Drives Us
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Our Values
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp(i * 0.1)}
                className="bg-card rounded-2xl p-8 border border-border shadow-card hover:shadow-hover transition-smooth text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/15 mb-5">
                  <v.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {v.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose RVVM HUB */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp()} className="text-center mb-12">
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 text-xs tracking-widest uppercase px-4 py-1 font-semibold">
              Our Advantages
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Why Choose RVVM HUB?
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(i * 0.1)}
                className="flex gap-5 items-start bg-card rounded-xl p-6 border border-border shadow-card hover:shadow-hover transition-smooth"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Categories */}
      <section className="bg-muted/40 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeUp()} className="text-center mb-12">
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30 text-xs tracking-widest uppercase px-4 py-1 font-semibold">
              All In One Place
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What We Offer
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                {...fadeUp(i * 0.05)}
                className="bg-card rounded-xl p-5 border border-border text-center shadow-card hover:shadow-hover hover:border-accent/40 transition-smooth"
                data-ocid={`about.category.item.${i + 1}`}
              >
                <div className="inline-flex w-12 h-12 rounded-full bg-accent/15 items-center justify-center mb-3">
                  <cat.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {cat.name}
                </h3>
                <p className="text-muted-foreground text-xs">{cat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground py-20 md:py-28 text-center">
        <motion.div {...fadeUp()} className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-background/70 text-lg mb-8">
            Explore our collection of 1000+ products across 8 categories — all
            at your fingertips.
          </p>
          <Link to="/shop">
            <Button
              data-ocid="about.cta.primary_button"
              className="bg-accent hover:bg-accent/90 text-foreground font-bold px-10 py-3 text-base rounded-full transition-smooth shadow-hover"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Shop Now
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
