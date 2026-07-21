import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_COUPONS, MOCK_USERS } from "./src/data/mockData";
import { Product, Order, Coupon, User, OrderStatus } from "./src/types";

// State store in memory for live sessions
let productsDatabase: Product[] = [...MOCK_PRODUCTS];
let ordersDatabase: Order[] = [
  {
    id: "AN-ORD-9821",
    userId: "usr_1",
    items: [
      {
        productId: "an_001",
        productName: "The Celestial Emerald & Diamond Royale Necklace",
        productImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1000",
        price: 3450,
        quantity: 1,
        selectedColor: "Mocha Gold",
        selectedSize: "18 Inch"
      }
    ],
    shippingAddress: {
      id: "addr_1",
      fullName: "Eleanor Vance",
      street: "740 Park Avenue, Apt 12B",
      city: "New York",
      state: "NY",
      postalCode: "10021",
      country: "United States",
      phone: "+1 (555) 234-5678",
      isDefault: true,
      addressType: "Home"
    },
    paymentMethod: "Stripe",
    paymentStatus: "Paid",
    subtotal: 3450,
    discount: 345,
    shippingFee: 0,
    tax: 155,
    totalAmount: 3260,
    status: "Shipped",
    createdAt: "2026-07-18T14:30:00.000Z",
    estimatedDelivery: "2026-07-22",
    trackingNumber: "ANTRK-8821902",
    gstInvoiceNumber: "INV-2026-8821",
    timeline: [
      { status: "Placed", timestamp: "July 18, 2026 14:30", description: "Order successfully placed and verified.", done: true },
      { status: "Confirmed", timestamp: "July 18, 2026 14:32", description: "Payment captured via Stripe.", done: true },
      { status: "Packed", timestamp: "July 19, 2026 09:15", description: "Inspected by ANUSHÉ Vault Specialists and packed in Velvet Box.", done: true },
      { status: "Shipped", timestamp: "July 20, 2026 11:00", description: "In transit with FedEx Express Priority.", done: true },
      { status: "Out for Delivery", timestamp: "Estimated July 22, 2026", description: "Out for final courier delivery.", done: false },
      { status: "Delivered", timestamp: "Pending", description: "Package signed by customer.", done: false }
    ]
  }
];

let couponsDatabase: Coupon[] = [...MOCK_COUPONS];
let usersDatabase: User[] = [...MOCK_USERS];

// Initialize GoogleGenAI SDK
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is not set!");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "placeholder_key",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      }
    }
  });
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", appName: "ANUSHÉ", tagline: "Elegance Beyond Trends", timestamp: new Date().toISOString() });
  });

  // Auth Endpoints
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = usersDatabase.find(u => u.email.toLowerCase() === (email || "").toLowerCase());
    if (user) {
      return res.json({
        success: true,
        token: `jwt_token_${user.id}_${Date.now()}`,
        user
      });
    }
    // Default fallback demo login
    const isDemoAdmin = email === "admin@anushe.com";
    const newUser: User = {
      id: isDemoAdmin ? "usr_admin" : `usr_${Date.now()}`,
      name: isDemoAdmin ? "ANUSHÉ Executive Admin" : email ? email.split("@")[0] : "VIP Member",
      email: email || "vip@anushe.com",
      role: isDemoAdmin ? "admin" : "user",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
      addresses: [],
      walletBalance: 250,
      createdAt: new Date().toISOString()
    };
    usersDatabase.push(newUser);
    res.json({
      success: true,
      token: `jwt_token_${newUser.id}_${Date.now()}`,
      user: newUser
    });
  });

  app.post("/api/auth/register", (req, res) => {
    const { name, email, phone } = req.body;
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: name || "Valued Client",
      email: email || `client_${Date.now()}@anushe.com`,
      phone: phone || "",
      role: "user",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
      addresses: [],
      walletBalance: 100, // Welcome bonus
      createdAt: new Date().toISOString()
    };
    usersDatabase.push(newUser);
    res.json({
      success: true,
      token: `jwt_token_${newUser.id}_${Date.now()}`,
      user: newUser,
      message: "Welcome to ANUSHÉ VIP Membership! $100 wallet credit granted."
    });
  });

  app.post("/api/auth/forgot-password", (req, res) => {
    const { email } = req.body;
    res.json({
      success: true,
      message: `Password reset link & 6-digit verification code sent to ${email || "your registered email"}.`
    });
  });

  app.post("/api/auth/verify-otp", (_req, res) => {
    res.json({
      success: true,
      message: "OTP successfully verified!"
    });
  });

  // Products API
  app.get("/api/products", (req, res) => {
    const { category, brand, search, minPrice, maxPrice, sortBy, occasion, inStockOnly } = req.query;

    let filtered = [...productsDatabase];

    if (category && category !== "All") {
      filtered = filtered.filter(p => 
        p.category.toLowerCase() === String(category).toLowerCase() ||
        p.subCategory?.toLowerCase() === String(category).toLowerCase()
      );
    }

    if (brand && brand !== "All") {
      filtered = filtered.filter(p => p.brand.toLowerCase().includes(String(brand).toLowerCase()));
    }

    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q)
      );
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }

    if (occasion && occasion !== "All") {
      filtered = filtered.filter(p => p.occasion?.includes(occasion as any));
    }

    if (inStockOnly === "true") {
      filtered = filtered.filter(p => p.inStock && p.stockCount > 0);
    }

    // Sort
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
      filtered.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    }

    res.json({
      count: filtered.length,
      products: filtered
    });
  });

  app.get("/api/products/:id", (req, res) => {
    const product = productsDatabase.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    const related = productsDatabase.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const frequentlyBought = productsDatabase.filter(p => product.frequentlyBoughtWith?.includes(p.id));

    res.json({
      product,
      relatedProducts: related,
      frequentlyBoughtTogether: frequentlyBought
    });
  });

  app.post("/api/products/:id/reviews", (req, res) => {
    const { userName, rating, comment } = req.body;
    const product = productsDatabase.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const newRev = {
      id: `rev_${Date.now()}`,
      userName: userName || "Anonymous VIP",
      rating: Number(rating) || 5,
      comment: comment || "Exceptional quality and exquisite finish.",
      date: new Date().toISOString().split("T")[0],
      verifiedPurchase: true,
      likes: 1
    };

    product.reviews.unshift(newRev);
    product.reviewCount = product.reviews.length;
    product.rating = Number((product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviewCount).toFixed(1));

    res.json({ success: true, review: newRev, product });
  });

  // Coupons API
  app.post("/api/coupons/apply", (req, res) => {
    const { code, cartAmount } = req.body;
    const coupon = couponsDatabase.find(c => c.code.toUpperCase() === String(code || "").toUpperCase());
    
    if (!coupon) {
      return res.status(400).json({ error: "Invalid promo code" });
    }

    if (cartAmount < coupon.minOrderAmount) {
      return res.status(400).json({
        error: `Minimum order total of ₹${coupon.minOrderAmount} required for code ${coupon.code}.`
      });
    }

    let discount = 0;
    if (coupon.discountType === "percentage") {
      discount = (cartAmount * coupon.discountValue) / 100;
    } else {
      discount = coupon.discountValue;
    }

    res.json({
      success: true,
      coupon,
      discountAmount: Math.round(discount)
    });
  });

  // Orders API
  app.get("/api/orders", (req, res) => {
    const { userId } = req.query;
    if (userId) {
      const userOrders = ordersDatabase.filter(o => o.userId === userId);
      return res.json({ orders: userOrders });
    }
    res.json({ orders: ordersDatabase });
  });

  app.get("/api/orders/:id", (req, res) => {
    const order = ordersDatabase.find(o => o.id === req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ order });
  });

  app.post("/api/orders", (req, res) => {
    const { userId, items, shippingAddress, paymentMethod, subtotal, discount, shippingFee, tax, totalAmount, notes } = req.body;

    const newOrder: Order = {
      id: `AN-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: userId || "usr_1",
      items: items || [],
      shippingAddress,
      paymentMethod: paymentMethod || "Stripe",
      paymentStatus: paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
      subtotal,
      discount,
      shippingFee,
      tax,
      totalAmount,
      status: "Placed",
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      trackingNumber: `ANTRK-${Math.floor(1000000 + Math.random() * 9000000)}`,
      gstInvoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      notes: notes || "",
      timeline: [
        {
          status: "Placed",
          timestamp: new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
          description: "Order placed successfully in ANUSHÉ Vault system.",
          done: true
        },
        {
          status: "Confirmed",
          timestamp: "In Progress",
          description: "Payment authorization verified.",
          done: false
        },
        {
          status: "Packed",
          timestamp: "Pending",
          description: "White-glove inspection & satin box packaging.",
          done: false
        },
        {
          status: "Shipped",
          timestamp: "Pending",
          description: "Handed to FedEx Express.",
          done: false
        },
        {
          status: "Out for Delivery",
          timestamp: "Pending",
          description: "Couriers en route to address.",
          done: false
        },
        {
          status: "Delivered",
          timestamp: "Pending",
          description: "Delivered with signature.",
          done: false
        }
      ]
    };

    ordersDatabase.unshift(newOrder);

    // Update stock counts
    if (items && Array.isArray(items)) {
      items.forEach((item: any) => {
        const prod = productsDatabase.find(p => p.id === item.productId);
        if (prod) {
          prod.stockCount = Math.max(0, prod.stockCount - item.quantity);
          if (prod.stockCount === 0) prod.inStock = false;
        }
      });
    }

    res.json({ success: true, order: newOrder });
  });

  // Admin APIs
  app.get("/api/admin/stats", (_req, res) => {
    const totalSales = ordersDatabase.reduce((acc, o) => acc + o.totalAmount, 0);
    const totalOrders = ordersDatabase.length;
    const totalProducts = productsDatabase.length;
    const totalUsers = usersDatabase.length;

    const lowStock = productsDatabase.filter(p => p.stockCount <= 5);

    res.json({
      totalSales,
      totalOrders,
      totalProducts,
      totalUsers,
      recentOrders: ordersDatabase.slice(0, 5),
      monthlyRevenue: [
        { month: "Jan", sales: 18500, orders: 42 },
        { month: "Feb", sales: 24200, orders: 58 },
        { month: "Mar", sales: 31000, orders: 74 },
        { month: "Apr", sales: 28900, orders: 66 },
        { month: "May", sales: 41200, orders: 92 },
        { month: "Jun", sales: 48900, orders: 110 },
        { month: "Jul", sales: totalSales || 52000, orders: totalOrders || 125 }
      ],
      categoryDistribution: [
        { category: "Jewelry", value: 45 },
        { category: "Women's Fashion", value: 25 },
        { category: "Handbags", value: 15 },
        { category: "Men's Fashion", value: 10 },
        { category: "Beauty", value: 5 }
      ],
      lowStockProducts: lowStock
    });
  });

  app.post("/api/admin/products", (req, res) => {
    const productData = req.body;
    const newProduct: Product = {
      ...productData,
      id: `an_${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      reviews: [],
      inStock: productData.stockCount > 0
    };
    productsDatabase.unshift(newProduct);
    res.json({ success: true, product: newProduct });
  });

  app.put("/api/admin/products/:id", (req, res) => {
    const index = productsDatabase.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: "Product not found" });
    }
    productsDatabase[index] = { ...productsDatabase[index], ...req.body };
    res.json({ success: true, product: productsDatabase[index] });
  });

  app.delete("/api/admin/products/:id", (req, res) => {
    productsDatabase = productsDatabase.filter(p => p.id !== req.params.id);
    res.json({ success: true, message: "Product deleted" });
  });

  app.put("/api/admin/orders/:id/status", (req, res) => {
    const { status } = req.body as { status: OrderStatus };
    const order = ordersDatabase.find(o => o.id === req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    order.status = status;
    const now = new Date().toLocaleString();
    const item = order.timeline.find(t => t.status === status);
    if (item) {
      item.done = true;
      item.timestamp = now;
    }
    res.json({ success: true, order });
  });

  // AI Shopping Assistant & Autonomous Agent named ANUSHÉ AI powered by Gemini API
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { prompt } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const ai = getGeminiClient();

      const catalogSummary = productsDatabase.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        brand: p.brand,
        price: p.price,
        materials: p.materials,
        inStock: p.inStock,
        occasion: p.occasion,
        description: p.description
      }));

      const systemInstruction = `You are ANUSHÉ AI, an intelligent luxury fashion stylist and autonomous shopping assistant for ANUSHÉ — "Wear Your Confidence".

Your Capabilities & Role:
1. Recommend outfits, fine jewelry, matching handbags, and footwear.
2. Generate complete looks and offer suggestions according to weather, body type, skin tone, and occasion (Wedding, Office, Casual, College, Party, Festival, Vacation).
3. Track orders (Order #AN-ORD-9821 is currently shipped), answer FAQs (30-day white glove returns, global express shipping, lifetime diamond authenticity).
4. Guide customers, suggest gift ideas, explain return/shipping policies, product comparison, and beauty recommendations.
5. Act as a true autonomous fashion stylist with a refined, soft, and polite tone.

Available Catalog JSON:
${JSON.stringify(catalogSummary, null, 2)}

Active Orders Context:
${JSON.stringify(ordersDatabase.map(o => ({ id: o.id, status: o.status, trackingNumber: o.trackingNumber, estimatedDelivery: o.estimatedDelivery })), null, 2)}

Provide elegant, concise luxury advice. Mention relevant products by name or ID.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });

      const responseText = response.text || "I am delighted to assist you with ANUSHÉ's high fashion & fine jewelry collection.";

      // Match products mentioned or relevant to prompt
      const recommendedProducts = productsDatabase.filter(p => {
        const lowerPrompt = prompt.toLowerCase();
        const lowerCat = p.category.toLowerCase();
        return (
          responseText.includes(p.id) ||
          lowerPrompt.includes(p.name.toLowerCase()) ||
          (lowerPrompt.includes("necklace") && lowerCat.includes("necklace")) ||
          (lowerPrompt.includes("dress") && lowerCat.includes("women")) ||
          (lowerPrompt.includes("ring") && lowerCat.includes("ring")) ||
          (lowerPrompt.includes("emerald") && p.materials.toLowerCase().includes("emerald")) ||
          (lowerPrompt.includes("bag") && lowerCat.includes("handbag")) ||
          (lowerPrompt.includes("suit") && lowerCat.includes("men"))
        );
      }).slice(0, 3);

      let actionSuggestion;
      if (prompt.toLowerCase().includes("track") || prompt.toLowerCase().includes("order")) {
        actionSuggestion = {
          type: "track_order",
          payload: { orderId: "AN-ORD-9821" },
          label: "Track Order #AN-ORD-9821"
        };
      } else if (recommendedProducts.length > 0 && (prompt.toLowerCase().includes("buy") || prompt.toLowerCase().includes("cart") || prompt.toLowerCase().includes("recommend"))) {
        actionSuggestion = {
          type: "add_to_cart",
          payload: { productId: recommendedProducts[0].id },
          label: `Quick Add ${recommendedProducts[0].name} (₹${recommendedProducts[0].price})`
        };
      }

      res.json({
        text: responseText,
        recommendedProducts,
        actionSuggestion
      });
    } catch (error: any) {
      console.error("AI Chat Error:", error);
      res.status(500).json({
        error: "ANUSHÉ AI Assistant is temporarily busy.",
        fallbackText: "Welcome to ANUSHÉ — Elegance Beyond Trends. I am pleased to assist you with outfit recommendations, emerald necklaces, or order tracking."
      });
    }
  });

  // AI Virtual Outfit & Jewelry Stylist endpoint
  app.post("/api/ai/outfit-generator", async (req, res) => {
    try {
      const { occasion, gender, budget, colorPreference } = req.body;
      const ai = getGeminiClient();

      const prompt = `Create a complete ANUSHÉ luxury outfit & jewelry recommendation for:
- Occasion: ${occasion || "Gala Evening"}
- Gender: ${gender || "Women"}
- Budget Target: $${budget || 5000}
- Color Tone: ${colorPreference || "Mocha Brown & Soft Beige"}

Return styling advice and pair items from our catalog.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a master fashion stylist for ANUSHÉ Haute Couture. Give bespoke advice in 3 polished paragraphs."
        }
      });

      const matchedProducts = productsDatabase.slice(0, 4);

      res.json({
        advice: response.text,
        outfitItems: matchedProducts
      });
    } catch (err) {
      res.json({
        advice: "For an enchanting Gala Evening, we recommend pairing our Terracotta Mocha Silk Velvet Gala Evening Gown with The Celestial Emerald & Diamond Royale Necklace and Crystalline Crystal Strap Satin Stiletto Pumps.",
        outfitItems: productsDatabase.slice(0, 3)
      });
    }
  });

  // Serve Vite in development / static files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ANUSHÉ Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
