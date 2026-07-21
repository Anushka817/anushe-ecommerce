import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import {
  User,
  Package,
  Heart,
  MapPin,
  Wallet,
  Tag,
  Crown,
  Truck
} from "lucide-react";

export const UserDashboard: React.FC = () => {
  const {
    currentUser,
    orders,
    wishlist,
    products,
    logout,
    formatPrice,
    setActiveTrackingOrder,
    setIsOrderTrackerOpen,
    setActiveTab
  } = useStore();

  const [activeTab, setActiveDashboardTab] = useState<
    "profile" | "orders" | "wishlist" | "addresses" | "wallet" | "coupons"
  >("orders");

  if (!currentUser) {
    return (
      <div className="py-20 text-center text-[#222222] space-y-4 max-w-md mx-auto">
        <User className="w-12 h-12 text-[#8C6A52] mx-auto" />
        <h2 className="text-2xl font-serif font-bold">Please Sign In</h2>
        <p className="text-xs text-[#666666]">Access your client portal to track orders, manage saved addresses & view reward balances.</p>
        <button
          onClick={() => setActiveTab("home")}
          className="px-6 py-2.5 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-wider hover:bg-[#6F513D] shadow-xs"
        >
          Return to Boutique
        </button>
      </div>
    );
  }

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="py-12 bg-[#F8F6F2] text-[#222222] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* User Header Banner */}
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#EAE6E0] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-16 h-16 rounded-full object-cover border-2 border-[#8C6A52]" />
            <div>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-[#8C6A52]" />
                <h1 className="text-xl sm:text-2xl font-serif text-[#222222] font-bold">{currentUser.name}</h1>
              </div>
              <p className="text-xs text-[#666666] mt-0.5">{currentUser.email} • VIP Member</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="px-4 py-2 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0]">
              <span className="text-[#666666] block text-[10px]">ANUSHÉ Wallet</span>
              <span className="text-[#8C6A52] font-bold font-serif text-base">${currentUser.walletBalance}</span>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-full border border-[#D9534F] text-[#D9534F] hover:bg-red-50 cursor-pointer transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Tabs */}
          <div className="space-y-1 bg-[#FFFFFF] p-3 rounded-2xl border border-[#EAE6E0] h-fit text-xs font-medium shadow-xs">
            {[
              { id: "orders", label: "My Orders", icon: Package, count: orders.length },
              { id: "profile", label: "Profile Settings", icon: User },
              { id: "wishlist", label: "Saved Wishlist", icon: Heart, count: wishlist.length },
              { id: "addresses", label: "Saved Addresses", icon: MapPin },
              { id: "wallet", label: "ANUSHÉ Wallet", icon: Wallet },
              { id: "coupons", label: "VIP Vouchers", icon: Tag }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveDashboardTab(tab.id as any)}
                  className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#8C6A52] text-[#FFFFFF] font-bold shadow-xs"
                      : "text-[#222222] hover:bg-[#F8F6F2]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === tab.id ? "bg-[#FFFFFF] text-[#8C6A52] font-bold" : "bg-[#F8F6F2] text-[#666666]"}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Tab View */}
          <div className="lg:col-span-3 bg-[#FFFFFF] p-6 sm:p-8 rounded-2xl border border-[#EAE6E0] min-h-[400px] shadow-xs">
            
            {/* ORDERS */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <h3 className="text-base font-serif text-[#222222] font-bold flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#8C6A52]" />
                  <span>Order History & Live Status ({orders.length})</span>
                </h3>

                {orders.length === 0 ? (
                  <p className="text-xs text-[#666666] py-10 text-center font-serif">No orders placed yet.</p>
                ) : (
                  orders.map(order => (
                    <div key={order.id} className="p-5 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EAE6E0] pb-3 text-xs">
                        <div>
                          <span className="font-bold text-[#8C6A52] font-mono">{order.id}</span>
                          <span className="text-[#666666] ml-2">Placed: {new Date(order.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 rounded-full bg-[#5B8A72]/15 text-[#5B8A72] font-bold uppercase tracking-wider text-[10px]">
                            {order.status}
                          </span>
                          <span className="font-serif font-bold text-[#222222] text-sm">
                            {formatPrice(order.totalAmount)}
                          </span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-2">
                        {order.items.map((it, i) => (
                          <div key={i} className="flex items-center gap-3 text-xs">
                            <img src={it.productImage} alt={it.productName} className="w-10 h-10 object-cover rounded-lg border border-[#EAE6E0]" />
                            <div className="flex-1">
                              <p className="font-medium text-[#222222]">{it.productName}</p>
                              <p className="text-[10px] text-[#666666]">{it.selectedColor} • {it.selectedSize} • Qty {it.quantity}</p>
                            </div>
                            <span className="font-bold text-[#8C6A52]">{formatPrice(it.price * it.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => {
                            setActiveTrackingOrder(order);
                            setIsOrderTrackerOpen(true);
                          }}
                          className="px-5 py-2 rounded-full bg-[#FFFFFF] border border-[#8C6A52]/40 text-[#8C6A52] font-bold text-xs uppercase tracking-wider hover:bg-[#8C6A52] hover:text-[#FFFFFF] flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                        >
                          <Truck className="w-3.5 h-3.5" /> Track Live Delivery Timeline
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* PROFILE */}
            {activeTab === "profile" && (
              <div className="space-y-6 text-xs">
                <h3 className="text-base font-serif text-[#222222] font-bold">Personal Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#666666] block mb-1">Full Name</label>
                    <input type="text" value={currentUser.name} readOnly className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]" />
                  </div>
                  <div>
                    <label className="text-[#666666] block mb-1">Email</label>
                    <input type="email" value={currentUser.email} readOnly className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]" />
                  </div>
                  <div>
                    <label className="text-[#666666] block mb-1">Phone</label>
                    <input type="text" value={currentUser.phone || "+1 (555) 234-5678"} readOnly className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#222222]" />
                  </div>
                  <div>
                    <label className="text-[#666666] block mb-1">Membership Tier</label>
                    <input type="text" value="ANUSHÉ VIP Elite" readOnly className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl p-3 text-[#8C6A52] font-bold" />
                  </div>
                </div>
              </div>
            )}

            {/* WISHLIST */}
            {activeTab === "wishlist" && (
              <div className="space-y-4">
                <h3 className="text-base font-serif text-[#222222] font-bold">Saved Wishlist ({wishlistedProducts.length})</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlistedProducts.map(p => (
                    <div key={p.id} className="p-4 rounded-xl bg-[#F8F6F2] border border-[#EAE6E0] flex gap-3 items-center">
                      <img src={p.images[0]} alt={p.name} className="w-14 h-14 object-cover rounded-lg border border-[#EAE6E0]" />
                      <div className="flex-1 min-w-0 text-xs">
                        <p className="font-semibold text-[#222222] truncate">{p.name}</p>
                        <p className="font-bold text-[#8C6A52]">{formatPrice(p.price)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ADDRESSES */}
            {activeTab === "addresses" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-base font-serif text-[#222222] font-bold">Saved Delivery Addresses</h3>
                {currentUser.addresses.map(a => (
                  <div key={a.id} className="p-4 rounded-xl bg-[#F8F6F2] border border-[#EAE6E0] space-y-1">
                    <span className="font-bold text-[#8C6A52] uppercase">{a.addressType} Destination</span>
                    <p className="text-[#222222] font-semibold">{a.fullName}</p>
                    <p className="text-[#666666]">{a.street}, {a.city}, {a.state} {a.postalCode}</p>
                  </div>
                ))}
              </div>
            )}

            {/* WALLET */}
            {activeTab === "wallet" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-base font-serif text-[#222222] font-bold">ANUSHÉ Vault Wallet Balance</h3>
                <div className="p-6 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] space-y-2">
                  <span className="text-[#666666]">Available Reward Balance</span>
                  <p className="text-3xl font-bold font-serif text-[#8C6A52]">${currentUser.walletBalance}</p>
                  <p className="text-[#666666] text-[11px]">Use wallet balance automatically during checkout for instant discount savings.</p>
                </div>
              </div>
            )}

            {/* COUPONS */}
            {activeTab === "coupons" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-base font-serif text-[#222222] font-bold">Active VIP Vouchers</h3>
                <div className="p-4 rounded-xl bg-[#F8F6F2] border border-[#EAE6E0] flex justify-between items-center">
                  <div>
                    <p className="font-bold text-[#8C6A52] uppercase">ELEGANCE15</p>
                    <p className="text-[#666666]">15% Off orders above $500</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#DCCBB8]/50 text-[#8C6A52] font-bold">15% OFF</span>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
