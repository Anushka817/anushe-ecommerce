import React, { useState } from "react";
import { useStore, CURRENCIES, Currency } from "../context/StoreContext";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Sparkles,
  Crown,
  Moon,
  Sun,
  Mic,
  Camera,
  Globe,
  ChevronDown,
  LogOut,
  ShieldCheck,
  Menu,
  X
} from "lucide-react";

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    theme,
    toggleTheme,
    currency,
    setCurrency,
    cart,
    wishlist,
    currentUser,
    loginDemoUser,
    logout,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsAuthModalOpen,
    setIsAiStylistOpen,
    setIsVoiceSearchOpen,
    setIsImageSearchOpen,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    products,
    setSelectedProductForDetail
  } = useStore();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const searchSuggestions = searchQuery.trim()
    ? products
        .filter(
          p =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleNavClick = (tab: string, category?: string) => {
    setActiveTab(tab);
    if (category) {
      setSelectedCategory(category);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F6F2]/95 backdrop-blur-md border-b border-[#EAE6E0] text-[#222222] transition-colors shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#8C6A52] text-[#F8F6F2] text-xs font-medium py-1.5 px-4 text-center flex justify-center items-center gap-2 tracking-widest uppercase font-button-luxury">
        <Sparkles className="w-3.5 h-3.5 text-[#DCCBB8] animate-pulse" />
        <span>ELEGANCE SALE: Complimentary Insured White-Glove Delivery & 15% OFF with code <strong className="text-[#DCCBB8]">ELEGANCE15</strong></span>
        <Sparkles className="w-3.5 h-3.5 text-[#DCCBB8] animate-pulse" />
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo (ONLY OCCURRENCE OF BRAND NAME IN HEADER) */}
          <div 
            onClick={() => handleNavClick("home")} 
            className="flex items-center gap-3 cursor-pointer group select-none shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-[#8C6A52] p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
              <Crown className="w-5 h-5 text-[#F8F6F2]" />
            </div>
            <div>
              <span className="text-2xl font-serif tracking-[0.25em] text-[#222222] font-bold block leading-none">
                ANUSHÉ
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-[#8C6A52] font-sans block mt-1">
                Wear Your Confidence
              </span>
            </div>
          </div>

          {/* Smart Search Bar with Voice & Visual Image Search */}
          <div className="hidden lg:flex flex-1 max-w-lg relative">
            <div className="relative w-full flex items-center">
              <input
                type="text"
                placeholder="Search dresses, sarees, handbags, earrings..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                className="w-full bg-[#FFFFFF] border border-[#EAE6E0] rounded-full py-2.5 pl-10 pr-20 text-sm text-[#222222] placeholder-[#666666] focus:outline-none focus:border-[#8C6A52] focus:ring-1 focus:ring-[#8C6A52] transition-all shadow-xs"
              />
              <Search className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />

              {/* Voice & Image Search Triggers inside Search Bar */}
              <div className="absolute right-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsVoiceSearchOpen(true)}
                  title="Voice Search"
                  className="p-1.5 rounded-full text-[#8C6A52] hover:bg-[#F8F6F2] hover:scale-110 transition-all"
                >
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsImageSearchOpen(true)}
                  title="Visual AI Image Search"
                  className="p-1.5 rounded-full text-[#8C6A52] hover:bg-[#F8F6F2] hover:scale-110 transition-all"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Autocomplete Dropdown */}
            {isSearchFocused && searchSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#FFFFFF] border border-[#EAE6E0] rounded-2xl shadow-xl overflow-hidden z-50">
                <div className="p-2.5 text-[10px] tracking-wider uppercase text-[#8C6A52] border-b border-[#EAE6E0] font-semibold">
                  Matching Products
                </div>
                {searchSuggestions.map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setSelectedProductForDetail(p);
                      setIsSearchFocused(false);
                    }}
                    className="flex items-center gap-3 p-3 hover:bg-[#F8F6F2] cursor-pointer transition-colors"
                  >
                    <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg border border-[#EAE6E0]" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#222222] truncate">{p.name}</p>
                      <p className="text-[10px] text-[#8C6A52] font-semibold">₹{p.price.toLocaleString("en-IN")}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              title="Toggle Theme"
              className="p-2 text-[#666666] hover:text-[#8C6A52] transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-[#8C6A52]" /> : <Moon className="w-4 h-4 text-[#666666]" />}
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-[#666666] hover:text-[#8C6A52] transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C97C5D] text-[#FFFFFF] font-bold text-[10px] flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Bag */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-[#666666] hover:text-[#8C6A52] transition-colors flex items-center gap-1.5"
              title="Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-[#8C6A52]" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-bold text-[10px] flex items-center justify-center shadow-xs">
                    {totalCartItems}
                  </span>
                )}
              </div>
            </button>

            {/* User / Admin Menu */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-full border border-[#EAE6E0] hover:border-[#8C6A52] transition-all bg-[#FFFFFF]"
              >
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-7 h-7 rounded-full object-cover" />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#DCCBB8] flex items-center justify-center text-[#8C6A52] text-xs font-bold">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </button>

              {/* Account Dropdown */}
              {isUserMenuOpen && (
                <div 
                  onMouseLeave={() => setIsUserMenuOpen(false)}
                  className="absolute right-0 top-full mt-2 w-56 bg-[#FFFFFF] border border-[#EAE6E0] rounded-2xl shadow-xl p-2 z-50 text-xs"
                >
                  {currentUser ? (
                    <>
                      <div className="px-3 py-2 border-b border-[#EAE6E0]">
                        <p className="font-semibold text-[#222222]">{currentUser.name}</p>
                        <p className="text-[10px] text-[#666666]">{currentUser.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#DCCBB8]/50 text-[#8C6A52] text-[9px] uppercase tracking-wider font-semibold">
                          {currentUser.role} Member
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          setActiveTab("dashboard");
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-[#222222] hover:bg-[#F8F6F2] rounded-xl flex items-center gap-2 mt-1 font-medium"
                      >
                        <User className="w-3.5 h-3.5 text-[#8C6A52]" /> User Dashboard
                      </button>

                      {currentUser.role === "admin" && (
                        <button
                          onClick={() => {
                            setActiveTab("admin");
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 text-[#8C6A52] hover:bg-[#F8F6F2] rounded-xl flex items-center gap-2 font-medium"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-[#C97C5D]" /> Admin Dashboard
                        </button>
                      )}

                      <button
                        onClick={() => {
                          logout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-[#D9534F] hover:bg-red-50 rounded-xl flex items-center gap-2 font-medium"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="px-3 py-1.5 text-[10px] text-[#8C6A52] uppercase tracking-wider font-bold">
                        Separate Login Portals
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab("user-login");
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-[#222222] font-semibold hover:bg-[#F8F6F2] rounded-xl flex items-center gap-2"
                      >
                        <User className="w-3.5 h-3.5 text-[#8C6A52]" /> User Login (/user/login)
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab("admin-login");
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-[#8C6A52] font-semibold hover:bg-[#F8F6F2] rounded-xl flex items-center gap-2"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C97C5D]" /> Admin Login (/admin/login)
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1 text-[#8C6A52]"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8C6A52] text-[#FFFFFF] font-bold text-[9px] flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#222222]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Navigation Bar Links */}
      <nav className="hidden md:block bg-[#FFFFFF] border-t border-[#EAE6E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-8 h-12 text-xs uppercase tracking-[0.18em] font-medium text-[#222222]">
            {[
              { id: "home", label: "Home" },
              { id: "shop", label: "Shop", category: "All" },
              { id: "jewelry", label: "Jewelry", category: "Luxury Jewelry" },
              { id: "women", label: "Women's Fashion", category: "Women's Fashion" },
              { id: "men", label: "Men's Fashion", category: "Men's Fashion" },
              { id: "ethnic", label: "Ethnic Wear", category: "Ethnic Wear" },
              { id: "western", label: "Western Wear", category: "Western Wear" },
              { id: "handbags", label: "Bags", category: "Handbags" },
              { id: "beauty", label: "Beauty", category: "Beauty" }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.category)}
                className={`py-3 transition-colors relative hover:text-[#8C6A52] ${
                  activeTab === item.id ? "text-[#8C6A52] font-bold" : "text-[#222222]"
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8C6A52]" />
                )}
              </button>
            ))}

            {currentUser?.role === "admin" && (
              <button
                onClick={() => handleNavClick("admin")}
                className="py-3 text-[#C97C5D] hover:text-[#8C6A52] flex items-center gap-1 font-bold"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Admin Panel
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-b border-[#EAE6E0] px-4 py-4 space-y-3 shadow-lg">
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-full py-2 pl-9 pr-4 text-xs text-[#222222]"
            />
            <Search className="w-4 h-4 text-[#8C6A52] absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs uppercase tracking-wider">
            <button
              onClick={() => handleNavClick("home")}
              className="p-2.5 text-left text-[#222222] bg-[#F8F6F2] rounded-xl font-medium"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick("shop", "All")}
              className="p-2.5 text-left text-[#222222] bg-[#F8F6F2] rounded-xl font-medium"
            >
              Shop
            </button>
            <button
              onClick={() => handleNavClick("jewelry", "Luxury Jewelry")}
              className="p-2.5 text-left text-[#8C6A52] bg-[#F8F6F2] rounded-xl font-bold"
            >
              Jewelry
            </button>
            <button
              onClick={() => handleNavClick("women", "Women's Fashion")}
              className="p-2.5 text-left text-[#222222] bg-[#F8F6F2] rounded-xl font-medium"
            >
              Women's Fashion
            </button>
            <button
              onClick={() => handleNavClick("men", "Men's Fashion")}
              className="p-2.5 text-left text-[#222222] bg-[#F8F6F2] rounded-xl font-medium"
            >
              Men's Fashion
            </button>
            <button
              onClick={() => handleNavClick("ethnic", "Ethnic Wear")}
              className="p-2.5 text-left text-[#222222] bg-[#F8F6F2] rounded-xl font-medium"
            >
              Ethnic Wear
            </button>
          </div>

          <div className="pt-2 border-t border-[#EAE6E0] flex items-center justify-between">
            <button
              onClick={() => {
                setIsAiStylistOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 text-xs text-[#8C6A52] font-bold"
            >
              <Sparkles className="w-4 h-4 text-[#C97C5D]" /> ANUSHÉ AI
            </button>
            <button
              onClick={() => {
                setActiveTab("dashboard");
                setIsMobileMenuOpen(false);
              }}
              className="text-xs text-[#666666]"
            >
              User Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
