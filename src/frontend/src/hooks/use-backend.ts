import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Category, Order, Product, Review } from "../types";

const STALE_5MIN = 5 * 60 * 1000;

function useBackendActor() {
  return useActor(createActor);
}

export function useProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts() as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN,
  });
}

export function useProductById(id: bigint | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getProductById(id) as Promise<Product | null>;
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: STALE_5MIN,
  });
}

export function useProductsByCategory(category: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category) as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching && !!category,
    staleTime: STALE_5MIN,
  });
}

export function useProductsBySubcategory(
  category: string,
  subcategory: string,
) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", "subcategory", category, subcategory],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsBySubcategory(category, subcategory) as Promise<
        Product[]
      >;
    },
    enabled: !!actor && !isFetching && !!category && !!subcategory,
    staleTime: STALE_5MIN,
  });
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedProducts() as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN,
  });
}

export function useTrendingProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", "trending"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrendingProducts() as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN,
  });
}

export function useCategories() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories() as Promise<Category[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE_5MIN,
  });
}

export function useReviews(productId: bigint | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Review[]>({
    queryKey: ["reviews", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId === null) return [];
      return actor.getReviewsByProduct(productId) as Promise<Review[]>;
    },
    enabled: !!actor && !isFetching && productId !== null,
    staleTime: STALE_5MIN,
  });
}

export function usePlaceOrder() {
  const { actor } = useBackendActor();
  return useMutation<string, Error, Order>({
    mutationFn: async (order: Order) => {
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
          quantity: BigInt(item.quantity),
        })),
        pincode: order.pincode,
      };
      return actor.placeOrder(backendOrder);
    },
  });
}
