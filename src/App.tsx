import React from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/LandingPage";
import { ShopPage } from "./components/ShopPage";
import { UserDashboard } from "./components/UserDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { UserLoginPortal } from "./components/UserLoginPortal";
import { AdminLoginPortal } from "./components/AdminLoginPortal";
import { Footer } from "./components/Footer";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { OrderTrackerModal } from "./components/OrderTrackerModal";
import { AiStylistChat } from "./components/AiStylistChat";
import { CompareModal } from "./components/CompareModal";
import { VoiceSearchModal } from "./components/VoiceSearchModal";
import { ImageSearchModal } from "./components/ImageSearchModal";
import { Toast } from "./components/Toast";

const MainLayout: React.FC = () => {
  const { activeTab } = useStore();

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#222222] font-sans selection:bg-[#8C6A52] selection:text-white flex flex-col justify-between">
      <div>
        <Navbar />

        <main>
          {activeTab === "home" && <LandingPage />}
          {activeTab === "shop" && <ShopPage />}
          {activeTab === "dashboard" && <UserDashboard />}
          {activeTab === "admin" && <AdminDashboard />}
          {activeTab === "user-login" && <UserLoginPortal />}
          {activeTab === "admin-login" && <AdminLoginPortal />}
        </main>
      </div>

      <Footer />

      {/* Global Drawers & Modals */}
      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <AiStylistChat />
      <CompareModal />
      <VoiceSearchModal />
      <ImageSearchModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainLayout />
    </StoreProvider>
  );
}
