import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "../store/cart";
import { useWishlistStore } from "../store/wishlist";
import type { Product } from "../types";
import { showCartToast } from "./ui/Toast";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 1 }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const addToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.isInWishlist(product.id));

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          (1 - Number(product.price) / Number(product.originalPrice)) * 100,
        )
      : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    showCartToast(product.name);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const imageSrc =
    product.images && product.images.length > 0
      ? product.images[0]
      : "/assets/images/placeholder.svg";

  return (
    <div
      data-ocid={`product.item.${index}`}
      className="group relative bg-card rounded-lg overflow-hidden border border-border transition-smooth"
      style={{
        boxShadow: hovered ? "var(--shadow-hover)" : "var(--shadow-card)",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link
        to="/product/$productId"
        params={{ productId: product.id.toString() }}
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <span className="bg-accent text-black text-xs font-bold px-2 py-0.5 rounded-sm font-display uppercase tracking-wide">
                New
              </span>
            )}
            {product.isTrending && !product.isNew && (
              <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-sm font-display uppercase tracking-wide">
                Trending
              </span>
            )}
            {discount > 0 && (
              <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-0.5 rounded-sm font-display">
                -{discount}%
              </span>
            )}
          </div>
          {/* Wishlist */}
          <button
            type="button"
            data-ocid={`product.wishlist.${index}`}
            onClick={handleWishlist}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center transition-smooth hover:bg-card"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
          >
            <Heart
              size={16}
              className={
                isWishlisted
                  ? "text-red-500 fill-red-500"
                  : "text-muted-foreground"
              }
            />
          </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-3">
        <p className="text-muted-foreground text-xs font-body capitalize mb-0.5">
          {product.subcategory || product.category}
        </p>
        <Link
          to="/product/$productId"
          params={{ productId: product.id.toString() }}
        >
          <h3 className="font-display font-semibold text-sm text-foreground line-clamp-1 hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-1.5">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={11}
                className={
                  star <= Math.floor(product.rating)
                    ? "text-accent fill-accent"
                    : "text-muted-foreground"
                }
              />
            ))}
          </div>
          <span className="text-muted-foreground text-xs font-body">
            ({product.reviewCount.toString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="font-display font-bold text-base text-foreground">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-muted-foreground text-xs line-through font-body">
              ₹{Number(product.originalPrice).toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            data-ocid={`product.add_to_cart.${index}`}
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground text-xs font-body font-medium px-3 py-2 rounded-md hover:bg-accent hover:text-black transition-smooth"
          >
            <ShoppingCart size={13} />
            Add to Cart
          </button>
          <Link
            to="/product/$productId"
            params={{ productId: product.id.toString() }}
            data-ocid={`product.view.${index}`}
            className="px-3 py-2 border border-border rounded-md text-xs font-body text-muted-foreground hover:text-accent hover:border-accent transition-smooth whitespace-nowrap"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
