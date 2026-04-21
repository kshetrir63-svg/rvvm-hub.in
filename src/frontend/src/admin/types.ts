import type {
  AdminOrder,
  Banner,
  BannerInput,
  Category,
  CategoryInput,
  DashboardStats,
  OrderStatus,
  PriceUpdate,
  Product,
  ProductInput,
  StockUpdate,
} from "../backend.d";

export type {
  AdminOrder,
  Banner,
  BannerInput,
  Category,
  CategoryInput,
  DashboardStats,
  OrderStatus,
  PriceUpdate,
  Product,
  ProductInput,
  StockUpdate,
};

export interface AdminUser {
  username: string;
  isAuthenticated: boolean;
}

export interface AdminAuthState {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

export type OrderStatusOption = {
  value: string;
  label: string;
  color: string;
};

export const ORDER_STATUS_OPTIONS: OrderStatusOption[] = [
  {
    value: "Pending",
    label: "Pending",
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    value: "Confirmed",
    label: "Confirmed",
    color: "bg-blue-100 text-blue-800",
  },
  {
    value: "Shipped",
    label: "Shipped",
    color: "bg-purple-100 text-purple-800",
  },
  {
    value: "Delivered",
    label: "Delivered",
    color: "bg-green-100 text-green-800",
  },
  {
    value: "Completed",
    label: "Completed",
    color: "bg-green-200 text-green-900",
  },
  { value: "Cancelled", label: "Cancelled", color: "bg-red-100 text-red-800" },
];
