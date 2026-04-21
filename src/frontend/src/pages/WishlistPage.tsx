import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { showCartToast } from "../components/ui/Toast";
import { Button } from "../components/ui/button";
import { useCartStore } from "../store/cart";
import { useWishlistStore } from "../store/wishlist";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  const handleAddAll = () => {
    for (const p of items) addToCart(p, 1);
    if (items.length > 0) showCartToast(`${items.length} items`);
  };

  return (
    <div
      data-ocid="wishlist.page"
      className="max-w-7xl mx-auto px-4 py-8 min-h-[60vh]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
            <Heart size={20} className="text-accent fill-accent" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">
              My Wishlist
            </h1>
            <p className="text-muted-foreground text-sm font-body">
              {items.length} {items.length === 1 ? "item" : "items"} saved
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <Button
            data-ocid="wishlist.add_all.primary_button"
            onClick={handleAddAll}
            className="bg-accent text-black hover:bg-accent/90 font-display font-bold gap-2 transition-smooth"
          >
            <ShoppingCart size={16} />
            Add All to Cart
          </Button>
        )}
      </div>

      {/* Empty state */}
      {items.length === 0 ? (
        <div
          data-ocid="wishlist.empty_state"
          className="flex flex-col items-center justify-center py-20 gap-5 bg-muted/30 rounded-2xl border border-border"
        >
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
            <Heart size={36} className="text-muted-foreground" />
          </div>
          <div className="text-center">
            <h2 className="font-display font-bold text-xl text-foreground mb-1">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground text-sm font-body max-w-xs">
              Save your favourite products here and come back to them anytime.
            </p>
          </div>
          <Link to="/shop" data-ocid="wishlist.shop.link">
            <Button className="bg-accent text-black hover:bg-accent/90 font-display font-bold gap-2 transition-smooth">
              <ShoppingCart size={16} />
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Grid */}
          <div
            data-ocid="wishlist.list"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          >
            {items.map((product, i) => (
              <div
                key={product.id.toString()}
                data-ocid={`wishlist.item.${i + 1}`}
                className="relative group"
              >
                <ProductCard product={product} index={i + 1} />
                {/* Remove overlay */}
                <button
                  type="button"
                  data-ocid={`wishlist.remove.${i + 1}`}
                  onClick={() => removeItem(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute top-2 left-2 z-10 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth hover:scale-110 shadow-md"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 flex items-center justify-center gap-4 flex-wrap border-t border-border pt-8">
            <Link to="/shop" data-ocid="wishlist.continue_shopping.link">
              <Button
                variant="outline"
                className="font-display font-semibold border-border hover:border-accent hover:text-accent transition-smooth"
              >
                Continue Shopping
              </Button>
            </Link>
            <Button
              data-ocid="wishlist.add_all.secondary_button"
              onClick={handleAddAll}
              className="bg-primary text-primary-foreground hover:bg-accent hover:text-black font-display font-bold gap-2 transition-smooth"
            >
              <ShoppingCart size={16} />
              Add All to Cart ({items.length})
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
