export type Category = 
  | "Women's Fashion"
  | "Men's Fashion"
  | "Kids"
  | "Ethnic Wear"
  | "Western Wear"
  | "Luxury Jewelry"
  | "Necklace"
  | "Bracelets"
  | "Rings"
  | "Earrings"
  | "Watches"
  | "Handbags"
  | "Footwear"
  | "Bags"
  | "Shoes"
  | "Beauty"
  | "Accessories";

export type Role = "admin" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  addresses: Address[];
  walletBalance: number;
  createdAt: string;
}

export interface Address {
  id: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
  addressType: "Home" | "Work" | "Other";
}

export interface ProductVariant {
  colorName: string;
  colorHex: string;
  image: string;
  sizes: string[];
}

export interface ProductReview {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  likes: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  subCategory?: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  description: string;
  details: string[];
  materials: string;
  careInstructions?: string;
  images: string[];
  view360Frames?: string[];
  variants: ProductVariant[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
  stockCount: number;
  sku: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
  occasion?: ("Wedding" | "Festival" | "Party" | "Office" | "Casual" | "Gala")[];
  season?: ("Summer" | "Winter" | "Autumn" | "Spring" | "All-Season")[];
  frequentlyBoughtWith?: string[]; // Product IDs
  reviews: ProductReview[];
}

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderAmount: number;
  expiryDate: string;
  description: string;
}

export type OrderStatus = 
  | "Placed"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered"
  | "Return Requested"
  | "Cancelled";

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  paymentMethod: "Stripe" | "Razorpay" | "Cash on Delivery";
  paymentStatus: "Paid" | "Pending" | "Failed";
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber: string;
  timeline: {
    status: OrderStatus;
    timestamp: string;
    description: string;
    done: boolean;
  }[];
  gstInvoiceNumber?: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai" | "system";
  text: string;
  timestamp: string;
  recommendedProducts?: Product[];
  actionSuggestion?: {
    type: "add_to_cart" | "apply_coupon" | "view_product" | "track_order";
    payload: any;
    label: string;
  };
}

export interface AdminStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalUsers: number;
  recentOrders: Order[];
  monthlyRevenue: { month: string; sales: number; orders: number }[];
  categoryDistribution: { category: string; value: number }[];
  lowStockProducts: Product[];
}

export interface FilterState {
  category?: string;
  brand?: string;
  minPrice: number;
  maxPrice: number;
  selectedColor?: string;
  selectedSize?: string;
  minRating: number;
  sortBy: "popular" | "price-low" | "price-high" | "newest" | "rating";
  inStockOnly: boolean;
  occasion?: string;
}
