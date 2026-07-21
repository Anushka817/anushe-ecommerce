import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import {
  TrendingUp,
  Plus,
  Trash2,
  AlertTriangle,
  Sparkles
} from "lucide-react";
import { Product } from "../types";

export const AdminDashboard: React.FC = () => {
  const {
    products,
    setProducts,
    orders,
    setOrders,
    formatPrice,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<"analytics" | "products" | "orders" | "inventory">("analytics");

  // Add Product Form state
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Luxury Jewelry",
    price: 950,
    originalPrice: 1200,
    brand: "Moda Studio",
    stockCount: 10,
    description: "Handcrafted fine jewelry piece.",
    images: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
  });

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0) + 148500;

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name) return;

    const created: Product = {
      id: `an_${Date.now()}`,
      name: newProduct.name,
      description: newProduct.description,
      price: Number(newProduct.price),
      originalPrice: Number(newProduct.originalPrice),
      discountPercentage: 15,
      category: newProduct.category as any,
      subCategory: newProduct.category,
      brand: newProduct.brand,
      rating: 5.0,
      reviewCount: 1,
      inStock: true,
      stockCount: Number(newProduct.stockCount),
      sku: `AN-${Math.floor(Math.random() * 90000 + 10000)}`,
      images: [newProduct.images],
      colors: [{ name: "Mocha Gold", hex: "#8C6A52" }],
      sizes: ["Standard"],
      details: ["Certified Solid Gold"],
      materials: "18K Gold & Diamonds",
      variants: [],
      reviews: []
    };

    setProducts([created, ...products]);
    setShowAddProduct(false);
    showToast(`Added new product "${created.name}" to store catalog.`);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    showToast("Product deleted from catalog.");
  };

  const handleStatusChange = (orderId: string, newStatus: any) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    showToast(`Order ${orderId} status updated to ${newStatus}`);
  };

  return (
    <div className="py-12 bg-[#F8F6F2] text-[#222222] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Banner */}
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#EAE6E0] flex items-center justify-between shadow-xs">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#8C6A52] tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-[#C97C5D]" />
              <span>Admin Command Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#222222] font-bold">Executive Admin Dashboard</h1>
          </div>
          <span className="px-4 py-2 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider">
            Super Admin
          </span>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "analytics", label: "Analytics Overview" },
            { id: "products", label: "Catalog Management" },
            { id: "orders", label: "Order Fulfillment" },
            { id: "inventory", label: "Low Stock Alerts" }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-6 py-2.5 rounded-full text-xs font-button-luxury font-medium uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === t.id
                  ? "bg-[#8C6A52] text-[#FFFFFF] shadow-xs"
                  : "bg-[#FFFFFF] border border-[#EAE6E0] text-[#666666] hover:text-[#8C6A52]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ANALYTICS */}
        {activeTab === "analytics" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#EAE6E0] space-y-2 shadow-xs">
                <span className="text-xs text-[#666666] font-medium uppercase tracking-wider">Total Sales</span>
                <p className="text-3xl font-bold font-serif text-[#8C6A52]">{formatPrice(totalRevenue)}</p>
                <span className="text-[10px] text-[#5B8A72] flex items-center gap-1 font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" /> +28.4% vs last month
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#EAE6E0] space-y-2 shadow-xs">
                <span className="text-xs text-[#666666] font-medium uppercase tracking-wider">Total Orders</span>
                <p className="text-3xl font-bold font-serif text-[#222222]">{orders.length + 184}</p>
                <span className="text-[10px] text-[#5B8A72] font-semibold">99.2% Fulfilled</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#EAE6E0] space-y-2 shadow-xs">
                <span className="text-xs text-[#666666] font-medium uppercase tracking-wider">Active Catalog</span>
                <p className="text-3xl font-bold font-serif text-[#222222]">{products.length} Items</p>
                <span className="text-[10px] text-[#8C6A52] font-semibold">7 Luxury Boutiques</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#EAE6E0] space-y-2 shadow-xs">
                <span className="text-xs text-[#666666] font-medium uppercase tracking-wider">VIP Members</span>
                <p className="text-3xl font-bold font-serif text-[#222222]">2,450 Clients</p>
                <span className="text-[10px] text-[#5B8A72] font-semibold">+18% growth</span>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif text-[#222222] font-bold">Catalog Inventory ({products.length})</h3>
              <button
                onClick={() => setShowAddProduct(!showAddProduct)}
                className="px-5 py-2.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-[#6F513D] cursor-pointer shadow-xs transition-colors"
              >
                <Plus className="w-4 h-4" /> Add New Item
              </button>
            </div>

            {/* Add Form */}
            {showAddProduct && (
              <form onSubmit={handleCreateProduct} className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#EAE6E0] space-y-4 text-xs shadow-xs">
                <h4 className="font-bold text-[#8C6A52] uppercase tracking-wider">Add Haute Couture Product</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Product Title..."
                    value={newProduct.name}
                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                    required
                    className="bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]"
                  />
                  <select
                    value={newProduct.category}
                    onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]"
                  >
                    <option value="Luxury Jewelry">Luxury Jewelry</option>
                    <option value="Women's Fashion">Women's Fashion</option>
                    <option value="Ethnic Wear">Ethnic Wear</option>
                    <option value="Men's Fashion">Men's Fashion</option>
                    <option value="Handbags">Handbags</option>
                    <option value="Beauty">Beauty</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Price ($)..."
                    value={newProduct.price}
                    onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                    required
                    className="bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]"
                  />
                  <input
                    type="number"
                    placeholder="Stock Count..."
                    value={newProduct.stockCount}
                    onChange={e => setNewProduct({ ...newProduct, stockCount: Number(e.target.value) })}
                    required
                    className="bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]"
                  />
                  <input
                    type="text"
                    placeholder="Image URL..."
                    value={newProduct.images}
                    onChange={e => setNewProduct({ ...newProduct, images: e.target.value })}
                    className="sm:col-span-2 bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase"
                >
                  Save Product
                </button>
              </form>
            )}

            {/* List */}
            <div className="space-y-3">
              {products.map(p => (
                <div key={p.id} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#EAE6E0] flex items-center justify-between gap-4 text-xs shadow-xs">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt={p.name} className="w-12 h-12 object-cover rounded-lg border border-[#EAE6E0]" />
                    <div>
                      <p className="font-semibold text-[#222222]">{p.name}</p>
                      <p className="text-[10px] text-[#666666]">{p.category} • Stock: {p.stockCount}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-[#8C6A52] font-serif">{formatPrice(p.price)}</span>
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-2 text-[#666666] hover:text-[#D9534F] cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* ORDERS */}
        {activeTab === "orders" && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-serif text-[#222222] font-bold">Client Orders</h3>
            {orders.map(o => (
              <div key={o.id} className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#EAE6E0] flex items-center justify-between gap-4 shadow-xs">
                <div>
                  <p className="font-bold text-[#8C6A52] font-mono">{o.id}</p>
                  <p className="text-[#666666]">{o.shippingAddress.fullName} • {formatPrice(o.totalAmount)}</p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={o.status}
                    onChange={e => handleStatusChange(o.id, e.target.value as any)}
                    className="bg-[#F8F6F2] border border-[#EAE6E0] rounded-lg p-2 text-[#8C6A52] font-bold"
                  >
                    <option value="Placed">Placed</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Packed">Packed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Out for Delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* INVENTORY ALERTS */}
        {activeTab === "inventory" && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-serif text-[#222222] font-bold">Low Stock Vault Warnings</h3>
            {products.filter(p => p.stockCount <= 5).map(p => (
              <div key={p.id} className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D9534F]/40 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-2 text-[#D9534F] font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{p.name} — Only {p.stockCount} remaining!</span>
                </div>
                <button
                  onClick={() => {
                    p.stockCount += 10;
                    showToast(`Restocked ${p.name}`);
                  }}
                  className="px-4 py-1.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium"
                >
                  Restock +10
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
