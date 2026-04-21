import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface OrderNote {
    note: string;
    addedAt: bigint;
}
export interface ProductInput {
    features: Array<string>;
    originalPrice?: bigint;
    subcategory: string;
    name: string;
    description: string;
    stock: bigint;
    isFeatured: boolean;
    category: string;
    rating: number;
    isNew: boolean;
    price: bigint;
    reviewCount: bigint;
    isTrending: boolean;
    images: Array<string>;
}
export interface Product {
    id: bigint;
    features: Array<string>;
    originalPrice?: bigint;
    subcategory: string;
    name: string;
    description: string;
    stock: bigint;
    isFeatured: boolean;
    category: string;
    rating: number;
    isNew: boolean;
    price: bigint;
    reviewCount: bigint;
    isTrending: boolean;
    images: Array<string>;
}
export interface PriceUpdate {
    originalPrice?: bigint;
    productId: bigint;
    price: bigint;
}
export interface CategoryInput {
    id: string;
    icon: string;
    name: string;
    subcategories: Array<string>;
}
export interface DashboardStats {
    totalProducts: bigint;
    totalOrders: bigint;
    outOfStockCount: bigint;
    lowStockCount: bigint;
    recentOrders: Array<AdminOrder>;
}
export interface Order {
    id: string;
    customerName: string;
    status: string;
    paymentMethod: string;
    city: string;
    createdAt: bigint;
    email: string;
    state: string;
    totalAmount: bigint;
    address: string;
    phone: string;
    items: Array<CartItem>;
    pincode: string;
}
export interface Banner {
    id: bigint;
    title: string;
    order: bigint;
    createdAt: bigint;
    isActive: boolean;
    updatedAt: bigint;
    imageUrl: string;
    ctaText: string;
    subtitle: string;
}
export interface StockUpdate {
    productId: bigint;
    stock: bigint;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface BannerInput {
    title: string;
    order: bigint;
    isActive: boolean;
    imageUrl: string;
    ctaText: string;
    subtitle: string;
}
export interface AdminOrder {
    id: string;
    customerName: string;
    status: OrderStatus;
    paymentMethod: string;
    city: string;
    createdAt: bigint;
    email: string;
    state: string;
    totalAmount: bigint;
    address: string;
    notes: Array<OrderNote>;
    phone: string;
    items: Array<{
        productId: bigint;
        quantity: bigint;
    }>;
    pincode: string;
}
export interface Category {
    id: string;
    icon: string;
    name: string;
    subcategories: Array<string>;
}
export interface Review {
    userName: string;
    date: string;
    productId: bigint;
    comment: string;
    rating: bigint;
}
export enum OrderStatus {
    Delivered = "Delivered",
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    Shipped = "Shipped",
    Completed = "Completed",
    Pending = "Pending"
}
export interface backendInterface {
    adminAddOrderNote(orderId: string, note: string): Promise<boolean>;
    adminAddSubcategory(categoryId: string, subcategory: string): Promise<boolean>;
    adminBulkUpdatePrices(updates: Array<PriceUpdate>): Promise<void>;
    adminBulkUpdateStock(updates: Array<StockUpdate>): Promise<void>;
    adminClearAndReseed(): Promise<void>;
    adminCreateBanner(input: BannerInput): Promise<bigint>;
    adminCreateCategory(input: CategoryInput): Promise<boolean>;
    adminCreateProduct(input: ProductInput): Promise<bigint>;
    adminDeleteBanner(id: bigint): Promise<boolean>;
    adminDeleteCategory(id: string): Promise<boolean>;
    adminDeleteProduct(id: bigint): Promise<boolean>;
    adminGetAllOrders(): Promise<Array<AdminOrder>>;
    adminGetDashboardStats(): Promise<DashboardStats>;
    adminGetLowStockProducts(): Promise<Array<Product>>;
    adminGetOrderById(orderId: string): Promise<AdminOrder | null>;
    adminRemoveSubcategory(categoryId: string, subcategory: string): Promise<boolean>;
    adminSetReorderThreshold(productId: bigint, threshold: bigint): Promise<void>;
    adminUpdateBanner(id: bigint, input: BannerInput): Promise<boolean>;
    adminUpdateCategory(id: string, input: CategoryInput): Promise<boolean>;
    adminUpdateOrderStatus(orderId: string, status: string): Promise<boolean>;
    adminUpdateProduct(id: bigint, input: ProductInput): Promise<boolean>;
    getBanners(): Promise<Array<Banner>>;
    getCategories(): Promise<Array<Category>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProductById(id: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getProductsBySubcategory(category: string, subcategory: string): Promise<Array<Product>>;
    getReviewsByProduct(productId: bigint): Promise<Array<Review>>;
    getTrendingProducts(): Promise<Array<Product>>;
    placeOrder(order: Order): Promise<string>;
}
