import React from "react";
import { Instagram, ShoppingBag, Heart } from "lucide-react";
import { useStore } from "../context/StoreContext";

const INSTA_POSTS = [
  {
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    likes: "4.2k",
    tag: "@anushe.official"
  },
  {
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800",
    likes: "8.9k",
    tag: "#AnusheGala"
  },
  {
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    likes: "6.1k",
    tag: "#BanarasiHeritage"
  },
  {
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
    likes: "3.5k",
    tag: "#SolitaireVault"
  }
];

export const InstagramGallery: React.FC = () => {
  const { setSelectedProductForDetail, products } = useStore();

  return (
    <section className="py-20 bg-[#F8F6F2] text-[#222222] border-b border-[#EAE6E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#8C6A52] font-bold">
            <Instagram className="w-4 h-4 text-[#8C6A52]" />
            <span>@ANUSHÉ.OFFICIAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222]">
            Shop The Instagram Gallery
          </h2>
          <p className="text-xs text-[#666666] font-normal">
            Tag #AnusheElegance on Instagram to be featured on our official global gallery.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTA_POSTS.map((post, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedProductForDetail(products[idx % products.length])}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-[#EAE6E0] cursor-pointer shadow-xs hover:shadow-md"
            >
              <img
                src={post.image}
                alt={post.tag}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#222222]/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[#FFFFFF] space-y-2 p-4">
                <ShoppingBag className="w-6 h-6 text-[#DCCBB8]" />
                <span className="text-xs font-bold uppercase tracking-wider font-button-luxury">Shop Look</span>
                <span className="text-[10px] text-[#FFFFFF] flex items-center gap-1 font-semibold">
                  <Heart className="w-3 h-3 text-[#D9534F] fill-[#D9534F]" /> {post.likes}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
