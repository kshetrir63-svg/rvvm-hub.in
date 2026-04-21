import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { ChevronDown, MessageCircle, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

type FaqCategory =
  | "All"
  | "Delivery"
  | "Returns"
  | "Payment"
  | "Products"
  | "Account";

interface FaqItem {
  q: string;
  a: string;
  category: Exclude<FaqCategory, "All">;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "How long does delivery take?",
    a: "We deliver within 3-7 working days for most locations across India. Metro cities typically receive orders in 3-4 days, while other areas may take 5-7 days.",
    category: "Delivery",
  },
  {
    q: "What are the shipping charges?",
    a: "Shipping is FREE on orders above ₹999. For orders below ₹999, a flat shipping fee of ₹50 is charged.",
    category: "Delivery",
  },
  {
    q: "Do you deliver pan-India?",
    a: "Yes! We deliver to all pin codes across India. Some remote areas may take additional time.",
    category: "Delivery",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 7-day easy return policy. If you're not satisfied with your purchase, you can return it within 7 days of delivery for a full refund or exchange.",
    category: "Returns",
  },
  {
    q: "How do I initiate a return?",
    a: "Simply WhatsApp us with your order ID and reason for return. Our team will arrange a pickup within 24-48 hours.",
    category: "Returns",
  },
  {
    q: "Which items are non-returnable?",
    a: "Perishable items, personal care products (once opened), and customized items cannot be returned. All other products are covered under our return policy.",
    category: "Returns",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Cash on Delivery (COD).",
    category: "Payment",
  },
  {
    q: "Is Cash on Delivery (COD) available?",
    a: "Yes! COD is available across India. Please keep exact change ready at the time of delivery.",
    category: "Payment",
  },
  {
    q: "Are my payment details secure?",
    a: "Yes, all transactions are 100% secure and encrypted. We never store your payment details.",
    category: "Payment",
  },
  {
    q: "Are your products genuine and of good quality?",
    a: "Absolutely! We source all products from verified suppliers. Each product goes through quality checks before being listed on our platform.",
    category: "Products",
  },
  {
    q: "How do I know if a product is in stock?",
    a: "Each product page shows the current stock status (In Stock / Low Stock / Out of Stock). We update this in real-time.",
    category: "Products",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be cancelled or modified within 2 hours of placing them. After that, contact our WhatsApp support for assistance.",
    category: "Products",
  },
];

const TABS: FaqCategory[] = [
  "All",
  "Delivery",
  "Returns",
  "Payment",
  "Products",
  "Account",
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, delay },
});

function AccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      {...fadeUp(index * 0.04)}
      className="border border-border rounded-xl overflow-hidden bg-card shadow-card"
      data-ocid={`faq.item.${index + 1}`}
    >
      <button
        onClick={onToggle}
        type="button"
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-muted/40 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        data-ocid={`faq.toggle.${index + 1}`}
      >
        <span className="font-semibold text-foreground text-sm md:text-base leading-snug pr-2">
          {item.q}
        </span>
        <ChevronDown
          className={`w-5 h-5 flex-shrink-0 text-accent transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-5 border-t border-border">
              <p className="text-muted-foreground text-sm leading-relaxed pt-4">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState<FaqCategory>("All");
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = activeTab === "All" || item.category === activeTab;
      const matchSearch =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeTab, search]);

  function handleTabChange(tab: FaqCategory) {
    setActiveTab(tab);
    setOpenIndex(null);
  }

  return (
    <div className="font-body">
      {/* Header */}
      <section className="bg-foreground text-background py-16 md:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <motion.div {...fadeUp()}>
            <Badge
              variant="outline"
              className="mb-4 border-accent text-accent bg-accent/10 text-xs tracking-widest uppercase px-4 py-1"
            >
              Help Center
            </Badge>
          </motion.div>
          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Frequently Asked <span className="text-accent">Questions</span>
          </motion.h1>
          <motion.div {...fadeUp(0.2)} className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-background/50" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenIndex(null);
              }}
              placeholder="Search your question..."
              data-ocid="faq.search_input"
              className="pl-12 bg-background/10 border-background/20 text-background placeholder:text-background/50 focus-visible:ring-accent h-12 rounded-xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-muted/40 sticky top-16 lg:top-20 z-10 border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide gap-1 py-3">
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => handleTabChange(tab)}
                data-ocid={`faq.tab.${tab.toLowerCase()}`}
                className={`flex-shrink-0 px-5 py-2 rounded-lg text-sm font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeTab === tab
                    ? "bg-foreground text-background shadow-card"
                    : "text-muted-foreground hover:text-foreground hover:bg-card"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="bg-background py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          {filtered.length > 0 ? (
            <div className="space-y-3">
              {filtered.map((item, i) => (
                <AccordionItem
                  key={`${item.category}-${i}`}
                  item={item}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <motion.div
              {...fadeUp()}
              className="text-center py-16"
              data-ocid="faq.empty_state"
            >
              <Search className="w-14 h-14 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                No results found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try a different keyword or browse all categories.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setActiveTab("All");
                }}
                className="border-accent/40 text-accent hover:bg-accent/10"
              >
                Clear Search
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted/40 py-16 md:py-20">
        <motion.div
          {...fadeUp()}
          className="max-w-2xl mx-auto px-4 text-center"
          data-ocid="faq.cta_section"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Didn't find your answer?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our team is ready to help you out personally.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button
                data-ocid="faq.contact_link"
                className="bg-foreground hover:bg-foreground/90 text-background font-bold px-8 transition-smooth w-full sm:w-auto"
              >
                Contact Us
              </Button>
            </Link>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                data-ocid="faq.whatsapp_button"
                className="border-accent/50 text-accent hover:bg-accent/10 font-bold px-8 transition-smooth w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
