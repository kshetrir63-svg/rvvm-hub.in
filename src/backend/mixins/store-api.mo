import Types "../types";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  products : List.List<Types.Product>,
  categories : List.List<Types.Category>,
  orders : List.List<Types.Order>,
  reviews : List.List<Types.Review>,
) {
  public query func getCategories() : async [Types.Category] {
    categories.toArray();
  };

  public query func getProducts() : async [Types.Product] {
    products.toArray();
  };

  public query func getProductById(id : Nat) : async ?Types.Product {
    products.find(func(p : Types.Product) : Bool = p.id == id);
  };

  public query func getProductsByCategory(category : Text) : async [Types.Product] {
    products.filter(func(p : Types.Product) : Bool = p.category == category).toArray();
  };

  public query func getProductsBySubcategory(category : Text, subcategory : Text) : async [Types.Product] {
    products.filter(func(p : Types.Product) : Bool = p.category == category and p.subcategory == subcategory).toArray();
  };

  public query func getFeaturedProducts() : async [Types.Product] {
    products.filter(func(p : Types.Product) : Bool = p.isFeatured).toArray();
  };

  public query func getTrendingProducts() : async [Types.Product] {
    products.filter(func(p : Types.Product) : Bool = p.isTrending).toArray();
  };

  public query func getReviewsByProduct(productId : Nat) : async [Types.Review] {
    reviews.filter(func(r : Types.Review) : Bool = r.productId == productId).toArray();
  };

  public func placeOrder(order : Types.Order) : async Text {
    let orderId = "RVVM-" # (1000 + orders.size()).toText();
    let savedOrder : Types.Order = { order with id = orderId; status = "confirmed"; createdAt = Time.now() };
    orders.add(savedOrder);
    orderId;
  };
};
