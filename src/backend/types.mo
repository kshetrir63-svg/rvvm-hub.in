module {
  public type Product = {
    id : Nat;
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

  public type Category = {
    id : Text;
    name : Text;
    icon : Text;
    subcategories : [Text];
  };

  public type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  public type Order = {
    id : Text;
    items : [CartItem];
    totalAmount : Nat;
    customerName : Text;
    phone : Text;
    email : Text;
    address : Text;
    city : Text;
    state : Text;
    pincode : Text;
    paymentMethod : Text;
    status : Text;
    createdAt : Int;
  };

  public type Review = {
    productId : Nat;
    userName : Text;
    rating : Nat;
    comment : Text;
    date : Text;
  };
};
