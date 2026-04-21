import Types "types";
import AdminTypes "types-admin";
import StoreLib "lib/Store";
import StoreApi "mixins/store-api";
import AdminApi "mixins/admin-api";

import List "mo:core/List";


actor {
  // ── Shared store state (customer-facing + admin) ──────────────────────────
  let products = List.empty<Types.Product>();
  let categories = List.empty<Types.Category>();
  let orders = List.empty<Types.Order>();
  let reviews = List.empty<Types.Review>();

  // ── Admin-only state ──────────────────────────────────────────────────────
  let banners = List.empty<AdminTypes.Banner>();
  let adminOrders = List.empty<AdminTypes.AdminOrder>(); // enriched order metadata
  let thresholds = List.empty<AdminTypes.ReorderThreshold>();
  let nextProductId : [var Nat] = [var 51];
  let nextBannerId : [var Nat] = [var 1];

  // ── Initialization guard — seeding happens exactly ONCE ───────────────────
  // Array is used so the mixin can also read/write this flag (clearAndReseed).
  // With enhanced orthogonal persistence, this array and its contents survive
  // upgrades and redeployments — the [var false] initializer runs only when
  // the actor is first created, not on upgrades.
  let seedDone : [var Bool] = [var false];

  // Seed on very first run only — skipped on every subsequent upgrade/redeploy
  if (not seedDone[0]) {
    StoreLib.seedCategories(categories);
    StoreLib.seedProducts(products);
    StoreLib.seedReviews(reviews);
    seedDone[0] := true;
  };

  // ── Mixin composition ─────────────────────────────────────────────────────
  include StoreApi(products, categories, orders, reviews);
  include AdminApi(
    products,
    categories,
    orders,
    reviews,
    banners,
    adminOrders,
    thresholds,
    nextProductId,
    nextBannerId,
    seedDone,
  );
};
