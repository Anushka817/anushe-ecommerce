import { Product, Category, Coupon, User } from "../types";

export const MOCK_BRANDS = [
  "Moda Studio",
  "Urban Muse",
  "Velvet Lane",
  "Aura Wear",
  "Bloom Studio",
  "The Label",
  "Luna Fashion",
  "Craft & Co.",
  "Urban Edge",
  "Elite Collection"
];

export const MOCK_USERS: User[] = [
  {
    id: "usr_1",
    name: "Eleanor Vance",
    email: "eleanor@fashion.com",
    role: "user",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    phone: "+91 98765 43210",
    walletBalance: 1500,
    createdAt: "2025-01-15",
    addresses: [
      {
        id: "addr_1",
        fullName: "Eleanor Vance",
        street: "740 Park Avenue, Apt 12B",
        city: "Mumbai",
        state: "Maharashtra",
        postalCode: "400001",
        country: "India",
        phone: "+91 98765 43210",
        isDefault: true,
        addressType: "Home"
      }
    ]
  },
  {
    id: "usr_admin",
    name: "Executive Admin",
    email: "admin@anushe.com",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    phone: "+91 800 589 6721",
    walletBalance: 25000,
    createdAt: "2024-11-01",
    addresses: [
      {
        id: "addr_admin",
        fullName: "Operations HQ",
        street: "Luxury Fashion Tower, Bandra West",
        city: "Mumbai",
        state: "Maharashtra",
        postalCode: "400050",
        country: "India",
        phone: "+91 800 589 6721",
        isDefault: true,
        addressType: "Work"
      }
    ]
  }
];

export const MOCK_COUPONS: Coupon[] = [
  {
    code: "LUXE10",
    discountType: "percentage",
    discountValue: 10,
    minOrderAmount: 999,
    expiryDate: "2026-12-31",
    description: "Get 10% off on all orders over ₹999"
  },
  {
    code: "ELEGANCE15",
    discountType: "percentage",
    discountValue: 15,
    minOrderAmount: 1999,
    expiryDate: "2026-12-31",
    description: "Special 15% discount for premium fashion & fine jewelry"
  },
  {
    code: "WELCOME500",
    discountType: "fixed",
    discountValue: 500,
    minOrderAmount: 2499,
    expiryDate: "2026-12-31",
    description: "Flat ₹500 Off on orders above ₹2,499"
  }
];

export const MOCK_CATEGORIES: { name: Category; image: string; tag: string }[] = [
  {
    name: "Women's Fashion",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800",
    tag: "Tops, Dresses, Co-ord Sets & Apparel"
  },
  {
    name: "Men's Fashion",
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800",
    tag: "Casual Shirts, T-Shirts, Blazers & Kurtas"
  },
  {
    name: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    tag: "Sarees, Lehengas, Kurtis & Chikankari"
  },
  {
    name: "Western Wear",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    tag: "Gowns, Mini & Maxi Dresses, Jeans"
  },
  {
    name: "Luxury Jewelry",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    tag: "Fine Jewels, Sets & Polki Kundan"
  },
  {
    name: "Necklace",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800",
    tag: "Statement Chokers & Pendants"
  },
  {
    name: "Bracelets",
    image: "https://images.unsplash.com/photo-1611591475170-22c6081be78e?auto=format&fit=crop&q=80&w=800",
    tag: "Bangles, Kadas & Cuff Bracelets"
  },
  {
    name: "Earrings",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800",
    tag: "Jhumkas, Chandbalis & Studs"
  },
  {
    name: "Rings",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
    tag: "Solitaires & Couple Bands"
  },
  {
    name: "Watches",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
    tag: "Automatic Analog & Luxury Dials"
  },
  {
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
    tag: "Heels, Sneakers, Juttis & Boots"
  },
  {
    name: "Bags",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    tag: "Totes, Slings, Clutches & Backpacks"
  },
  {
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    tag: "Lipsticks, Serums, Perfumes & Glow"
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800",
    tag: "Sunglasses, Belts, Scarves & Caps"
  }
];

// Rich Image Pools for high visual diversity
const IMAGE_POOLS = {
  womenApparel: [
    "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800"
  ],
  ethnicApparel: [
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1583391733975-ac8f35212fb9?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1610030469888-062402157954?auto=format&fit=crop&q=80&w=800"
  ],
  menApparel: [
    "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1542272604-780c96856552?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&q=80&w=800"
  ],
  jewelry: [
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1611591475170-22c6081be78e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800"
  ],
  footwear: [
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&q=80&w=800"
  ],
  bags: [
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800"
  ],
  beauty: [
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=800"
  ],
  accessories: [
    "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800"
  ]
};

interface SubCatDef {
  category: Category;
  subCategory: string;
  prefixNames: string[];
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  poolKey: keyof typeof IMAGE_POOLS;
  materials: string;
}

// Strictly enforced prices:
// Clothing: ₹199–₹4,999
// Jewelry: ₹299–₹2,999
// Footwear: ₹499–₹4,999
// Bags: ₹699–₹4,999
// Beauty: ₹199–₹2,499
const SUBCATEGORY_DEFINITIONS: SubCatDef[] = [
  // --- WOMEN'S FASHION ---
  { category: "Women's Fashion", subCategory: "Tops", prefixNames: ["Embroidered Silk Top", "Pleated Velvet Top", "Chiffon Puff Sleeve Top", "Floral V-Neck Blouse", "Ribbed Crew Top"], minPrice: 299, maxPrice: 999, sizes: ["XS", "S", "M", "L", "XL"], poolKey: "womenApparel", materials: "Pure Silk & Chiffon" },
  { category: "Women's Fashion", subCategory: "Crop Tops", prefixNames: ["Ribbed Knit Crop Top", "Corset Satin Crop Top", "Lace Trim Crop Top", "Wrap Tie Crop Top"], minPrice: 199, maxPrice: 899, sizes: ["XS", "S", "M", "L"], poolKey: "womenApparel", materials: "Cotton Stretch Blend" },
  { category: "Women's Fashion", subCategory: "Oversized T-Shirts", prefixNames: ["Vintage Graphic Oversized Tee", "Minimalist Cotton Oversized Tee", "Tie-Dye Streetwear Tee", "Drop Shoulder Heavy Tee"], minPrice: 249, maxPrice: 999, sizes: ["S", "M", "L", "XL"], poolKey: "womenApparel", materials: "100% Heavyweight Cotton" },
  { category: "Women's Fashion", subCategory: "Basic T-Shirts", prefixNames: ["Classic Crewneck White Tee", "Slim Fit V-Neck Tee", "Soft Touch Organic Tee", "Pima Cotton Daily Tee"], minPrice: 199, maxPrice: 699, sizes: ["XS", "S", "M", "L", "XL"], poolKey: "womenApparel", materials: "Supima Organic Cotton" },
  { category: "Women's Fashion", subCategory: "Shirts", prefixNames: ["Oversized Linen Button-Down Shirt", "Satin Striped Formal Shirt", "Denim Overshirt", "Poplin Structured Shirt"], minPrice: 399, maxPrice: 1499, sizes: ["S", "M", "L", "XL"], poolKey: "womenApparel", materials: "Pure Linen & Satin" },
  { category: "Women's Fashion", subCategory: "Co-ord Sets", prefixNames: ["Linen Blazer & Shorts Co-ord", "Printed Satin Shirt & Pant Set", "Ribbed Knit Co-ord Lounge Set", "Textured Summer Co-ord"], minPrice: 799, maxPrice: 2999, sizes: ["S", "M", "L"], poolKey: "womenApparel", materials: "Linen Viscose Blend" },
  { category: "Women's Fashion", subCategory: "Jeans", prefixNames: ["High-Rise Wide Leg Jeans", "Slim Straight Vintage Blue Jeans", "Distressed Boyfriend Jeans", "Mom Fit Retro Jeans"], minPrice: 899, maxPrice: 2199, sizes: ["26", "28", "30", "32", "34"], poolKey: "womenApparel", materials: "100% Cotton Denim" },
  { category: "Women's Fashion", subCategory: "Cargo Pants", prefixNames: ["Utility Pocket Wide Cargo Pants", "High-Waist Parachute Cargo", "Cotton Twill Relaxed Cargo"], minPrice: 799, maxPrice: 1999, sizes: ["26", "28", "30", "32"], poolKey: "womenApparel", materials: "Heavy Cotton Twill" },

  // --- ETHNIC WEAR ---
  { category: "Ethnic Wear", subCategory: "Kurtis", prefixNames: ["Anarkali Chanderi Kurti", "Straight Fit Cotton Kurti", "A-Line Embroidered Kurti", "Printed Rayon Tunic Kurti"], minPrice: 499, maxPrice: 1499, sizes: ["S", "M", "L", "XL", "XXL"], poolKey: "ethnicApparel", materials: "Chanderi Cotton Blend" },
  { category: "Ethnic Wear", subCategory: "Short Kurtis", prefixNames: ["Printed Cotton Short Kurti", "Indo-Western Tunic Kurti", "Peplum Style Short Kurti", "Casual Denim Short Kurti"], minPrice: 399, maxPrice: 1299, sizes: ["S", "M", "L", "XL"], poolKey: "ethnicApparel", materials: "Rayon Cotton Mix" },
  { category: "Ethnic Wear", subCategory: "Anarkali Kurtis", prefixNames: ["Royal Flared Anarkali Kurti", "Gota Patti Georgette Anarkali", "Floral Print Floor-Length Anarkali"], minPrice: 699, maxPrice: 2499, sizes: ["S", "M", "L", "XL", "XXL"], poolKey: "ethnicApparel", materials: "Georgette with Dupatta" },
  { category: "Ethnic Wear", subCategory: "Sarees", prefixNames: ["Organza Floral Handpainted Saree", "Kanjeevaram Silk Border Saree", "Satin Drape Pre-Stitched Saree", "Chiffon Sequence Saree"], minPrice: 999, maxPrice: 4999, sizes: ["Free Size"], poolKey: "ethnicApparel", materials: "Pure Organza & Silk" },
  { category: "Ethnic Wear", subCategory: "Silk Sarees", prefixNames: ["Pure Banarasi Katan Silk Saree", "Tussar Silk Woven Saree", "Art Silk Zari Saree", "Kanjivaram Festive Saree"], minPrice: 1299, maxPrice: 4999, sizes: ["Free Size"], poolKey: "ethnicApparel", materials: "Pure Silk Zari Thread" },
  { category: "Ethnic Wear", subCategory: "Cotton Sarees", prefixNames: ["Handloom Chanderi Cotton Saree", "Mulmul Printed Saree", "Tant Bengal Cotton Saree"], minPrice: 599, maxPrice: 2199, sizes: ["Free Size"], poolKey: "ethnicApparel", materials: "100% Mulmul Cotton" },
  { category: "Ethnic Wear", subCategory: "Lehengas", prefixNames: ["Velvet Sequined Bridal Lehenga", "Floral Printed Georgette Lehenga", "Semi-Stitched Mirror Work Lehenga"], minPrice: 2499, maxPrice: 4999, sizes: ["Semi-Stitched", "Free Size"], poolKey: "ethnicApparel", materials: "Velvet, Silk & Net Dupatta" },

  // --- WESTERN WEAR ---
  { category: "Western Wear", subCategory: "Dresses", prefixNames: ["Satin Midi Wrap Dress", "Floral Print Smocked Dress", "Tiered Ruffle Summer Dress", "A-Line Cotton Sundress"], minPrice: 799, maxPrice: 2999, sizes: ["XS", "S", "M", "L"], poolKey: "womenApparel", materials: "Liquid Satin & Poly Blend" },
  { category: "Western Wear", subCategory: "Maxi Dresses", prefixNames: ["Boho Floral Chiffon Maxi Dress", "Plunge Neck Tiered Maxi", "Off-Shoulder Beach Maxi Dress"], minPrice: 899, maxPrice: 3499, sizes: ["S", "M", "L", "XL"], poolKey: "womenApparel", materials: "Chiffon Crepe" },
  { category: "Western Wear", subCategory: "Mini Dresses", prefixNames: ["Velvet Bodycon Mini Dress", "A-Line Button Mini Dress", "Cutout Satin Mini Dress"], minPrice: 699, maxPrice: 2499, sizes: ["XS", "S", "M", "L"], poolKey: "womenApparel", materials: "Stretch Velvet & Elastane" },
  { category: "Western Wear", subCategory: "Gowns", prefixNames: ["Royal Satin Evening Gown", "Embellished Mermaid Gown", "Chiffon Ball Gown"], minPrice: 1499, maxPrice: 4999, sizes: ["S", "M", "L", "Custom"], poolKey: "womenApparel", materials: "Luxury Satin & Tulle" },

  // --- MEN'S FASHION ---
  { category: "Men's Fashion", subCategory: "T-Shirts", prefixNames: ["Supima Cotton Crewneck Tee", "Slim Fit Graphic Tee", "Heavyweight Acid Wash Tee", "Minimalist Pocket Tee"], minPrice: 249, maxPrice: 899, sizes: ["S", "M", "L", "XL", "XXL"], poolKey: "menApparel", materials: "100% Combed Cotton" },
  { category: "Men's Fashion", subCategory: "Casual Shirts", prefixNames: ["Italian Linen Casual Shirt", "Mandarin Collar Cotton Shirt", "Printed Resort Cuban Shirt", "Oxford Cotton Button Down"], minPrice: 499, maxPrice: 1799, sizes: ["38", "40", "42", "44"], poolKey: "menApparel", materials: "Pure Linen & Cotton" },
  { category: "Men's Fashion", subCategory: "Formal Shirts", prefixNames: ["Egyptian Cotton Slim Formal Shirt", "Wrinkle-Free Oxford Shirt", "Classic Spread Collar White Shirt"], minPrice: 599, maxPrice: 1999, sizes: ["38", "40", "42", "44", "46"], poolKey: "menApparel", materials: "100% Giza Cotton" },
  { category: "Men's Fashion", subCategory: "Jeans", prefixNames: ["Slim Tapered Indigo Jeans", "Straight Leg Dark Wash Jeans", "Ripped Biker Denim Pants"], minPrice: 899, maxPrice: 2499, sizes: ["30", "32", "34", "36"], poolKey: "menApparel", materials: "Stretch Denim" },
  { category: "Men's Fashion", subCategory: "Ethnic Kurtas", prefixNames: ["Chanderi Silk Pathani Kurta", "Cotton Linen Straight Kurta", "Embroidered Festival Kurta"], minPrice: 599, maxPrice: 2499, sizes: ["S", "M", "L", "XL", "XXL"], poolKey: "menApparel", materials: "Linen Cotton & Chanderi" },

  // --- JEWELRY & WATCHES (Max ₹2,999) ---
  { category: "Necklace", subCategory: "Necklaces", prefixNames: ["Polki Kundan Emerald Necklace", "18K Gold Plated Layered Chain", "Royal Bridal Choker Set", "Zircon Pendant Necklace"], minPrice: 499, maxPrice: 2999, sizes: ["Standard 18 Inch"], poolKey: "jewelry", materials: "18K Gold Plated Brass & CZ Emeralds" },
  { category: "Earrings", subCategory: "Earrings", prefixNames: ["Heritage Pearl Drop Jhumkas", "Cubic Zirconia Crystal Studs", "Geometric Gold Hoop Earrings", "Meenakari Peacock Jhumkas"], minPrice: 299, maxPrice: 1999, sizes: ["One Size"], poolKey: "jewelry", materials: "Hypoallergenic Alloy & CZ Stones" },
  { category: "Bracelets", subCategory: "Bracelets", prefixNames: ["18K Gold Plated Cuff Bracelet", "Tennis Zircon Crystal Bracelet", "Charm Link Bracelet", "Traditional Gold Bangle"], minPrice: 399, maxPrice: 1999, sizes: ["Free Size / Adjustable"], poolKey: "jewelry", materials: "18K Gold Plated Stainless Steel" },
  { category: "Rings", subCategory: "Rings", prefixNames: ["Solitaire Zircon Ring", "Vintage Rose Gold Emerald Ring", "Stackable Crystal Ring Set", "Promise Couple Ring"], minPrice: 299, maxPrice: 1499, sizes: ["US 6", "US 7", "US 8", "US 9"], poolKey: "jewelry", materials: "AAA+ Cubic Zirconia & Alloy" },
  { category: "Luxury Jewelry", subCategory: "Jewellery Sets", prefixNames: ["Kundan Bridal Choker Set", "American Diamond Necklace Set", "Oxidised Silver Choker Set"], minPrice: 999, maxPrice: 2999, sizes: ["Complete Set"], poolKey: "jewelry", materials: "Heavy Brass Kundan Set" },
  { category: "Watches", subCategory: "Watches", prefixNames: ["Classic Quartz Leather Chronograph", "Rose Gold Mesh Steel Dial Watch", "Analog Slim Dress Watch"], minPrice: 1299, maxPrice: 2999, sizes: ["Standard Adjustable Dial"], poolKey: "jewelry", materials: "Stainless Steel & Japanese Quartz" },

  // --- FOOTWEAR (Max ₹4,999) ---
  { category: "Footwear", subCategory: "Sneakers", prefixNames: ["Chunky Platform White Sneakers", "Retro Colorblock Street Sneakers", "Canvas Low Top Casual Shoes"], minPrice: 899, maxPrice: 3999, sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"], poolKey: "footwear", materials: "Vegan Leather & TPR Sole" },
  { category: "Footwear", subCategory: "Heels", prefixNames: ["Satin Ankle Strap Stilettos", "Transparent Lucite Pump Heels", "Suede Pointed Toe Pumps"], minPrice: 899, maxPrice: 3999, sizes: ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8"], poolKey: "footwear", materials: "Satin & Cushioned Footbed" },
  { category: "Footwear", subCategory: "Block Heels", prefixNames: ["Criss-Cross Strap Block Heels", "Velvet Mule Block Heels", "Braided Strap Comfortable Heels"], minPrice: 799, maxPrice: 2999, sizes: ["UK 4", "UK 5", "UK 6", "UK 7"], poolKey: "footwear", materials: "Vegan Leather & 3-Inch Block Heel" },
  { category: "Footwear", subCategory: "Jutti", prefixNames: ["Punjabi Zardosi Embroidered Jutti", "Mirror Work Velvet Ethnic Jutti", "Floral Print Designer Mojari Jutti"], minPrice: 699, maxPrice: 2799, sizes: ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8"], poolKey: "footwear", materials: "Hand-stitched Leather & Velvet" },

  // --- BAGS (Max ₹4,999) ---
  { category: "Bags", subCategory: "Handbags", prefixNames: ["Vegan Leather Monogram Tote", "Structured Satchel Handbag", "Crocodile Pattern Top-Handle Bag"], minPrice: 899, maxPrice: 4999, sizes: ["Medium", "Large"], poolKey: "bags", materials: "Premium PU Leather" },
  { category: "Bags", subCategory: "Tote Bags", prefixNames: ["Canvas Work Laptop Tote", "Oversized Beach Tote Bag", "Quilted Nylon Zip Tote"], minPrice: 699, maxPrice: 3499, sizes: ["Large"], poolKey: "bags", materials: "Heavyweight Canvas & PU" },
  { category: "Bags", subCategory: "Sling Bags", prefixNames: ["Chain Strap Quilted Sling Bag", "Crossbody Boxy Camera Bag", "Half-Moon Saddle Sling"], minPrice: 699, maxPrice: 2999, sizes: ["Compact / One Size"], poolKey: "bags", materials: "Soft Faux Leather & Gold Hardware" },
  { category: "Bags", subCategory: "Clutches", prefixNames: ["Satin Box Evening Clutch", "Embellished Pearl Party Clutch", "Metallic Envelope Clutch Bag"], minPrice: 799, maxPrice: 3999, sizes: ["Compact Evening Size"], poolKey: "bags", materials: "Satin & Crystal Hard Shell" },

  // --- BEAUTY (Max ₹2,499) ---
  { category: "Beauty", subCategory: "Lipstick", prefixNames: ["Velvet Matte Transferproof Lipstick", "Hydrating Satin Bullet Lipstick", "Liquid Matte Lip Crayon"], minPrice: 299, maxPrice: 1499, sizes: ["4.2g"], poolKey: "beauty", materials: "Vitamin E & Argan Oil Infused" },
  { category: "Beauty", subCategory: "Serum", prefixNames: ["10% Niacinamide Glow Serum", "20% Vitamin C Radiance Serum", "Hyaluronic Acid Plumping Serum"], minPrice: 399, maxPrice: 1999, sizes: ["30ml"], poolKey: "beauty", materials: "Active Botanical Concentrate" },
  { category: "Beauty", subCategory: "Perfume", prefixNames: ["Oud Velvet Luxury Eau De Parfum", "Floral Jasmine & Amber Perfume", "Vanilla Cashmere Eau De Toilette"], minPrice: 799, maxPrice: 2499, sizes: ["100ml"], poolKey: "beauty", materials: "French Essential Oils" },

  // --- ACCESSORIES ---
  { category: "Accessories", subCategory: "Sunglasses", prefixNames: ["Cat-Eye Vintage UV400 Sunglasses", "Oversized Square Acetate Sunglasses", "Classic Aviator Gold Frame Sunglasses"], minPrice: 399, maxPrice: 1999, sizes: ["Standard Fit"], poolKey: "accessories", materials: "Polarized Polycarbonate Lens" }
];

const stdColors = [
  { name: "Mocha Brown", hex: "#8C6A52" },
  { name: "Soft Beige", hex: "#DCCBB8" },
  { name: "Terracotta", hex: "#C97C5D" },
  { name: "Ivory", hex: "#F8F6F2" },
  { name: "Midnight Black", hex: "#111111" }
];

const jewelColors = [
  { name: "Mocha Gold", hex: "#8C6A52" },
  { name: "Platinum Silver", hex: "#E5E4E2" },
  { name: "Rose Gold", hex: "#B76E79" }
];

const generateFull500Catalog = (): Product[] => {
  const catalog: Product[] = [];
  let idCounter = 1;

  // Generate 500+ products dynamically with 15-18 items per definition block
  while (catalog.length < 520) {
    const defIndex = (idCounter - 1) % SUBCATEGORY_DEFINITIONS.length;
    const def = SUBCATEGORY_DEFINITIONS[defIndex];

    const pool = IMAGE_POOLS[def.poolKey];
    const brandIndex = (idCounter - 1) % MOCK_BRANDS.length;
    const brandName = MOCK_BRANDS[brandIndex];

    const idStr = `prd_${String(idCounter).padStart(3, "0")}`;

    const prefix = def.prefixNames[(idCounter - 1) % def.prefixNames.length];
    const variantSuffix = Math.floor(idCounter / SUBCATEGORY_DEFINITIONS.length) + 1;
    const name = `${prefix} ${variantSuffix > 1 ? `Style ${variantSuffix}` : ""}`.trim();

    // Compute realistic stepped price within specified category range
    const stepRatio = ((idCounter * 17) % 100) / 100;
    const priceRaw = Math.round(def.minPrice + (def.maxPrice - def.minPrice) * stepRatio);
    // round to nearest 49 or 99
    const price = Math.max(def.minPrice, Math.min(def.maxPrice, Math.floor(priceRaw / 50) * 50 + 99));

    const discountPercentage = 15 + ((idCounter * 7) % 35); // 15% to 50%
    const originalPrice = Math.round(price / (1 - discountPercentage / 100));

    // Images
    const img1 = pool[(idCounter * 1) % pool.length];
    const img2 = pool[(idCounter * 2 + 1) % pool.length];
    const img3 = pool[(idCounter * 3 + 2) % pool.length];
    const img4 = pool[(idCounter * 4 + 3) % pool.length];
    const productImages = [img1, img2, img3, img4];

    const isJewel = def.category.includes("Jewelry") || def.category === "Necklace" || def.category === "Earrings" || def.category === "Rings" || def.category === "Bracelets" || def.category === "Watches";
    const chosenColors = isJewel ? jewelColors : stdColors;

    const isNew = (idCounter % 3 === 0);
    const isBest = (idCounter % 4 === 0);
    const isTrend = (idCounter % 5 === 0);
    const isFlash = (idCounter % 6 === 0);

    const rating = Number((4.2 + ((idCounter % 8) * 0.1)).toFixed(1));
    const reviewCount = 15 + ((idCounter * 11) % 180);

    catalog.push({
      id: idStr,
      name,
      brand: brandName,
      category: def.category,
      subCategory: def.subCategory,
      price,
      originalPrice,
      discountPercentage,
      rating,
      reviewCount,
      description: `Exquisitely crafted ${name.toLowerCase()} brought to you by ${brandName}. Features premium quality materials, bespoke tailoring, and an impeccable finish suited for any modern occasion.`,
      details: [
        `Authentic ${def.subCategory} Design by ${brandName}`,
        `Material: ${def.materials}`,
        "Hand-inspected for luxury standards",
        "Comes with signature white-glove luxury packaging"
      ],
      materials: def.materials,
      careInstructions: isJewel ? "Store in dry pouch. Keep away from water and direct perfume spray." : "Dry clean or delicate cold hand wash.",
      images: productImages,
      view360Frames: [img1, img2, img3, img4],
      variants: [
        {
          colorName: chosenColors[0].name,
          colorHex: chosenColors[0].hex,
          image: img1,
          sizes: def.sizes
        },
        {
          colorName: chosenColors[1]?.name || "Soft Beige",
          colorHex: chosenColors[1]?.hex || "#DCCBB8",
          image: img2,
          sizes: def.sizes
        }
      ],
      sizes: def.sizes,
      colors: chosenColors,
      inStock: true,
      stockCount: 12 + (idCounter % 35),
      sku: `SKU-${def.subCategory.substring(0, 3).toUpperCase()}-${1000 + idCounter}`,
      isNewArrival: isNew,
      isBestSeller: isBest,
      isTrending: isTrend,
      isFlashSale: isFlash,
      occasion: idCounter % 2 === 0 ? ["Wedding", "Party"] : ["Casual", "Office"],
      season: ["All-Season"],
      reviews: [
        {
          id: `rev_${idStr}_1`,
          userName: "Ananya Sharma",
          rating: 5,
          comment: `Absolutely gorgeous ${def.subCategory} from ${brandName}! Quality and packaging exceeded all expectations.`,
          date: "2026-07-12",
          verifiedPurchase: true,
          likes: 14
        },
        {
          id: `rev_${idStr}_2`,
          userName: "Rohan Kapoor",
          rating: 4,
          comment: `Very premium finish. Delivery was fast and seamless!`,
          date: "2026-07-15",
          verifiedPurchase: true,
          likes: 8
        }
      ]
    });

    idCounter++;
  }

  return catalog;
};

export const MOCK_PRODUCTS: Product[] = generateFull500Catalog();
