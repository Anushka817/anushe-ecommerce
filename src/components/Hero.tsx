import React, { useState, useEffect } from "react";
import { useStore } from "../context/StoreContext";
import { Sparkles, ArrowRight, ShieldCheck, Diamond, Crown, Gem } from "lucide-react";

const HERO_SLIDES = [
  {
    title: "ELEGANCE BEYOND TRENDS",
    subtitle: "Hand-Crafted 18K Solid Gold, Natural Emeralds & VVS Diamonds",
    tag: "High Fine Jewelry 2026",
    ctaText: "Explore Fine Jewels",
    category: "Luxury Jewelry",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "MODERN LUXURY COUTURE",
    subtitle: "Tailored Mulberry Silk Velvet, Corset Silhouettes & Terracotta Embroidery",
    tag: "Couture Atelier",
    ctaText: "View Couture Gowns",
    category: "Women's Fashion",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "ROYAL ETHNIC HERITAGE",
    subtitle: "Imperial Handwoven Silk Sarees, Zardosi Lehengas & Brocades",
    tag: "Heritage Collection",
    ctaText: "Discover Ethnic Wear",
    category: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1600"
  }
];

export const Hero: React.FC = () => {
  const { setActiveTab, setSelectedCategory, setIsAiStylistOpen } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative w-full h-[82vh] min-h-[580px] max-h-[850px] overflow-hidden bg-[#F8F6F2] text-[#222222] select-none">
      
      {/* Background Slideshow with Smooth Crossfade */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <img
            src={s.image}
            alt={s.title}
            className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
          />
          {/* Soft Ivory Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8F6F2] via-[#F8F6F2]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6F2]/90 via-[#F8F6F2]/60 to-transparent" />
        </div>
      ))}

      {/* Hero Main Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center z-10">
        <div className="max-w-2xl space-y-6">
          
          {/* Brand Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF]/90 border border-[#8C6A52]/30 backdrop-blur-md text-[#8C6A52] text-xs tracking-[0.2em] uppercase font-bold shadow-xs">
            <Crown className="w-4 h-4 text-[#8C6A52]" />
            <span>{slide.tag}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl font-serif tracking-tight text-[#222222] leading-tight font-bold">
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#666666] font-normal tracking-wide max-w-lg leading-relaxed">
            {slide.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => {
                setSelectedCategory(slide.category);
                setActiveTab("shop");
              }}
              className="px-8 py-4 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-[#FFFFFF] font-button-luxury font-medium text-xs uppercase tracking-[0.2em] shadow-md hover:shadow-lg transition-all flex items-center gap-3 cursor-pointer"
            >
              <span>{slide.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setSelectedCategory("All");
                setActiveTab("shop");
              }}
              className="px-6 py-4 rounded-full bg-[#FFFFFF]/90 border border-[#EAE6E0] text-[#8C6A52] hover:text-[#6F513D] font-button-luxury font-medium text-xs uppercase tracking-[0.15em] hover:bg-[#F8F6F2] transition-all flex items-center gap-2 cursor-pointer shadow-xs backdrop-blur-md"
            >
              <span>View All Collections</span>
            </button>
          </div>

          {/* Luxury Guarantee Badges */}
          <div className="pt-8 grid grid-cols-3 gap-4 border-t border-[#EAE6E0] text-[#666666] text-xs">
            <div className="flex items-center gap-2">
              <Diamond className="w-4 h-4 text-[#8C6A52] shrink-0" />
              <span>100% Certified Authentic</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8C6A52] shrink-0" />
              <span>30-Day White Glove Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <Gem className="w-4 h-4 text-[#8C6A52] shrink-0" />
              <span>Lifetime Warranty</span>
            </div>
          </div>

        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 transition-all rounded-full ${
              idx === currentSlide ? "w-8 bg-[#8C6A52]" : "w-2 bg-[#DCCBB8] hover:bg-[#8C6A52]"
            }`}
          />
        ))}
      </div>

    </div>
  );
};
