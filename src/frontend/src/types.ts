export interface Product {
  id: bigint;
  name: string;
  category: string;
  subcategory: string;
  price: bigint;
  originalPrice?: bigint;
  description: string;
  features: string[];
  images: string[];
  rating: number;
  reviewCount: bigint;
  stock: bigint;
  isNew: boolean;
  isTrending: boolean;
  isFeatured: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories: string[];
}

export interface CartItem {
  productId: bigint;
  quantity: number;
  product: Product;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: bigint;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
  status: string;
  createdAt: bigint;
}

export interface Review {
  productId: bigint;
  userName: string;
  rating: bigint;
  comment: string;
  date: string;
}
