import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, Order, User, Coupon, FilterState } from "../types";
import { MOCK_PRODUCTS, MOCK_USERS, MOCK_COUPONS } from "../data/mockData";

export type Currency = "INR";

interface CurrencyConfig {
  symbol: string;
  rate: number;
}

export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  INR: { symbol: "₹", rate: 1.0 }
};

interface StoreContextType {
  // Products & Filtering
  products: Product[];
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, color?: string, size?: string, quantity?: number) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateCartQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => Promise<{ success: boolean; message: string }>;
  removeCoupon: () => void;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  
  // User & Auth
  currentUser: User | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
  logout: () => void;
  loginDemoUser: (role?: "user" | "admin") => void;
  
  // Orders
  orders: Order[];
  createOrder: (orderData: Partial<Order>) => Promise<Order>;
  activeTrackingOrder: Order | null;
  setActiveTrackingOrder: (order: Order | null) => void;
  
  // Navigation & Modals
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (amountInUSD: number) => string;
  
  // UI Drawers & Modals
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isOrderTrackerOpen: boolean;
  setIsOrderTrackerOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isAiStylistOpen: boolean;
  setIsAiStylistOpen: (open: boolean) => void;
  selectedProductForDetail: Product | null;
  setSelectedProductForDetail: (p: Product | null) => void;
  
  // Comparison
  comparedProducts: Product[];
  toggleCompare: (product: Product) => void;
  isCompareModalOpen: boolean;
  setIsCompareModalOpen: (open: boolean) => void;
  
  // Voice & Image Search
  isVoiceSearchOpen: boolean;
  setIsVoiceSearchOpen: (open: boolean) => void;
  isImageSearchOpen: boolean;
  setIsImageSearchOpen: (open: boolean) => void;
  
  // Admin Operations
  addProduct: (p: Partial<Product>) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: any) => void;
  
  // Toast notifications
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS[0]);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("anushe_cart");
      return saved ? JSON.parse(saved) : [
        {
          product: MOCK_PRODUCTS[0],
          selectedColor: "Mocha Gold",
          selectedSize: "18 Inch",
          quantity: 1
        }
      ];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<string[]>(["an_001", "an_003"]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Modals & Navigation state
  const [activeTab, setActiveTab] = useState<string>("home");
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [currency, setCurrency] = useState<Currency>("INR");
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAiStylistOpen, setIsAiStylistOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  
  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);
  const [isImageSearchOpen, setIsImageSearchOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [filterState, setFilterState] = useState<FilterState>({
    minPrice: 0,
    maxPrice: 5000,
    minRating: 0,
    sortBy: "popular",
    inStockOnly: false
  });

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem("anushe_cart", JSON.stringify(cart));
  }, [cart]);

  // Fetch initial backend products & orders
  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch(err => console.warn("Using local mock products fallback"));

    fetch("/api/orders?userId=usr_1")
      .then(res => res.json())
      .then(data => {
        if (data.orders) {
          setOrders(data.orders);
        }
      })
      .catch(() => {});
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const formatPrice = (amount: number) => {
    return `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
  };

  const addToCart = (product: Product, color?: string, size?: string, quantity = 1) => {
    const chosenColor = color || product.colors[0]?.name || "Standard";
    const chosenSize = size || product.sizes[0] || "Standard";

    setCart(prev => {
      const existingIndex = prev.findIndex(
        item =>
          item.product.id === product.id &&
          item.selectedColor === chosenColor &&
          item.selectedSize === chosenSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedColor: chosenColor, selectedSize: chosenSize, quantity }];
      }
    });

    showToast(`Added ${product.name} to your Cart`);
  };

  const removeFromCart = (productId: string, color: string, size: string) => {
    setCart(prev =>
      prev.filter(
        item => !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
      )
    );
  };

  const updateCartQuantity = (productId: string, color: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart(prev =>
      prev.map(item => {
        if (item.product.id === productId && item.selectedColor === color && item.selectedSize === size) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = async (code: string) => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    try {
      const res = await fetch("/api/coupons/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, cartAmount: subtotal })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setAppliedCoupon(data.coupon);
        showToast(`Promo Code ${data.coupon.code} Applied! Saved ₹${data.discountAmount}`);
        return { success: true, message: `Saved ₹${data.discountAmount}` };
      } else {
        return { success: false, message: data.error || "Invalid coupon" };
      }
    } catch {
      // Fallback
      const match = MOCK_COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
      if (match) {
        setAppliedCoupon(match);
        showToast(`Promo Code ${match.code} Applied!`);
        return { success: true, message: "Coupon applied" };
      }
      return { success: false, message: "Coupon not found" };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast("Coupon removed");
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast("Removed item from Wishlist");
        return prev.filter(id => id !== productId);
      } else {
        showToast("Saved item to your ANUSHÉ Wishlist");
        return [...prev, productId];
      }
    });
  };

  const toggleCompare = (product: Product) => {
    setComparedProducts(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      } else {
        if (prev.length >= 4) {
          showToast("You can compare up to 4 items simultaneously");
          return prev;
        }
        showToast(`Added ${product.name} to comparison list`);
        return [...prev, product];
      }
    });
  };

  const logout = () => {
    setCurrentUser(null);
    showToast("Logged out of ANUSHÉ");
  };

  const loginDemoUser = (role: "user" | "admin" = "user") => {
    const user = role === "admin" ? MOCK_USERS[1] : MOCK_USERS[0];
    setCurrentUser(user);
    showToast(`Logged in as ${user.name} (${user.role.toUpperCase()})`);
  };

  const createOrder = async (orderData: Partial<Order>) => {
    const subtotal = cart.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
    let discountVal = 0;
    if (appliedCoupon) {
      discountVal = appliedCoupon.discountType === "percentage" 
        ? (subtotal * appliedCoupon.discountValue) / 100 
        : appliedCoupon.discountValue;
    }

    const payload = {
      userId: currentUser?.id || "usr_1",
      items: cart.map(i => ({
        productId: i.product.id,
        productName: i.product.name,
        productImage: i.product.images[0],
        price: i.product.price,
        quantity: i.quantity,
        selectedColor: i.selectedColor,
        selectedSize: i.selectedSize
      })),
      shippingAddress: orderData.shippingAddress || currentUser?.addresses[0] || {
        id: "addr_new",
        fullName: currentUser?.name || "VIP Member",
        street: "740 Park Avenue",
        city: "New York",
        state: "NY",
        postalCode: "10021",
        country: "United States",
        phone: "+1 555-0192",
        isDefault: true,
        addressType: "Home"
      },
      paymentMethod: orderData.paymentMethod || "Stripe",
      subtotal,
      discount: discountVal,
      shippingFee: 0,
      tax: Math.round(subtotal * 0.05),
      totalAmount: Math.round(subtotal - discountVal + subtotal * 0.05),
      notes: orderData.notes || ""
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.order) {
        setOrders(prev => [data.order, ...prev]);
        clearCart();
        setActiveTrackingOrder(data.order);
        return data.order;
      }
    } catch (e) {
      console.warn("Order creation error, using fallback");
    }

    // Fallback local order
    const localOrder: Order = {
      id: `AN-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser?.id || "usr_1",
      items: payload.items,
      shippingAddress: payload.shippingAddress,
      paymentMethod: payload.paymentMethod as any,
      paymentStatus: payload.paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
      subtotal,
      discount: discountVal,
      shippingFee: 0,
      tax: payload.tax,
      totalAmount: payload.totalAmount,
      status: "Placed",
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      trackingNumber: `ANTRK-${Math.floor(1000000 + Math.random() * 9000000)}`,
      gstInvoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      timeline: [
        { status: "Placed", timestamp: new Date().toLocaleString(), description: "Order received in ANUSHÉ vault", done: true },
        { status: "Confirmed", timestamp: "In Progress", description: "Payment verified", done: false },
        { status: "Packed", timestamp: "Pending", description: "White glove satin box packaging", done: false },
        { status: "Shipped", timestamp: "Pending", description: "In transit via FedEx Express", done: false },
        { status: "Out for Delivery", timestamp: "Pending", description: "Out for delivery", done: false },
        { status: "Delivered", timestamp: "Pending", description: "Signed for by client", done: false }
      ]
    };

    setOrders(prev => [localOrder, ...prev]);
    clearCart();
    setActiveTrackingOrder(localOrder);
    return localOrder;
  };

  const addProduct = (p: Partial<Product>) => {
    const newProd: Product = {
      id: `an_${Date.now()}`,
      name: p.name || "Haute Couture Piece",
      brand: p.brand || "ANUSHÉ Haute Couture",
      category: p.category || "Women's Fashion",
      price: p.price || 990,
      originalPrice: (p.price || 990) * 1.2,
      discountPercentage: 15,
      rating: 5.0,
      reviewCount: 0,
      description: p.description || "Exquisite hand-finished masterpiece.",
      details: p.details || ["Pure Mulberry Silk", "Hand-finished"],
      materials: p.materials || "Silk & Gold",
      images: p.images?.length ? p.images : ["https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=1000"],
      variants: [],
      sizes: p.sizes || ["S", "M", "L"],
      colors: p.colors || [{ name: "Mocha Gold", hex: "#8C6A52" }],
      inStock: true,
      stockCount: p.stockCount || 10,
      sku: `AN-ADMIN-${Math.floor(100 + Math.random() * 900)}`,
      reviews: []
    };
    setProducts(prev => [newProd, ...prev]);
    showToast("New Product Published to ANUSHÉ Boutique");
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => (p.id === updated.id ? updated : p)));
    showToast(`Updated ${updated.name}`);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast("Product removed from catalog");
  };

  const updateOrderStatus = (orderId: string, status: any) => {
    setOrders(prev =>
      prev.map(o => {
        if (o.id === orderId) {
          const updatedTimeline = o.timeline.map(t => {
            if (t.status === status) return { ...t, done: true, timestamp: new Date().toLocaleString() };
            return t;
          });
          return { ...o, status, timeline: updatedTimeline };
        }
        return o;
      })
    );
    showToast(`Order #${orderId} status updated to ${status}`);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        filterState,
        setFilterState,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        currentUser,
        setCurrentUser,
        logout,
        loginDemoUser,
        orders,
        createOrder,
        activeTrackingOrder,
        setActiveTrackingOrder,
        activeTab,
        setActiveTab,
        theme,
        toggleTheme,
        currency,
        setCurrency,
        formatPrice,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isOrderTrackerOpen,
        setIsOrderTrackerOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isAiStylistOpen,
        setIsAiStylistOpen,
        selectedProductForDetail,
        setSelectedProductForDetail,
        comparedProducts,
        toggleCompare,
        isCompareModalOpen,
        setIsCompareModalOpen,
        isVoiceSearchOpen,
        setIsVoiceSearchOpen,
        isImageSearchOpen,
        setIsImageSearchOpen,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        toastMessage,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};
