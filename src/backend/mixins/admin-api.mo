import Types "../types";
import AdminTypes "../types-admin";
import AdminLib "../lib/Admin";
import StoreLib "../lib/Store";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

/// Admin API mixin — all public shared methods for admin operations.
/// Authorization: only the canister controller (admin principal) may call update functions.
mixin (
  products : List.List<Types.Product>,
  categories : List.List<Types.Category>,
  orders : List.List<Types.Order>,
  reviews : List.List<Types.Review>,
  banners : List.List<AdminTypes.Banner>,
  adminOrders : List.List<AdminTypes.AdminOrder>,
  thresholds : List.List<AdminTypes.ReorderThreshold>,
  nextProductId : [var Nat],
  nextBannerId : [var Nat],
  seedDone : [var Bool],
) {
  /// Reject non-controller callers for all write operations.
  func requireAdmin(caller : Principal) {
    if (not caller.isController()) {
      Runtime.trap("Unauthorized: admin access required");
    };
  };

  // ── Product CRUD ──────────────────────────────────────────────────────────

  public shared ({ caller }) func adminCreateProduct(input : AdminTypes.ProductInput) : async Nat {
    requireAdmin(caller);
    let product = AdminLib.createProduct(products, nextProductId[0], input);
    nextProductId[0] += 1;
    product.id;
  };

  public shared ({ caller }) func adminUpdateProduct(id : Nat, input : AdminTypes.ProductInput) : async Bool {
    requireAdmin(caller);
    AdminLib.updateProduct(products, id, input);
  };

  public shared ({ caller }) func adminDeleteProduct(id : Nat) : async Bool {
    requireAdmin(caller);
    AdminLib.deleteProduct(products, id);
  };

  // ── Category CRUD ─────────────────────────────────────────────────────────

  public shared ({ caller }) func adminCreateCategory(input : AdminTypes.CategoryInput) : async Bool {
    requireAdmin(caller);
    AdminLib.createCategory(categories, input);
  };

  public shared ({ caller }) func adminUpdateCategory(id : Text, input : AdminTypes.CategoryInput) : async Bool {
    requireAdmin(caller);
    AdminLib.updateCategory(categories, id, input);
  };

  public shared ({ caller }) func adminDeleteCategory(id : Text) : async Bool {
    requireAdmin(caller);
    AdminLib.deleteCategory(categories, id);
  };

  public shared ({ caller }) func adminAddSubcategory(categoryId : Text, subcategory : Text) : async Bool {
    requireAdmin(caller);
    AdminLib.addSubcategory(categories, categoryId, subcategory);
  };

  public shared ({ caller }) func adminRemoveSubcategory(categoryId : Text, subcategory : Text) : async Bool {
    requireAdmin(caller);
    AdminLib.removeSubcategory(categories, categoryId, subcategory);
  };

  // ── Inventory management ──────────────────────────────────────────────────

  public shared ({ caller }) func adminBulkUpdateStock(updates : [AdminTypes.StockUpdate]) : async () {
    requireAdmin(caller);
    AdminLib.bulkUpdateStock(products, updates);
  };

  public shared ({ caller }) func adminBulkUpdatePrices(updates : [AdminTypes.PriceUpdate]) : async () {
    requireAdmin(caller);
    AdminLib.bulkUpdatePrices(products, updates);
  };

  public shared ({ caller }) func adminSetReorderThreshold(productId : Nat, threshold : Nat) : async () {
    requireAdmin(caller);
    switch (thresholds.findIndex(func(t : AdminTypes.ReorderThreshold) : Bool = t.productId == productId)) {
      case null {
        thresholds.add({ productId; threshold });
      };
      case (?idx) {
        thresholds.put(idx, { productId; threshold });
      };
    };
  };

  public query func adminGetLowStockProducts() : async [Types.Product] {
    AdminLib.getLowStockProducts(products, thresholds, 10);
  };

  // ── Order management ──────────────────────────────────────────────────────

  public query func adminGetAllOrders() : async [AdminTypes.AdminOrder] {
    AdminLib.getAllAdminOrders(orders, adminOrders);
  };

  public query func adminGetOrderById(orderId : Text) : async ?AdminTypes.AdminOrder {
    switch (orders.find(func(o : Types.Order) : Bool = o.id == orderId)) {
      case null null;
      case (?order) ?AdminLib.toAdminOrder(order, adminOrders);
    };
  };

  public shared ({ caller }) func adminUpdateOrderStatus(orderId : Text, status : Text) : async Bool {
    requireAdmin(caller);
    let newStatus = AdminLib.statusFromText(status);
    // Ensure adminOrder record exists so notes can be attached later
    switch (adminOrders.find(func(ao : AdminTypes.AdminOrder) : Bool = ao.id == orderId)) {
      case null {
        switch (orders.find(func(o : Types.Order) : Bool = o.id == orderId)) {
          case null {};
          case (?o) {
            adminOrders.add(AdminLib.toAdminOrder(o, adminOrders));
          };
        };
      };
      case (?_) {};
    };
    // Sync typed status into adminOrders
    switch (adminOrders.findIndex(func(ao : AdminTypes.AdminOrder) : Bool = ao.id == orderId)) {
      case null {};
      case (?idx) {
        let ao = adminOrders.at(idx);
        adminOrders.put(idx, { ao with status = newStatus });
      };
    };
    AdminLib.updateOrderStatus(orders, orderId, newStatus);
  };

  public shared ({ caller }) func adminAddOrderNote(orderId : Text, note : Text) : async Bool {
    requireAdmin(caller);
    let now = Time.now();
    // Ensure adminOrder record exists
    switch (adminOrders.find(func(ao : AdminTypes.AdminOrder) : Bool = ao.id == orderId)) {
      case null {
        switch (orders.find(func(o : Types.Order) : Bool = o.id == orderId)) {
          case null { return false };
          case (?o) {
            adminOrders.add(AdminLib.toAdminOrder(o, adminOrders));
          };
        };
      };
      case (?_) {};
    };
    AdminLib.addOrderNote(adminOrders, orderId, note, now);
  };

  // ── Banner management ─────────────────────────────────────────────────────

  public query func getBanners() : async [AdminTypes.Banner] {
    banners.toArray();
  };

  public shared ({ caller }) func adminCreateBanner(input : AdminTypes.BannerInput) : async Nat {
    requireAdmin(caller);
    let now = Time.now();
    let banner = AdminLib.createBanner(banners, nextBannerId[0], input, now);
    nextBannerId[0] += 1;
    banner.id;
  };

  public shared ({ caller }) func adminUpdateBanner(id : Nat, input : AdminTypes.BannerInput) : async Bool {
    requireAdmin(caller);
    let now = Time.now();
    AdminLib.updateBanner(banners, id, input, now);
  };

  public shared ({ caller }) func adminDeleteBanner(id : Nat) : async Bool {
    requireAdmin(caller);
    AdminLib.deleteBanner(banners, id);
  };

  // ── Dashboard ─────────────────────────────────────────────────────────────

  public query func adminGetDashboardStats() : async AdminTypes.DashboardStats {
    AdminLib.getDashboardStats(products, orders, adminOrders, thresholds, 10);
  };

  // ── Data reset / reseed ───────────────────────────────────────────────────

  /// Wipe all categories, products, and reviews, then reseed fresh.
  /// Use this from admin panel when data is corrupted/duplicated.
  /// Orders, banners, and admin metadata are preserved.
  public shared ({ caller }) func adminClearAndReseed() : async () {
    requireAdmin(caller);
    // Clear all seeded data (preserve orders/banners/admin metadata)
    while (categories.size() > 0) { ignore categories.removeLast() };
    while (products.size() > 0) { ignore products.removeLast() };
    while (reviews.size() > 0) { ignore reviews.removeLast() };
    // Reseed clean data
    StoreLib.seedCategories(categories);
    StoreLib.seedProducts(products);
    StoreLib.seedReviews(reviews);
    // Reset product ID counter to after seeded range
    nextProductId[0] := 51;
    // Mark as seeded
    seedDone[0] := true;
  };
};
