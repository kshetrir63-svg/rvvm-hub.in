import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ChevronRight,
  Heart,
  Minus,
  Package,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { showCartToast } from "../components/ui/Toast";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import {
  useProductById,
  useProductsByCategory,
  useReviews,
} from "../hooks/use-backend";
import { useCartStore } from "../store/cart";
import { useWishlistStore } from "../store/wishlist";

const SIZES = ["S", "M", "L", "XL", "XXL"];
const COLORS = [
  { name: "Black", value: "#000" },
  { name: "White", value: "#fff" },
  { name: "Navy", value: "#1a237e" },
  { name: "Red", value: "#c62828" },
];

const FASHION_CATEGORIES = ["Fashion", "Kids & Baby"];
const SPEC_MAP: Record<string, [string, string][]> = {
  Electronics: [
    ["Brand", "Premium Brand"],
    ["Model", "2024 Edition"],
    ["Warranty", "1 Year Manufacturer"],
    ["Connectivity", "Bluetooth / USB"],
    ["Battery", "Up to 8 Hours"],
  ],
  Fashion: [
    ["Material", "100% Premium Cotton"],
    ["Care", "Machine Wash Cold"],
    ["Fit", "Regular Fit"],
    ["Country of Origin", "India"],
  ],
  Jewelry: [
    ["Metal", "925 Sterling Silver"],
    ["Stone", "Cubic Zirconia"],
    ["Plating", "Gold Plated"],
    ["Weight", "~8g"],
  ],
  "Home & Kitchen": [
    ["Material", "Food-Grade BPA Free"],
    ["Dimensions", "30cm × 20cm × 10cm"],
    ["Care", "Dishwasher Safe"],
    ["Color", "As Shown"],
  ],
  default: [
    ["Brand", "RVVM HUB"],
    ["Country of Origin", "India"],
    ["SKU", "RVVM-2024"],
    ["In Box", "1 Unit + Instruction Manual"],
  ],
};

function StarBar({ count, max }: { count: number; max: number }) {
  const pct = max > 0 ? (count / max) * 100 : 0;
  return (
    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
      <div
        className="h-full bg-accent rounded-full transition-all"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function ReviewAvatar({ name }: { name: string }) {
  return (
    <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-sm shrink-0">
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export default function ProductDetailPage() {
  const { productId } = useParams({ from: "/product/$productId" });
  const id = productId ? BigInt(productId) : null;

  const { data: product, isLoading } = useProductById(id);
  const { data: reviews = [] } = useReviews(id);
  const { data: related = [] } = useProductsByCategory(product?.category ?? "");

  const addToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) =>
    s.isInWishlist(id ?? BigInt(-1)),
  );

  const [mainImage, setMainImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState(COLORS[0].name);
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  if (isLoading) return <LoadingSpinner />;
  if (!product) {
    return (
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center gap-4"
        data-ocid="product.error_state"
      >
        <p className="text-muted-foreground font-body">Product not found.</p>
        <Link
          to="/shop"
          className="text-accent font-display font-semibold underline"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [
          `https://picsum.photos/seed/${productId}/600/600`,
          `https://picsum.photos/seed/${productId}a/600/600`,
          `https://picsum.photos/seed/${productId}b/600/600`,
        ];

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          (1 - Number(product.price) / Number(product.originalPrice)) * 100,
        )
      : 0;

  const stockNum = Number(product.stock);
  const stockStatus =
    stockNum === 0
      ? { label: "Out of Stock", cls: "text-destructive" }
      : stockNum < 10
        ? { label: `Low Stock (${stockNum} left)`, cls: "text-amber-600" }
        : { label: "In Stock", cls: "text-emerald-600" };

  const isFashion = FASHION_CATEGORIES.includes(product.category);
  const specs = SPEC_MAP[product.category] ?? SPEC_MAP.default;

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length
      : product.rating;

  const ratingBuckets = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Number(r.rating) === star).length,
  }));

  const handleAddToCart = () => {
    addToCart(product, qty);
    showCartToast(product.name);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    void navigate({ to: "/checkout" });
  };

  const relatedProducts = related
    .filter((p) => p.id !== product.id)
    .slice(0, 6);

  return (
    <div data-ocid="product.page" className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1 text-xs font-body text-muted-foreground mb-6 flex-wrap"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link
          to="/category/$categoryId"
          params={{
            categoryId: product.category.toLowerCase().replace(/\s+/g, "-"),
          }}
          className="hover:text-accent transition-colors capitalize"
        >
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <Link
          to="/shop"
          className="hover:text-accent transition-colors capitalize"
        >
          {product.subcategory}
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground font-medium truncate max-w-[180px]">
          {product.name}
        </span>
      </nav>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
        {/* ─── Image Gallery ─── */}
        <div data-ocid="product.gallery">
          <div className="aspect-square rounded-xl overflow-hidden bg-muted border border-border">
            <img
              src={images[mainImage]}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/assets/images/placeholder.svg";
              }}
            />
          </div>
          <div className="flex gap-2 mt-3">
            {images.slice(0, 4).map((src, i) => (
              <button
                key={src}
                data-ocid={`product.thumbnail.${i + 1}`}
                type="button"
                onClick={() => setMainImage(i)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-smooth shrink-0 ${
                  mainImage === i ? "border-accent" : "border-border"
                }`}
                aria-label={`View image ${i + 1}`}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/assets/images/placeholder.svg";
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* ─── Product Info ─── */}
        <div data-ocid="product.info" className="flex flex-col gap-4">
          {/* Badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-accent/20 text-accent border-accent/30 text-xs font-body">
              {product.category}
            </Badge>
            <Badge variant="outline" className="text-xs font-body">
              {product.subcategory}
            </Badge>
            {product.isNew && (
              <Badge className="bg-accent text-black text-xs font-bold uppercase tracking-wide">
                NEW
              </Badge>
            )}
          </div>

          {/* Name */}
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground leading-snug">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  className={
                    star <= Math.floor(avgRating)
                      ? "text-accent fill-accent"
                      : "text-muted-foreground"
                  }
                />
              ))}
            </div>
            <span className="font-display font-semibold text-sm text-foreground">
              {avgRating.toFixed(1)}
            </span>
            <span className="text-muted-foreground text-sm font-body">
              ({product.reviewCount.toString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3 flex-wrap">
            <span className="font-display font-bold text-3xl text-foreground">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-muted-foreground text-lg line-through font-body">
                ₹{Number(product.originalPrice).toLocaleString("en-IN")}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-emerald-100 text-emerald-700 text-sm font-bold px-2 py-0.5 rounded font-display">
                {discount}% OFF
              </span>
            )}
          </div>

          {/* Stock */}
          <p className={`text-sm font-body font-medium ${stockStatus.cls}`}>
            ● {stockStatus.label}
          </p>

          <div className="h-px bg-border" />

          {/* Size selector */}
          {isFashion && (
            <div>
              <p className="font-display font-semibold text-sm mb-2">
                Size:{" "}
                <span className="font-body font-normal text-muted-foreground">
                  {selectedSize}
                </span>
              </p>
              <div
                className="flex gap-2 flex-wrap"
                data-ocid="product.size.select"
              >
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    data-ocid={`product.size.${s.toLowerCase()}`}
                    onClick={() => setSelectedSize(s)}
                    className={`w-10 h-10 rounded-md border text-sm font-display font-semibold transition-smooth ${
                      selectedSize === s
                        ? "border-accent bg-accent text-black"
                        : "border-border bg-card hover:border-accent hover:text-accent"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color selector */}
          <div>
            <p className="font-display font-semibold text-sm mb-2">
              Color:{" "}
              <span className="font-body font-normal text-muted-foreground">
                {selectedColor}
              </span>
            </p>
            <div className="flex gap-2" data-ocid="product.color.select">
              {COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  data-ocid={`product.color.${c.name.toLowerCase()}`}
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={c.name}
                  className={`w-8 h-8 rounded-full border-2 transition-smooth ${
                    selectedColor === c.name
                      ? "border-accent scale-110"
                      : "border-transparent hover:border-border"
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <p className="font-display font-semibold text-sm">Quantity:</p>
            <div className="flex items-center border border-border rounded-md overflow-hidden">
              <button
                type="button"
                data-ocid="product.qty.minus"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 hover:bg-muted transition-smooth disabled:opacity-40"
                disabled={qty <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="px-4 py-2 font-display font-semibold text-sm border-x border-border min-w-[3rem] text-center">
                {qty}
              </span>
              <button
                type="button"
                data-ocid="product.qty.plus"
                onClick={() => setQty((q) => Math.min(stockNum || 10, q + 1))}
                className="px-3 py-2 hover:bg-muted transition-smooth disabled:opacity-40"
                disabled={stockNum > 0 && qty >= stockNum}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 flex-wrap">
            <Button
              data-ocid="product.add_to_cart.primary_button"
              onClick={handleAddToCart}
              disabled={stockNum === 0}
              className="flex-1 min-w-[140px] bg-accent text-black hover:bg-accent/90 font-display font-bold gap-2 transition-smooth"
              size="lg"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </Button>
            <Button
              data-ocid="product.buy_now.primary_button"
              onClick={handleBuyNow}
              disabled={stockNum === 0}
              variant="outline"
              size="lg"
              className="flex-1 min-w-[120px] border-foreground text-foreground hover:bg-foreground hover:text-background font-display font-bold transition-smooth"
            >
              Buy Now
            </Button>
            <button
              type="button"
              data-ocid="product.wishlist.toggle"
              onClick={() => toggleWishlist(product)}
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-smooth shrink-0 ${
                isWishlisted
                  ? "border-red-400 bg-red-50 text-red-500"
                  : "border-border hover:border-red-400 hover:text-red-400"
              }`}
            >
              <Heart size={20} className={isWishlisted ? "fill-red-500" : ""} />
            </button>
          </div>

          {/* Trust pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {[
              { icon: Truck, label: "Delivery in 3–7 days" },
              { icon: RefreshCw, label: "7-day Returns" },
              { icon: Wallet, label: "COD Available" },
              { icon: ShieldCheck, label: "Secure Payment" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 bg-muted rounded-lg p-2.5 text-center"
              >
                <Icon size={16} className="text-accent" />
                <span className="text-xs font-body text-muted-foreground leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Tabs ─── */}
      <div className="mb-14" data-ocid="product.tabs">
        <Tabs defaultValue="description">
          <TabsList className="mb-6 bg-muted">
            <TabsTrigger
              value="description"
              data-ocid="product.tab.description"
            >
              Description
            </TabsTrigger>
            <TabsTrigger value="features" data-ocid="product.tab.features">
              Features
            </TabsTrigger>
            <TabsTrigger
              value="specifications"
              data-ocid="product.tab.specifications"
            >
              Specifications
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="description"
            className="text-foreground font-body leading-relaxed text-sm"
          >
            {product.description}
          </TabsContent>

          <TabsContent value="features">
            <ul className="space-y-2">
              {(product.features.length > 0
                ? product.features
                : [
                    "Premium quality materials",
                    "Crafted for everyday use",
                    "Thoughtfully designed for comfort",
                    "Durable and long-lasting",
                  ]
              ).map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 font-body text-sm"
                >
                  <span className="text-accent mt-0.5">✦</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="specifications">
            <div className="border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {specs.map(([key, val], i) => (
                    <tr
                      key={key}
                      className={i % 2 === 0 ? "bg-muted/40" : "bg-card"}
                    >
                      <td className="px-4 py-3 font-display font-semibold text-foreground w-40 border-r border-border">
                        {key}
                      </td>
                      <td className="px-4 py-3 font-body text-muted-foreground">
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* ─── Reviews ─── */}
      <div className="mb-14" data-ocid="product.reviews.section">
        <h2 className="font-display font-bold text-xl mb-6">
          Customer Reviews
        </h2>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Rating summary */}
            <div className="bg-card rounded-xl border border-border p-6 flex flex-col items-center gap-3">
              <span className="font-display font-bold text-5xl text-foreground">
                {avgRating.toFixed(1)}
              </span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={18}
                    className={
                      s <= Math.round(avgRating)
                        ? "text-accent fill-accent"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>
              <p className="text-muted-foreground text-sm font-body">
                {reviews.length} reviews
              </p>
              <div className="w-full space-y-1.5 mt-2">
                {ratingBuckets.map(({ star, count }) => (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-xs font-body w-3 text-right text-muted-foreground">
                      {star}
                    </span>
                    <Star
                      size={10}
                      className="text-accent fill-accent shrink-0"
                    />
                    <StarBar count={count} max={reviews.length} />
                    <span className="text-xs font-body text-muted-foreground w-4">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review list */}
            <div className="md:col-span-2 space-y-4">
              {reviews.map((review, reviewIdx) => (
                <div
                  key={`${review.userName}-${review.date}`}
                  data-ocid={`product.review.item.${reviewIdx + 1}`}
                  className="bg-card border border-border rounded-xl p-5"
                >
                  <div className="flex items-start gap-3">
                    <ReviewAvatar name={review.userName} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-display font-semibold text-sm text-foreground">
                          {review.userName}
                        </span>
                        <span className="text-muted-foreground text-xs font-body">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex gap-0.5 my-1.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            className={
                              s <= Number(review.rating)
                                ? "text-accent fill-accent"
                                : "text-muted-foreground"
                            }
                          />
                        ))}
                      </div>
                      <p className="text-sm font-body text-muted-foreground leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            data-ocid="product.reviews.empty_state"
            className="bg-muted/40 rounded-xl border border-border p-10 text-center"
          >
            <Star size={32} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-display font-semibold text-foreground mb-1">
              No reviews yet
            </p>
            <p className="text-muted-foreground text-sm font-body">
              Be the first to review this product
            </p>
          </div>
        )}
      </div>

      {/* ─── Related Products ─── */}
      {relatedProducts.length > 0 && (
        <div data-ocid="product.related.section">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-xl">
              You Might Also Like
            </h2>
            <Link
              to="/category/$categoryId"
              params={{
                categoryId: product.category.toLowerCase().replace(/\s+/g, "-"),
              }}
              className="text-accent text-sm font-display font-semibold hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id.toString()} product={p} index={i + 1} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
