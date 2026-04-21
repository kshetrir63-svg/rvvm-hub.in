module {
  // Banner displayed on homepage / promotional sections
  public type Banner = {
    id : Nat;
    title : Text;
    subtitle : Text;
    ctaText : Text;
    imageUrl : Text; // stored via object-storage extension
    isActive : Bool;
    order : Nat; // display sort order
    createdAt : Int;
    updatedAt : Int;
  };

  // Input type for create / update (no id / timestamps)
  public type BannerInput = {
    title : Text;
    subtitle : Text;
    ctaText : Text;
    imageUrl : Text;
    isActive : Bool;
    order : Nat;
  };

  // Extended order status variants beyond the basic "confirmed"
  public type OrderStatus = {
    #Pending;
    #Confirmed;
    #Shipped;
    #Delivered;
    #Completed;
    #Cancelled;
  };

  // Note attached to an order by admin
  public type OrderNote = {
    note : Text;
    addedAt : Int;
  };

  // Full admin view of order (adds notes + typed status)
  public type AdminOrder = {
    id : Text;
    items : [{ productId : Nat; quantity : Nat }];
    totalAmount : Nat;
    customerName : Text;
    phone : Text;
    email : Text;
    address : Text;
    city : Text;
    state : Text;
    pincode : Text;
    paymentMethod : Text;
    status : OrderStatus;
    createdAt : Int;
    notes : [OrderNote];
  };

  // Bulk update payloads
  public type StockUpdate = {
    productId : Nat;
    stock : Nat;
  };

  public type PriceUpdate = {
    productId : Nat;
    price : Nat;
    originalPrice : ?Nat;
  };

  // Reorder threshold entry
  public type ReorderThreshold = {
    productId : Nat;
    threshold : Nat;
  };

  // Dashboard summary stats
  public type DashboardStats = {
    totalProducts : Nat;
    totalOrders : Nat;
    lowStockCount : Nat;
    outOfStockCount : Nat;
    recentOrders : [AdminOrder];
  };

  // Product create / update input — all mutable fields
  public type ProductInput = {
    name : Text;
    category : Text;
    subcategory : Text;
    price : Nat;
    originalPrice : ?Nat;
    description : Text;
    features : [Text];
    images : [Text];
    rating : Float;
    reviewCount : Nat;
    stock : Nat;
    isNew : Bool;
    isTrending : Bool;
    isFeatured : Bool;
  };

  // Category create / update input
  public type CategoryInput = {
    id : Text;
    name : Text;
    icon : Text;
    subcategories : [Text];
  };
};
