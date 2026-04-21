import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AdminOrder,
  Banner,
  BannerInput,
  Category,
  CategoryInput,
  DashboardStats,
  PriceUpdate,
  Product,
  ProductInput,
  StockUpdate,
} from "./types";

function useAdminActor() {
  return useActor(createActor);
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export function useAdminDashboard() {
  const { actor, isFetching } = useAdminActor();
  return useQuery<DashboardStats>({
    queryKey: ["admin", "dashboard"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminGetDashboardStats() as Promise<DashboardStats>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export function useAdminOrders() {
  const { actor, isFetching } = useAdminActor();
  return useQuery<AdminOrder[]>({
    queryKey: ["admin", "orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllOrders() as Promise<AdminOrder[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAdminOrderById(orderId: string | null) {
  const { actor, isFetching } = useAdminActor();
  return useQuery<AdminOrder | null>({
    queryKey: ["admin", "order", orderId],
    queryFn: async () => {
      if (!actor || !orderId) return null;
      return actor.adminGetOrderById(orderId) as Promise<AdminOrder | null>;
    },
    enabled: !!actor && !isFetching && !!orderId,
  });
}

export function useAdminUpdateOrderStatus() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { orderId: string; status: string }>({
    mutationFn: async ({ orderId, status }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateOrderStatus(orderId, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "orders"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useAdminAddOrderNote() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { orderId: string; note: string }>({
    mutationFn: async ({ orderId, note }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminAddOrderNote(orderId, note);
    },
    onSuccess: (_data, { orderId }) => {
      qc.invalidateQueries({ queryKey: ["admin", "order", orderId] });
    },
  });
}

// ─── Products ─────────────────────────────────────────────────────────────────

export function useAdminProducts() {
  const { actor, isFetching } = useAdminActor();
  return useQuery<Product[]>({
    queryKey: ["admin", "products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts() as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAdminCreateProduct() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<bigint, Error, ProductInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminCreateProduct(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useAdminUpdateProduct() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { id: bigint; input: ProductInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateProduct(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useAdminDeleteProduct() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminDeleteProduct(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

// ─── Categories ───────────────────────────────────────────────────────────────

export function useAdminCategories() {
  const { actor, isFetching } = useAdminActor();
  return useQuery<Category[]>({
    queryKey: ["admin", "categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories() as Promise<Category[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useAdminCreateCategory() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, CategoryInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminCreateCategory(input);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "categories"] }),
  });
}

export function useAdminUpdateCategory() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { id: string; input: CategoryInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateCategory(id, input);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "categories"] }),
  });
}

export function useAdminDeleteCategory() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, string>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminDeleteCategory(id);
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ["admin", "categories"] }),
  });
}

// ─── Banners ──────────────────────────────────────────────────────────────────

export function useAdminBanners() {
  const { actor, isFetching } = useAdminActor();
  return useQuery<Banner[]>({
    queryKey: ["admin", "banners"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBanners() as Promise<Banner[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAdminCreateBanner() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<bigint, Error, BannerInput>({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminCreateBanner(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "banners"] }),
  });
}

export function useAdminUpdateBanner() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { id: bigint; input: BannerInput }>({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateBanner(id, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "banners"] }),
  });
}

export function useAdminDeleteBanner() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminDeleteBanner(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", "banners"] }),
  });
}

// ─── Inventory / Low Stock ────────────────────────────────────────────────────

export function useAdminLowStock() {
  const { actor, isFetching } = useAdminActor();
  return useQuery<Product[]>({
    queryKey: ["admin", "lowstock"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetLowStockProducts() as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAdminBulkUpdateStock() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<void, Error, StockUpdate[]>({
    mutationFn: async (updates) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminBulkUpdateStock(updates);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["admin", "lowstock"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useAdminBulkUpdatePrices() {
  const { actor } = useAdminActor();
  const qc = useQueryClient();
  return useMutation<void, Error, PriceUpdate[]>({
    mutationFn: async (updates) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminBulkUpdatePrices(updates);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
