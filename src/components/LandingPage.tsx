import React from "react";
import { Hero } from "./Hero";
import {
  CategoriesSection,
  ProductRowSection,
  CustomerReviewsSection
} from "./HomepageSections";

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#222222] selection:bg-[#8C6A52] selection:text-[#FFFFFF]">
      {/* 1. Hero Slider */}
      <Hero />

      {/* 2. Categories */}
      <CategoriesSection />

      {/* 3. New Arrivals */}
      <ProductRowSection
        title="New Arrivals"
        subtitle="Fresh From The Runway"
        categoryFilter={(p) => p.isNewArrival}
        limit={4}
      />

      {/* 4. Trending Now */}
      <ProductRowSection
        title="Trending Now"
        subtitle="Most Desired Styles"
        categoryFilter={(p) => p.isTrending}
        limit={4}
      />

      {/* 5. Best Sellers */}
      <ProductRowSection
        title="Best Sellers"
        subtitle="Client Favorites"
        categoryFilter={(p) => p.isBestSeller}
        limit={4}
      />

      {/* 6. Women's Fashion */}
      <ProductRowSection
        title="Women's Fashion"
        subtitle="Couture & Western Wear"
        categoryFilter={(p) => p.category === "Women's Fashion" || p.category === "Western Wear" || p.category === "Ethnic Wear"}
        limit={4}
      />

      {/* 7. Men's Fashion */}
      <ProductRowSection
        title="Men's Fashion"
        subtitle="Suits, Shirts & Kurtas"
        categoryFilter={(p) => p.category === "Men's Fashion"}
        limit={4}
      />

      {/* 8. Jewelry Collection */}
      <ProductRowSection
        title="Jewelry Collection"
        subtitle="Solid Gold & Polki Kundan"
        categoryFilter={(p) => p.category.includes("Jewelry") || p.category === "Necklace" || p.category === "Earrings" || p.category === "Rings" || p.category === "Bracelets"}
        limit={4}
      />

      {/* 9. Footwear Collection */}
      <ProductRowSection
        title="Footwear Collection"
        subtitle="Heels, Sneakers & Juttis"
        categoryFilter={(p) => p.category === "Footwear"}
        limit={4}
      />

      {/* 10. Handbags */}
      <ProductRowSection
        title="Handbags & Totes"
        subtitle="Vegan Leather & Clutches"
        categoryFilter={(p) => p.category === "Bags"}
        limit={4}
      />

      {/* 11. Beauty */}
      <ProductRowSection
        title="Beauty & Serums"
        subtitle="Skincare & Fragrances"
        categoryFilter={(p) => p.category === "Beauty"}
        limit={4}
      />

      {/* 12. Recommended For You */}
      <ProductRowSection
        title="Recommended For You"
        subtitle="Personalized Selections"
        categoryFilter={(p) => p.rating >= 4.5}
        limit={4}
      />

      {/* 13. Recently Viewed */}
      <ProductRowSection
        title="Recently Viewed"
        subtitle="Based On Your Browse History"
        categoryFilter={(p) => true}
        limit={4}
      />

      {/* 14. Customer Reviews */}
      <CustomerReviewsSection />

    </div>
  );
};
