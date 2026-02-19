/**
 * AURA Luxury Store - Product Data
 * Central data file for all products (Bilingual)
 * Each product contains: id, name, price, category, description, images, sizes
 */

type Bi = { en: string; ar: string };

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  originalPrice?: number;
  category: "bags" | "jewelry" | "watches" | "accessories" | "clothing";
  description: string;
  descriptionAr: string;
  details: string[];
  detailsAr: string[];
  images: string[];
  sizes?: string[];
  colors?: { name: string; nameAr: string; hex: string }[];
  inStock: boolean;
  featured: boolean;
  new: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Midnight Leather Tote",
    nameAr: "حقيبة جلد منتصف الليل",
    price: 2450,
    category: "bags",
    description: "Handcrafted Italian leather tote with gold-tone hardware. A timeless piece for the modern woman.",
    descriptionAr: "حقيبة يد إيطالية مصنوعة يدوياً بإكسسوارات ذهبية. قطعة خالدة للمرأة العصرية.",
    details: [
      "100% Italian calfskin leather",
      "Gold-plated brass hardware",
      "Suede interior lining",
      "Interior zip pocket and slip pockets",
      "Dimensions: 14\" W x 12\" H x 6\" D",
    ],
    detailsAr: [
      "جلد عجل إيطالي ١٠٠٪",
      "إكسسوارات نحاسية مطلية بالذهب",
      "بطانة داخلية من الشامواه",
      "جيب داخلي بسحاب وجيوب منزلقة",
      "الأبعاد: ١٤ × ١٢ × ٦ بوصة",
    ],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80",
    ],
    colors: [
      { name: "Noir", nameAr: "أسود", hex: "#000000" },
      { name: "Cognac", nameAr: "كونياك", hex: "#8B4513" },
    ],
    inStock: true,
    featured: true,
    new: false,
  },
  {
    id: "2",
    name: "Diamond Eternity Ring",
    nameAr: "خاتم الأبدية الماسي",
    price: 8900,
    category: "jewelry",
    description: "Brilliant-cut diamonds set in 18k white gold. An eternal symbol of refined elegance.",
    descriptionAr: "ألماس بقطع لامع مرصع في ذهب أبيض عيار ١٨. رمز أبدي للأناقة الراقية.",
    details: [
      "18k white gold band",
      "2.5 carat total diamond weight",
      "VS1 clarity, F color",
      "Handset by master jewelers",
      "Complimentary sizing included",
    ],
    detailsAr: [
      "حلقة ذهب أبيض عيار ١٨",
      "وزن الألماس الإجمالي ٢.٥ قيراط",
      "درجة النقاء VS1، لون F",
      "ترصيع يدوي من صائغين محترفين",
      "تعديل المقاس مجاناً",
    ],
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80",
    ],
    sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8"],
    inStock: true,
    featured: true,
    new: true,
  },
  {
    id: "3",
    name: "Chronograph Excellence",
    nameAr: "ساعة كرونوغراف الامتياز",
    price: 12500,
    originalPrice: 15000,
    category: "watches",
    description: "Swiss-made automatic chronograph with sapphire crystal. Precision engineering meets timeless design.",
    descriptionAr: "كرونوغراف أوتوماتيكي سويسري الصنع بزجاج ياقوتي. هندسة دقيقة تلتقي بتصميم خالد.",
    details: [
      "Swiss automatic movement",
      "Sapphire crystal glass",
      "316L stainless steel case",
      "Water resistant to 100m",
      "5-year international warranty",
    ],
    detailsAr: [
      "حركة أوتوماتيكية سويسرية",
      "زجاج كريستال ياقوتي",
      "هيكل فولاذي مقاوم للصدأ 316L",
      "مقاوم للماء حتى ١٠٠ متر",
      "ضمان دولي لمدة ٥ سنوات",
    ],
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    ],
    inStock: true,
    featured: true,
    new: false,
  },
  {
    id: "4",
    name: "Silk Cashmere Scarf",
    nameAr: "وشاح حرير كشمير",
    price: 890,
    category: "accessories",
    description: "Luxuriously soft blend of silk and cashmere. Hand-finished with rolled edges.",
    descriptionAr: "مزيج فاخر من الحرير والكشمير بنعومة استثنائية. تشطيب يدوي بحواف ملفوفة.",
    details: [
      "70% cashmere, 30% silk",
      "Hand-rolled edges",
      "Dimensions: 70\" x 27\"",
      "Dry clean only",
      "Made in Italy",
    ],
    detailsAr: [
      "٧٠٪ كشمير، ٣٠٪ حرير",
      "حواف ملفوفة يدوياً",
      "الأبعاد: ٧٠ × ٢٧ بوصة",
      "تنظيف جاف فقط",
      "صنع في إيطاليا",
    ],
    images: [
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80",
    ],
    colors: [
      { name: "Ivory", nameAr: "عاجي", hex: "#FFFFF0" },
      { name: "Champagne", nameAr: "شامبانيا", hex: "#F7E7CE" },
      { name: "Noir", nameAr: "أسود", hex: "#000000" },
    ],
    inStock: true,
    featured: false,
    new: true,
  },
  {
    id: "5",
    name: "Tailored Wool Blazer",
    nameAr: "بليزر صوف مفصّل",
    price: 1850,
    category: "clothing",
    description: "Impeccably tailored blazer in virgin wool. The cornerstone of a refined wardrobe.",
    descriptionAr: "بليزر مفصّل بعناية من صوف بكر. حجر الزاوية لخزانة ملابس راقية.",
    details: [
      "100% virgin wool",
      "Half-canvas construction",
      "Mother of pearl buttons",
      "Dual interior pockets",
      "Made in Italy",
    ],
    detailsAr: [
      "صوف بكر ١٠٠٪",
      "بناء نصف كانفاس",
      "أزرار من عرق اللؤلؤ",
      "جيبان داخليان",
      "صنع في إيطاليا",
    ],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", nameAr: "رمادي فحمي", hex: "#36454F" },
      { name: "Navy", nameAr: "كحلي", hex: "#000080" },
    ],
    inStock: true,
    featured: true,
    new: false,
  },
  {
    id: "6",
    name: "Pearl Drop Earrings",
    nameAr: "أقراط لؤلؤ متدلية",
    price: 3200,
    category: "jewelry",
    description: "South Sea pearls suspended from delicate gold chains. Effortless sophistication.",
    descriptionAr: "لآلئ بحر الجنوب معلقة بسلاسل ذهبية رقيقة. أناقة بلا مجهود.",
    details: [
      "10mm South Sea pearls",
      "18k yellow gold chains",
      "Push-back closure",
      "Drop length: 2 inches",
      "Comes with certificate of authenticity",
    ],
    detailsAr: [
      "لآلئ بحر الجنوب ١٠ ملم",
      "سلاسل ذهب أصفر عيار ١٨",
      "إغلاق بدفع خلفي",
      "طول التدلي: ٢ بوصة",
      "مع شهادة أصالة",
    ],
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80",
    ],
    inStock: true,
    featured: false,
    new: false,
  },
  {
    id: "7",
    name: "Structured Clutch",
    nameAr: "حقيبة كلاتش منظمة",
    price: 1650,
    category: "bags",
    description: "Geometric clutch in exotic embossed leather. Statement-making evening elegance.",
    descriptionAr: "كلاتش هندسي من جلد مطبوع بنقوش فاخرة. أناقة مسائية لافتة.",
    details: [
      "Embossed calfskin leather",
      "Magnetic closure",
      "Detachable chain strap",
      "Suede interior",
      "Dimensions: 10\" W x 5\" H x 2\" D",
    ],
    detailsAr: [
      "جلد عجل بنقش بارز",
      "إغلاق مغناطيسي",
      "حزام سلسلة قابل للفك",
      "بطانة شامواه",
      "الأبعاد: ١٠ × ٥ × ٢ بوصة",
    ],
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80",
    ],
    colors: [
      { name: "Black", nameAr: "أسود", hex: "#000000" },
      { name: "Gold", nameAr: "ذهبي", hex: "#AF9164" },
    ],
    inStock: true,
    featured: false,
    new: true,
  },
  {
    id: "8",
    name: "Rose Gold Timepiece",
    nameAr: "ساعة ذهب وردي",
    price: 9800,
    category: "watches",
    description: "Elegant rose gold watch with mother of pearl dial. Feminine luxury at its finest.",
    descriptionAr: "ساعة ذهب وردي أنيقة بمينا من عرق اللؤلؤ. الرفاهية الأنثوية في أبهى صورها.",
    details: [
      "Swiss quartz movement",
      "18k rose gold plated case",
      "Mother of pearl dial",
      "Italian leather strap",
      "Water resistant to 50m",
    ],
    detailsAr: [
      "حركة كوارتز سويسرية",
      "هيكل مطلي بذهب وردي عيار ١٨",
      "مينا من عرق اللؤلؤ",
      "حزام جلد إيطالي",
      "مقاوم للماء حتى ٥٠ متراً",
    ],
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80",
      "https://images.unsplash.com/photo-1434056886845-dbd39c1cc5fe?w=800&q=80",
    ],
    inStock: true,
    featured: false,
    new: false,
  },
  {
    id: "9",
    name: "Cashmere Overcoat",
    nameAr: "معطف كشمير",
    price: 3950,
    category: "clothing",
    description: "Double-faced cashmere coat with minimal seaming. Weightless warmth for cold days.",
    descriptionAr: "معطف كشمير مزدوج الوجه بخياطة بسيطة. دفء بلا وزن للأيام الباردة.",
    details: [
      "100% double-faced cashmere",
      "Minimalist design",
      "Single-button closure",
      "Side slip pockets",
      "Made in Italy",
    ],
    detailsAr: [
      "كشمير مزدوج الوجه ١٠٠٪",
      "تصميم بسيط",
      "إغلاق بزر واحد",
      "جيوب جانبية منزلقة",
      "صنع في إيطاليا",
    ],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Camel", nameAr: "جملي", hex: "#C19A6B" },
      { name: "Black", nameAr: "أسود", hex: "#000000" },
    ],
    inStock: true,
    featured: true,
    new: false,
  },
  {
    id: "10",
    name: "Gold Chain Necklace",
    nameAr: "عقد سلسلة ذهبية",
    price: 4500,
    category: "jewelry",
    description: "Bold chain necklace in 18k gold. Contemporary luxury that commands attention.",
    descriptionAr: "عقد سلسلة جريء من ذهب عيار ١٨. رفاهية عصرية تلفت الأنظار.",
    details: [
      "18k solid gold",
      "Length: 18 inches",
      "Lobster clasp closure",
      "Weight: 42 grams",
      "Lifetime guarantee",
    ],
    detailsAr: [
      "ذهب خالص عيار ١٨",
      "الطول: ١٨ بوصة",
      "إغلاق بمشبك كركند",
      "الوزن: ٤٢ غرام",
      "ضمان مدى الحياة",
    ],
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=80",
    ],
    inStock: true,
    featured: false,
    new: true,
  },
  {
    id: "11",
    name: "Leather Belt",
    nameAr: "حزام جلد",
    price: 650,
    category: "accessories",
    description: "Hand-stitched leather belt with signature gold buckle. Essential luxury.",
    descriptionAr: "حزام جلد مخيط يدوياً بإبزيم ذهبي مميز. رفاهية أساسية.",
    details: [
      "Full-grain calfskin leather",
      "Gold-plated brass buckle",
      "Hand-stitched edges",
      "Width: 1.2 inches",
      "Made in Italy",
    ],
    detailsAr: [
      "جلد عجل كامل الحبيبات",
      "إبزيم نحاسي مطلي بالذهب",
      "حواف مخيطة يدوياً",
      "العرض: ١.٢ بوصة",
      "صنع في إيطاليا",
    ],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
      "https://images.unsplash.com/photo-1585856331426-d7a22a9a7a1b?w=800&q=80",
    ],
    sizes: ["75", "80", "85", "90", "95", "100"],
    colors: [
      { name: "Black", nameAr: "أسود", hex: "#000000" },
      { name: "Brown", nameAr: "بني", hex: "#8B4513" },
    ],
    inStock: true,
    featured: false,
    new: false,
  },
  {
    id: "12",
    name: "Sunglasses Aviator",
    nameAr: "نظارات أفياتور شمسية",
    price: 520,
    category: "accessories",
    description: "Classic aviator frames with polarized lenses. Timeless style, modern protection.",
    descriptionAr: "إطارات أفياتور كلاسيكية بعدسات مستقطبة. أسلوب خالد وحماية عصرية.",
    details: [
      "Titanium frame",
      "Polarized lenses",
      "UV400 protection",
      "Includes leather case",
      "Made in Japan",
    ],
    detailsAr: [
      "إطار تيتانيوم",
      "عدسات مستقطبة",
      "حماية UV400",
      "تشمل حافظة جلدية",
      "صنع في اليابان",
    ],
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    ],
    colors: [
      { name: "Gold/Green", nameAr: "ذهبي/أخضر", hex: "#AF9164" },
      { name: "Silver/Gray", nameAr: "فضي/رمادي", hex: "#C0C0C0" },
    ],
    inStock: true,
    featured: false,
    new: false,
  },
];

// Helper function to get featured products
export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.featured);
};

// Helper function to get new arrivals
export const getNewArrivals = (): Product[] => {
  return products.filter((product) => product.new);
};

// Helper function to get product by ID
export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

// Helper function to get products by category
export const getProductsByCategory = (category: Product["category"]): Product[] => {
  return products.filter((product) => product.category === category);
};

// Category labels for display
export const categoryLabels: Record<Product["category"], string> = {
  bags: "Bags",
  jewelry: "Jewelry",
  watches: "Watches",
  accessories: "Accessories",
  clothing: "Clothing",
};

// Price ranges for filtering
export const priceRanges = [
  { label: "Under $1,000", min: 0, max: 1000 },
  { label: "$1,000 - $3,000", min: 1000, max: 3000 },
  { label: "$3,000 - $5,000", min: 3000, max: 5000 },
  { label: "$5,000 - $10,000", min: 5000, max: 10000 },
  { label: "Over $10,000", min: 10000, max: Infinity },
];

export default products;
