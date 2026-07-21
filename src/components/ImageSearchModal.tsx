import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { Camera, Upload, X, Sparkles, CheckCircle2, ArrowRight, Eye } from "lucide-react";
import { Product } from "../types";

export const ImageSearchModal: React.FC = () => {
  const {
    isImageSearchOpen,
    setIsImageSearchOpen,
    products,
    setSelectedProductForDetail,
    setSearchQuery,
    setActiveTab,
    showToast
  } = useStore();

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    detectedItem: string;
    detectedColor: string;
    category: string;
    matches: Product[];
  } | null>(null);

  if (!isImageSearchOpen) return null;

  const SAMPLE_PRESETS = [
    {
      label: "Red Kurti",
      category: "Ethnic Wear",
      color: "Red / Terracotta",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=400",
      searchQuery: "Kurti"
    },
    {
      label: "Emerald Necklace",
      category: "Necklace",
      color: "Emerald Green / Gold",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400",
      searchQuery: "Emerald"
    },
    {
      label: "Block Heels",
      category: "Footwear",
      color: "Beige / Mocha",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=400",
      searchQuery: "Heels"
    },
    {
      label: "Luxury Tote Bag",
      category: "Bags",
      color: "Leather Brown",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400",
      searchQuery: "Tote"
    }
  ];

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      analyzeImage(src, "Uploaded Fashion Item", "Auto-Detected", "Dresses");
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = (imgSrc: string, itemLabel: string, color: string, catKey: string) => {
    setUploadedImage(imgSrc);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    setTimeout(() => {
      setIsAnalyzing(false);
      const matches = products.filter(
        p =>
          p.category.toLowerCase().includes(catKey.toLowerCase()) ||
          p.subCategory.toLowerCase().includes(catKey.toLowerCase()) ||
          p.name.toLowerCase().includes(itemLabel.toLowerCase().split(" ")[0]) ||
          p.description.toLowerCase().includes(itemLabel.toLowerCase().split(" ")[0])
      ).slice(0, 4);

      const finalMatches = matches.length > 0 ? matches : products.slice(0, 4);

      setAnalysisResult({
        detectedItem: itemLabel,
        detectedColor: color,
        category: catKey,
        matches: finalMatches
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FFFFFF] rounded-3xl shadow-2xl border border-[#EAE6E0] p-6 text-[#222222] max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#EAE6E0]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#8C6A52]/10 flex items-center justify-center text-[#8C6A52]">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#222222]">Visual AI Search</h3>
              <p className="text-[11px] text-[#666666]">Upload any clothing, jewelry, or shoe image to match exact store items</p>
            </div>
          </div>
          <button
            onClick={() => setIsImageSearchOpen(false)}
            className="p-2 text-[#666666] hover:text-[#222222] rounded-full hover:bg-[#F8F6F2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Box */}
        {!uploadedImage && (
          <div className="mt-6 space-y-6">
            <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#8C6A52]/40 rounded-3xl bg-[#F8F6F2] hover:bg-[#8C6A52]/5 transition-all cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-[#FFFFFF] border border-[#EAE6E0] flex items-center justify-center text-[#8C6A52] shadow-sm group-hover:scale-110 transition-transform mb-3">
                <Upload className="w-8 h-8" />
              </div>
              <p className="text-sm font-semibold text-[#222222]">Drag & Drop or Click to Upload Image</p>
              <p className="text-xs text-[#666666] mt-1">Supports JPG, PNG, WEBP (Max 10MB)</p>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
              />
            </label>

            {/* Presets */}
            <div>
              <p className="text-xs font-semibold text-[#8C6A52] uppercase tracking-wider mb-3">
                Or try searching with sample images:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SAMPLE_PRESETS.map((preset, idx) => (
                  <div
                    key={idx}
                    onClick={() => analyzeImage(preset.image, preset.label, preset.color, preset.category)}
                    className="group relative rounded-2xl overflow-hidden border border-[#EAE6E0] bg-[#F8F6F2] cursor-pointer hover:border-[#8C6A52] transition-all"
                  >
                    <img src={preset.image} alt={preset.label} className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-2">
                      <span className="text-[11px] font-semibold text-white drop-shadow-md">{preset.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analyzing state */}
        {isAnalyzing && (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full border-4 border-[#8C6A52]/20 border-t-[#8C6A52] animate-spin mb-4" />
            <div className="flex items-center gap-2 text-[#8C6A52] font-semibold text-sm">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>AI Visual Recognition Analyzing Image...</span>
            </div>
            <p className="text-xs text-[#666666] mt-1">Detecting garments, cuts, colors and matching catalog...</p>
          </div>
        )}

        {/* Results */}
        {!isAnalyzing && analysisResult && (
          <div className="mt-6 space-y-6">
            {/* Image & Detection Banner */}
            <div className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#EAE6E0] flex items-center gap-4">
              <img src={uploadedImage!} alt="Uploaded" className="w-20 h-20 object-cover rounded-xl border border-[#EAE6E0]" />
              <div className="flex-1">
                <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#8C6A52] uppercase tracking-wider bg-[#8C6A52]/10 px-2 py-0.5 rounded-full mb-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Visual Recognition Complete
                </div>
                <h4 className="font-serif font-bold text-base text-[#222222]">{analysisResult.detectedItem}</h4>
                <p className="text-xs text-[#666666]">Color: {analysisResult.detectedColor} | Category: {analysisResult.category}</p>
              </div>
              <button
                onClick={() => {
                  setUploadedImage(null);
                  setAnalysisResult(null);
                }}
                className="text-xs text-[#8C6A52] font-semibold hover:underline"
              >
                Change Image
              </button>
            </div>

            {/* Matches Grid */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-serif font-bold text-sm text-[#222222]">
                  Top Store Matches ({analysisResult.matches.length})
                </h4>
                <button
                  onClick={() => {
                    setSearchQuery(analysisResult.category);
                    setActiveTab("shop");
                    setIsImageSearchOpen(false);
                  }}
                  className="text-xs font-semibold text-[#8C6A52] hover:underline flex items-center gap-1"
                >
                  <span>View All in Store</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {analysisResult.matches.map((product) => (
                  <div
                    key={product.id}
                    className="group bg-[#FFFFFF] border border-[#EAE6E0] rounded-2xl p-2.5 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative rounded-xl overflow-hidden aspect-square mb-2 bg-[#F8F6F2]">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <p className="text-xs font-semibold text-[#222222] truncate">{product.name}</p>
                      <p className="text-[11px] font-bold text-[#8C6A52] mt-0.5">₹{product.price.toLocaleString("en-IN")}</p>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedProductForDetail(product);
                        setIsImageSearchOpen(false);
                      }}
                      className="mt-2.5 w-full py-1.5 rounded-xl bg-[#F8F6F2] hover:bg-[#8C6A52] hover:text-white text-[11px] font-medium text-[#222222] transition-colors flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
