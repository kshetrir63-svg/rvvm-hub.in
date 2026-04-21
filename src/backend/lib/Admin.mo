import Types "../types";
import AdminTypes "../types-admin";
import List "mo:core/List";

/// Admin domain — pure business logic, no public shared methods.
/// State is injected as parameters; this module holds no state of its own.
module {
  // ── Product helpers ──────────────────────────────────────────────────────

  public func createProduct(
    products : List.List<Types.Product>,
    nextId : Nat,
    input : AdminTypes.ProductInput,
  ) : Types.Product {
    let product : Types.Product = {
      id = nextId;
      name = input.name;
      category = input.category;
      subcategory = input.subcategory;
      price = input.price;
      originalPrice = input.originalPrice;
      description = input.description;
      features = input.features;
      images = input.images;
      rating = input.rating;
      reviewCount = input.reviewCount;
      stock = input.stock;
      isNew = input.isNew;
      isTrending = input.isTrending;
      isFeatured = input.isFeatured;
    };
    products.add(product);
    product;
  };

  public func updateProduct(
    products : List.List<Types.Product>,
    id : Nat,
    input : AdminTypes.ProductInput,
  ) : Bool {
    switch (products.findIndex(func(p : Types.Product) : Bool = p.id == id)) {
      case null false;
      case (?idx) {
        let existing = products.at(idx);
        products.put(
          idx,
          {
            existing with
            name = input.name;
            category = input.category;
            subcategory = input.subcategory;
            price = input.price;
            originalPrice = input.originalPrice;
            description = input.description;
            features = input.features;
            images = input.images;
            rating = input.rating;
            reviewCount = input.reviewCount;
            stock = input.stock;
            isNew = input.isNew;
            isTrending = input.isTrending;
            isFeatured = input.isFeatured;
          },
        );
        true;
      };
    };
  };

  public func deleteProduct(
    products : List.List<Types.Product>,
    id : Nat,
  ) : Bool {
    switch (products.findIndex(func(p : Types.Product) : Bool = p.id == id)) {
      case null false;
      case (?idx) {
        let sz = products.size();
        if (sz == 0) return false;
        let last = sz - 1;
        if (idx != last) {
          let lastItem = products.at(last);
          products.put(idx, lastItem);
        };
        ignore products.removeLast();
        true;
      };
    };
  };

  // ── Category helpers ─────────────────────────────────────────────────────

  public func createCategory(
    categories : List.List<Types.Category>,
    input : AdminTypes.CategoryInput,
  ) : Bool {
    // Reject duplicate id
    switch (categories.find(func(c : Types.Category) : Bool = c.id == input.id)) {
      case (?_) false;
      case null {
        categories.add({
          id = input.id;
          name = input.name;
          icon = input.icon;
          subcategories = input.subcategories;
        });
        true;
      };
    };
  };

  public func updateCategory(
    categories : List.List<Types.Category>,
    id : Text,
    input : AdminTypes.CategoryInput,
  ) : Bool {
    switch (categories.findIndex(func(c : Types.Category) : Bool = c.id == id)) {
      case null false;
      case (?idx) {
        categories.put(
          idx,
          {
            id = input.id;
            name = input.name;
            icon = input.icon;
            subcategories = input.subcategories;
          },
        );
        true;
      };
    };
  };

  public func deleteCategory(
    categories : List.List<Types.Category>,
    id : Text,
  ) : Bool {
    switch (categories.findIndex(func(c : Types.Category) : Bool = c.id == id)) {
      case null false;
      case (?idx) {
        let sz = categories.size();
        if (sz == 0) return false;
        let last = sz - 1;
        if (idx != last) {
          let lastItem = categories.at(last);
          categories.put(idx, lastItem);
        };
        ignore categories.removeLast();
        true;
      };
    };
  };

  public func addSubcategory(
    categories : List.List<Types.Category>,
    categoryId : Text,
    subcategory : Text,
  ) : Bool {
    switch (categories.findIndex(func(c : Types.Category) : Bool = c.id == categoryId)) {
      case null false;
      case (?idx) {
        let cat = categories.at(idx);
        // Reject duplicate subcategory
        if (cat.subcategories.find(func(s : Text) : Bool = s == subcategory) != null) {
          return false;
        };
        categories.put(idx, { cat with subcategories = cat.subcategories.concat([subcategory]) });
        true;
      };
    };
  };

  public func removeSubcategory(
    categories : List.List<Types.Category>,
    categoryId : Text,
    subcategory : Text,
  ) : Bool {
    switch (categories.findIndex(func(c : Types.Category) : Bool = c.id == categoryId)) {
      case null false;
      case (?idx) {
        let cat = categories.at(idx);
        let updated = cat.subcategories.filter(func(s : Text) : Bool = s != subcategory);
        if (updated.size() == cat.subcategories.size()) return false; // nothing removed
        categories.put(idx, { cat with subcategories = updated });
        true;
      };
    };
  };

  // ── Inventory helpers ─────────────────────────────────────────────────────

  public func bulkUpdateStock(
    products : List.List<Types.Product>,
    updates : [AdminTypes.StockUpdate],
  ) {
    products.mapInPlace(func(p : Types.Product) : Types.Product {
      switch (updates.find(func(u : AdminTypes.StockUpdate) : Bool = u.productId == p.id)) {
        case null p;
        case (?u) { { p with stock = u.stock } };
      };
    });
  };

  public func bulkUpdatePrices(
    products : List.List<Types.Product>,
    updates : [AdminTypes.PriceUpdate],
  ) {
    products.mapInPlace(func(p : Types.Product) : Types.Product {
      switch (updates.find(func(u : AdminTypes.PriceUpdate) : Bool = u.productId == p.id)) {
        case null p;
        case (?u) { { p with price = u.price; originalPrice = u.originalPrice } };
      };
    });
  };

  public func getLowStockProducts(
    products : List.List<Types.Product>,
    thresholds : List.List<AdminTypes.ReorderThreshold>,
    defaultThreshold : Nat,
  ) : [Types.Product] {
    products.filter(func(p : Types.Product) : Bool {
      let threshold = switch (thresholds.find(func(t : AdminTypes.ReorderThreshold) : Bool = t.productId == p.id)) {
        case (?t) t.threshold;
        case null defaultThreshold;
      };
      p.stock <= threshold;
    }).toArray();
  };

  // ── Order helpers ─────────────────────────────────────────────────────────

  public func statusFromText(s : Text) : AdminTypes.OrderStatus {
    switch (s) {
      case "Pending" #Pending;
      case "Confirmed" #Confirmed;
      case "Shipped" #Shipped;
      case "Delivered" #Delivered;
      case "Completed" #Completed;
      case "Cancelled" #Cancelled;
      case _ #Pending;
    };
  };

  public func statusToText(s : AdminTypes.OrderStatus) : Text {
    switch (s) {
      case (#Pending) "Pending";
      case (#Confirmed) "Confirmed";
      case (#Shipped) "Shipped";
      case (#Delivered) "Delivered";
      case (#Completed) "Completed";
      case (#Cancelled) "Cancelled";
    };
  };

  public func updateOrderStatus(
    orders : List.List<Types.Order>,
    orderId : Text,
    newStatus : AdminTypes.OrderStatus,
  ) : Bool {
    switch (orders.findIndex(func(o : Types.Order) : Bool = o.id == orderId)) {
      case null false;
      case (?idx) {
        let order = orders.at(idx);
        orders.put(idx, { order with status = statusToText(newStatus) });
        true;
      };
    };
  };

  public func addOrderNote(
    adminOrders : List.List<AdminTypes.AdminOrder>,
    orderId : Text,
    note : Text,
    now : Int,
  ) : Bool {
    switch (adminOrders.findIndex(func(o : AdminTypes.AdminOrder) : Bool = o.id == orderId)) {
      case null false;
      case (?idx) {
        let ao = adminOrders.at(idx);
        let newNote : AdminTypes.OrderNote = { note; addedAt = now };
        adminOrders.put(idx, { ao with notes = ao.notes.concat([newNote]) });
        true;
      };
    };
  };

  public func toAdminOrder(
    order : Types.Order,
    adminOrders : List.List<AdminTypes.AdminOrder>,
  ) : AdminTypes.AdminOrder {
    // Return enriched version if it already exists (has notes/typed status)
    switch (adminOrders.find(func(ao : AdminTypes.AdminOrder) : Bool = ao.id == order.id)) {
      case (?ao) ao;
      case null {
        {
          id = order.id;
          items = order.items;
          totalAmount = order.totalAmount;
          customerName = order.customerName;
          phone = order.phone;
          email = order.email;
          address = order.address;
          city = order.city;
          state = order.state;
          pincode = order.pincode;
          paymentMethod = order.paymentMethod;
          status = statusFromText(order.status);
          createdAt = order.createdAt;
          notes = [];
        };
      };
    };
  };

  public func getAllAdminOrders(
    orders : List.List<Types.Order>,
    adminOrders : List.List<AdminTypes.AdminOrder>,
  ) : [AdminTypes.AdminOrder] {
    orders.map<Types.Order, AdminTypes.AdminOrder>(func(o) {
      toAdminOrder(o, adminOrders);
    }).toArray();
  };

  // ── Banner helpers ────────────────────────────────────────────────────────

  public func createBanner(
    banners : List.List<AdminTypes.Banner>,
    nextId : Nat,
    input : AdminTypes.BannerInput,
    now : Int,
  ) : AdminTypes.Banner {
    let banner : AdminTypes.Banner = {
      id = nextId;
      title = input.title;
      subtitle = input.subtitle;
      ctaText = input.ctaText;
      imageUrl = input.imageUrl;
      isActive = input.isActive;
      order = input.order;
      createdAt = now;
      updatedAt = now;
    };
    banners.add(banner);
    banner;
  };

  public func updateBanner(
    banners : List.List<AdminTypes.Banner>,
    id : Nat,
    input : AdminTypes.BannerInput,
    now : Int,
  ) : Bool {
    switch (banners.findIndex(func(b : AdminTypes.Banner) : Bool = b.id == id)) {
      case null false;
      case (?idx) {
        let existing = banners.at(idx);
        banners.put(
          idx,
          {
            existing with
            title = input.title;
            subtitle = input.subtitle;
            ctaText = input.ctaText;
            imageUrl = input.imageUrl;
            isActive = input.isActive;
            order = input.order;
            updatedAt = now;
          },
        );
        true;
      };
    };
  };

  public func deleteBanner(
    banners : List.List<AdminTypes.Banner>,
    id : Nat,
  ) : Bool {
    switch (banners.findIndex(func(b : AdminTypes.Banner) : Bool = b.id == id)) {
      case null false;
      case (?idx) {
        let sz = banners.size();
        if (sz == 0) return false;
        let last = sz - 1;
        if (idx != last) {
          let lastItem = banners.at(last);
          banners.put(idx, lastItem);
        };
        ignore banners.removeLast();
        true;
      };
    };
  };

  // ── Dashboard helpers ─────────────────────────────────────────────────────

  public func getDashboardStats(
    products : List.List<Types.Product>,
    orders : List.List<Types.Order>,
    adminOrders : List.List<AdminTypes.AdminOrder>,
    thresholds : List.List<AdminTypes.ReorderThreshold>,
    defaultThreshold : Nat,
  ) : AdminTypes.DashboardStats {
    let totalProducts = products.size();
    let totalOrders = orders.size();

    var lowStockCount = 0;
    var outOfStockCount = 0;

    products.forEach(func(p : Types.Product) {
      if (p.stock == 0) {
        outOfStockCount += 1;
      } else {
        let threshold = switch (thresholds.find(func(t : AdminTypes.ReorderThreshold) : Bool = t.productId == p.id)) {
          case (?t) t.threshold;
          case null defaultThreshold;
        };
        if (p.stock <= threshold) {
          lowStockCount += 1;
        };
      };
    });

    // Last 5 orders as AdminOrder (most recent first)
    let allAdminOrders = getAllAdminOrders(orders, adminOrders);
    let sorted = allAdminOrders.sort(func(a : AdminTypes.AdminOrder, b : AdminTypes.AdminOrder) : { #less; #equal; #greater } {
      if (a.createdAt > b.createdAt) #less
      else if (a.createdAt < b.createdAt) #greater
      else #equal;
    });
    let recentCount = if (sorted.size() < 5) sorted.size() else 5;
    let recentOrders = sorted.sliceToArray(0, recentCount);

    {
      totalProducts;
      totalOrders;
      lowStockCount;
      outOfStockCount;
      recentOrders;
    };
  };
};
