import "./index-D_1rkMg6.js";
import { u as useQuery, a as useMutation, b as useActor, c as createActor } from "./backend-RVtkjY4y.js";
const STALE_5MIN = 5 * 60 * 1e3;
function useBackendActor() {
  return useActor(createActor);
}
function useProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN
  });
}
function useProductById(id) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["product", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getProductById(id);
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: STALE_5MIN
  });
}
function useProductsByCategory(category) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
    staleTime: STALE_5MIN
  });
}
function useFeaturedProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN
  });
}
function useTrendingProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["products", "trending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrendingProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN
  });
}
function useCategories() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN
  });
}
function useReviews(productId) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["reviews", productId == null ? void 0 : productId.toString()],
    queryFn: async () => {
      if (!actor || productId === null) return [];
      return actor.getReviewsByProduct(productId);
    },
    enabled: !!actor && !isFetching && productId !== null,
    staleTime: STALE_5MIN
  });
}
function usePlaceOrder() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (order) => {
      if (!actor) throw new Error("Actor not available");
      const backendOrder = {
        id: order.id,
        customerName: order.customerName,
        status: order.status,
        paymentMethod: order.paymentMethod,
        city: order.city,
        createdAt: order.createdAt,
        email: order.email,
        state: order.state,
        totalAmount: order.totalAmount,
        address: order.address,
        phone: order.phone,
        items: order.items.map((item) => ({
          productId: item.productId,
          quantity: BigInt(item.quantity)
        })),
        pincode: order.pincode
      };
      return actor.placeOrder(backendOrder);
    }
  });
}
export {
  useTrendingProducts as a,
  useFeaturedProducts as b,
  useProducts as c,
  useProductsByCategory as d,
  useProductById as e,
  useReviews as f,
  usePlaceOrder as g,
  useCategories as u
};
