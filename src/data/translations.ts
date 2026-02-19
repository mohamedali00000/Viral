/**
 * AURA Luxe - Bilingual Translations (EN / AR)
 * =============================================
 * Every UI string is defined here with { en, ar } shape.
 * Components use `t(field)` from LanguageContext.
 */

// Helper type
type Bi = { en: string; ar: string };

// ─── Brand ────────────────────────────────────────────────────────
export const brand = {
  name: { en: "AURA", ar: "أورا" } as Bi,
  title: { en: "AURA Luxe | Premium Perfume Collection", ar: "أورا لوكس | مجموعة العطور الفاخرة" } as Bi,
  tagline: { en: "Discover timeless elegance crafted for the discerning few.", ar: "اكتشف الأناقة الخالدة المصنوعة للقلة المميزة." } as Bi,
  foundedYear: 1987,
  origin: { en: "Paris", ar: "باريس" } as Bi,
  copyright: {
    en: `© ${new Date().getFullYear()} AURA Luxury Store. All rights reserved.`,
    ar: `© ${new Date().getFullYear()} متجر أورا الفاخر. جميع الحقوق محفوظة.`,
  } as Bi,
};

// ─── Navigation ───────────────────────────────────────────────────
export const navigation = {
  main: [
    { name: { en: "Home", ar: "الرئيسية" } as Bi, path: "/" },
    { name: { en: "Shop", ar: "المتجر" } as Bi, path: "/shop" },
    { name: { en: "Collections", ar: "المجموعات" } as Bi, path: "/collections" },
    { name: { en: "About", ar: "من نحن" } as Bi, path: "/about" },
  ],
};

// ─── Hero ─────────────────────────────────────────────────────────
export const heroContent = {
  label: { en: "AURA Collection 2024", ar: "مجموعة أورا ٢٠٢٤" } as Bi,
  title: { en: "The Art of Luxury", ar: "فن الرفاهية" } as Bi,
  subtitle: {
    en: "Discover timeless elegance crafted for the discerning few. Each piece a masterwork of design and precision.",
    ar: "اكتشف الأناقة الخالدة المصنوعة للقلة المميزة. كل قطعة تحفة فنية في التصميم والدقة.",
  } as Bi,
  cta: { text: { en: "Explore Collection", ar: "استكشف المجموعة" } as Bi, link: "/shop" },
  secondaryCta: { text: { en: "View Lookbook", ar: "عرض الكتالوج" } as Bi, link: "/collections" },
  backgroundImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80",
};

// ─── Home Page ────────────────────────────────────────────────────
export const homeContent = {
  brandStatement: {
    title: { en: "Where Exceptional Craftsmanship Meets Timeless Design", ar: "حيث تلتقي الحرفية الاستثنائية بالتصميم الخالد" } as Bi,
    description: {
      en: "Since 1987, AURA has been synonymous with uncompromising quality and refined aesthetics. Our artisans blend traditional techniques with contemporary vision to create pieces that transcend trends.",
      ar: "منذ عام ١٩٨٧، ارتبطت أورا بالجودة التي لا تقبل المساومة والجمال المتقن. يمزج حرفيونا بين التقنيات التقليدية والرؤية المعاصرة لإبداع قطع تتخطى الموضة.",
    } as Bi,
  },
  featuredLabel: { en: "Curated Selection", ar: "اختيارات مميزة" } as Bi,
  featuredTitle: { en: "Featured Pieces", ar: "قطع مميزة" } as Bi,
  viewAll: { en: "View All Products", ar: "عرض جميع المنتجات" } as Bi,
  newArrivalsLabel: { en: "Just In", ar: "وصل حديثاً" } as Bi,
  newArrivalsTitle: { en: "New Arrivals", ar: "أحدث المنتجات" } as Bi,
  shopNow: { en: "Shop Now", ar: "تسوق الآن" } as Bi,
  seasonalBanner: {
    label: { en: "New Season", ar: "موسم جديد" } as Bi,
    title: { en: "The Spring 2024 Collection", ar: "مجموعة ربيع ٢٠٢٤" } as Bi,
    description: {
      en: "Explore our latest collection, where modern minimalism meets timeless sophistication. Each piece is designed to elevate your everyday elegance.",
      ar: "استكشف أحدث مجموعاتنا، حيث تلتقي البساطة العصرية بالأناقة الخالدة. كل قطعة مصممة لترتقي بأناقتك اليومية.",
    } as Bi,
    cta: { text: { en: "Discover Now", ar: "اكتشف الآن" } as Bi, link: "/shop" },
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
  },
  categories: [
    {
      title: { en: "Jewelry", ar: "مجوهرات" } as Bi,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
      link: "/collections?category=jewelry",
    },
    {
      title: { en: "Watches", ar: "ساعات" } as Bi,
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80",
      link: "/collections?category=watches",
    },
    {
      title: { en: "Bags", ar: "حقائب" } as Bi,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      link: "/collections?category=bags",
    },
  ],
  testimonial: {
    quote: {
      en: "Luxury is not about the price tag. It's about the feeling of wearing something extraordinary.",
      ar: "الرفاهية ليست في السعر. إنها في شعورك بارتداء شيء استثنائي.",
    } as Bi,
    author: { en: "Isabella Laurent, Creative Director", ar: "إيزابيلا لوران، المديرة الإبداعية" } as Bi,
  },
};

// ─── About Page ───────────────────────────────────────────────────
export const aboutContent = {
  hero: {
    title: { en: "Our Story", ar: "قصتنا" } as Bi,
    subtitle: { en: "A legacy of elegance, crafted for the discerning collector", ar: "إرث من الأناقة، صُنع للذواقة المميز" } as Bi,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
  },
  story: {
    title: { en: "The AURA Legacy", ar: "إرث أورا" } as Bi,
    paragraphs: {
      en: [
        "Founded in the heart of Paris in 1987, AURA was born from a singular vision: to create luxury goods that embody the perfect marriage of timeless elegance and exceptional craftsmanship.",
        "For over three decades, we have remained true to our founding principles, working with the world's finest artisans to create pieces that are not merely accessories, but heirlooms to be treasured for generations.",
        "Each AURA creation begins with a sketch, evolves through countless hours of meticulous handwork, and culminates in a finished piece that represents the pinnacle of luxury craftsmanship.",
      ],
      ar: [
        "تأسست أورا في قلب باريس عام ١٩٨٧، ولدت من رؤية واحدة: صنع منتجات فاخرة تجسد الزواج المثالي بين الأناقة الخالدة والحرفية الاستثنائية.",
        "على مدار أكثر من ثلاثة عقود، ظللنا أوفياء لمبادئنا التأسيسية، نعمل مع أمهر الحرفيين في العالم لإبداع قطع ليست مجرد إكسسوارات، بل تحف تتوارثها الأجيال.",
        "كل إبداع من أورا يبدأ برسم تخطيطي، ويتطور عبر ساعات لا تحصى من العمل اليدوي الدقيق، ويتوج بقطعة نهائية تمثل قمة الحرفية الفاخرة.",
      ],
    },
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    yearsLabel: { en: "Years of Excellence", ar: "سنوات من التميز" } as Bi,
  },
  valuesTitle: { en: "Our Values", ar: "قيمنا" } as Bi,
  valuesSubtitle: { en: "The principles that guide everything we create", ar: "المبادئ التي توجه كل ما نبدعه" } as Bi,
  values: [
    {
      icon: "Gem" as const,
      title: { en: "Exquisite Craftsmanship", ar: "حرفية رفيعة" } as Bi,
      description: { en: "Every piece is meticulously handcrafted by master artisans using time-honored techniques passed down through generations.", ar: "كل قطعة مصنوعة يدوياً بدقة من قبل حرفيين ماهرين باستخدام تقنيات عريقة توارثتها الأجيال." } as Bi,
    },
    {
      icon: "Award" as const,
      title: { en: "Uncompromising Quality", ar: "جودة لا تقبل المساومة" } as Bi,
      description: { en: "We source only the finest materials from around the world, ensuring each product meets our exacting standards.", ar: "نختار فقط أجود المواد من حول العالم لضمان أن كل منتج يلبي معاييرنا الصارمة." } as Bi,
    },
    {
      icon: "Heart" as const,
      title: { en: "Timeless Design", ar: "تصميم خالد" } as Bi,
      description: { en: "Our designs transcend trends, creating pieces that remain elegant and relevant for years to come.", ar: "تتخطى تصاميمنا الموضة، لنبتكر قطعاً تبقى أنيقة وعصرية لسنوات قادمة." } as Bi,
    },
    {
      icon: "Globe" as const,
      title: { en: "Sustainable Luxury", ar: "رفاهية مستدامة" } as Bi,
      description: { en: "We are committed to ethical sourcing and sustainable practices, ensuring luxury with a conscience.", ar: "نلتزم بالمصادر الأخلاقية والممارسات المستدامة، لنضمن رفاهية بضمير." } as Bi,
    },
  ],
  craftsmanship: {
    title: { en: "The Art of Creation", ar: "فن الإبداع" } as Bi,
    paragraphs: {
      en: [
        "Behind every AURA piece lies countless hours of dedicated craftsmanship. Our master artisans, many of whom have honed their skills over decades, bring an unparalleled level of expertise to their work.",
        "From the initial selection of premium materials to the final quality inspection, every step of our creation process is guided by an unwavering commitment to excellence.",
        "We believe that true luxury cannot be rushed. Each piece takes time to perfect, resulting in creations that are as exceptional in their construction as they are in their beauty.",
      ],
      ar: [
        "وراء كل قطعة من أورا ساعات لا تحصى من الحرفية المتفانية. حرفيونا المهرة، الذين صقل كثيرون منهم مهاراتهم على مدى عقود، يجلبون مستوى لا مثيل له من الخبرة.",
        "من الاختيار الأولي للمواد الفاخرة إلى الفحص النهائي للجودة، كل خطوة في عملية الإبداع تسترشد بالتزام لا يتزعزع بالتميز.",
        "نؤمن بأن الرفاهية الحقيقية لا يمكن استعجالها. كل قطعة تحتاج وقتاً للكمال، مما يُنتج إبداعات استثنائية في صنعتها كما في جمالها.",
      ],
    },
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80",
  },
  cta: {
    title: { en: "Experience AURA", ar: "عِش تجربة أورا" } as Bi,
    description: { en: "Discover our collection of timeless pieces, each crafted to become a treasured part of your story.", ar: "اكتشف مجموعتنا من القطع الخالدة، كل منها صُنع ليصبح جزءاً عزيزاً من حكايتك." } as Bi,
    buttonText: { en: "Explore Collection", ar: "استكشف المجموعة" } as Bi,
    link: "/shop",
  },
};

// ─── Shop ─────────────────────────────────────────────────────────
export const shopContent = {
  title: { en: "The Shop", ar: "المتجر" } as Bi,
  description: {
    en: "Discover our curated selection of luxury pieces, each crafted with exceptional attention to detail.",
    ar: "اكتشف تشكيلتنا المختارة من القطع الفاخرة، كل منها مصنوع باهتمام استثنائي بالتفاصيل.",
  } as Bi,
  filters: { en: "Filters", ar: "التصفية" } as Bi,
  category: { en: "Category", ar: "الفئة" } as Bi,
  priceRange: { en: "Price Range", ar: "نطاق السعر" } as Bi,
  clearAll: { en: "Clear All Filters", ar: "مسح جميع الفلاتر" } as Bi,
  products: { en: "Products", ar: "منتجات" } as Bi,
  noProducts: { en: "No products match your filters.", ar: "لا توجد منتجات تطابق الفلاتر." } as Bi,
  clearFilters: { en: "Clear all filters", ar: "مسح جميع الفلاتر" } as Bi,
  sortFeatured: { en: "Featured", ar: "مميز" } as Bi,
  sortPriceLow: { en: "Price: Low to High", ar: "السعر: من الأقل" } as Bi,
  sortPriceHigh: { en: "Price: High to Low", ar: "السعر: من الأعلى" } as Bi,
  sortName: { en: "Name", ar: "الاسم" } as Bi,
};

// ─── Collections Page ─────────────────────────────────────────────
export const collectionsContent = {
  title: { en: "Our Collections", ar: "مجموعاتنا" } as Bi,
  description: {
    en: "Explore our curated collections, each telling a unique story of craftsmanship and elegance.",
    ar: "استكشف مجموعاتنا المنسقة، كل واحدة تحكي قصة فريدة من الحرفية والأناقة.",
  } as Bi,
  explore: { en: "Explore Collection", ar: "استكشف المجموعة" } as Bi,
  pieces: { en: "pieces", ar: "قطعة" } as Bi,
  allCollections: { en: "All Collections", ar: "جميع المجموعات" } as Bi,
  collectionsData: [
    {
      key: "jewelry",
      title: { en: "Fine Jewelry", ar: "مجوهرات فاخرة" } as Bi,
      description: { en: "Timeless pieces crafted from the finest precious metals and gemstones.", ar: "قطع خالدة مصنوعة من أنفس المعادن الثمينة والأحجار الكريمة." } as Bi,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
      category: "jewelry" as const,
    },
    {
      key: "watches",
      title: { en: "Luxury Timepieces", ar: "ساعات فاخرة" } as Bi,
      description: { en: "Swiss precision meets timeless design in our curated watch collection.", ar: "الدقة السويسرية تلتقي بالتصميم الخالد في مجموعتنا المنسقة من الساعات." } as Bi,
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
      category: "watches" as const,
    },
    {
      key: "bags",
      title: { en: "Designer Bags", ar: "حقائب مصممة" } as Bi,
      description: { en: "Handcrafted leather goods that blend form and function beautifully.", ar: "منتجات جلدية يدوية تمزج بين الشكل والوظيفة بجمال." } as Bi,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      category: "bags" as const,
    },
    {
      key: "clothing",
      title: { en: "Ready-to-Wear", ar: "ملابس جاهزة" } as Bi,
      description: { en: "Impeccably tailored pieces for the modern wardrobe.", ar: "قطع مفصلة بعناية لخزانة الملابس العصرية." } as Bi,
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      category: "clothing" as const,
    },
    {
      key: "accessories",
      title: { en: "Accessories", ar: "إكسسوارات" } as Bi,
      description: { en: "The finishing touches that elevate every ensemble.", ar: "اللمسات الأخيرة التي ترتقي بكل إطلالة." } as Bi,
      image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
      category: "accessories" as const,
    },
  ],
};

// ─── Category Labels (bilingual) ─────────────────────────────────
export const categoryLabels: Record<string, Bi> = {
  bags: { en: "Bags", ar: "حقائب" },
  jewelry: { en: "Jewelry", ar: "مجوهرات" },
  watches: { en: "Watches", ar: "ساعات" },
  accessories: { en: "Accessories", ar: "إكسسوارات" },
  clothing: { en: "Clothing", ar: "ملابس" },
};

// ─── Footer ───────────────────────────────────────────────────────
export const footerContent = {
  newsletter: {
    label: { en: "Newsletter", ar: "النشرة البريدية" } as Bi,
    title: { en: "Join the World of AURA", ar: "انضم إلى عالم أورا" } as Bi,
    description: {
      en: "Subscribe to receive exclusive access to new collections, private events, and curated content.",
      ar: "اشترك للحصول على وصول حصري لمجموعات جديدة وأحداث خاصة ومحتوى مميز.",
    } as Bi,
  },
  subscribeBtn: { en: "Subscribe", ar: "اشترك" } as Bi,
  thankYou: { en: "Thank You", ar: "شكراً لك" } as Bi,
  emailPlaceholder: { en: "Your email address", ar: "بريدك الإلكتروني" } as Bi,
  brandBlurb: {
    en: "Crafting timeless luxury since 1985. Each piece tells a story of exceptional craftsmanship and enduring elegance.",
    ar: "نصنع الرفاهية الخالدة منذ ١٩٨٥. كل قطعة تحكي قصة حرفية استثنائية وأناقة دائمة.",
  } as Bi,
  links: {
    shop: {
      title: { en: "Shop", ar: "المتجر" } as Bi,
      items: [
        { name: { en: "All Products", ar: "جميع المنتجات" } as Bi, path: "/shop" },
        { name: { en: "Bags", ar: "حقائب" } as Bi, path: "/shop?category=bags" },
        { name: { en: "Jewelry", ar: "مجوهرات" } as Bi, path: "/shop?category=jewelry" },
        { name: { en: "Watches", ar: "ساعات" } as Bi, path: "/shop?category=watches" },
        { name: { en: "Accessories", ar: "إكسسوارات" } as Bi, path: "/shop?category=accessories" },
      ],
    },
    collections: {
      title: { en: "Collections", ar: "المجموعات" } as Bi,
      items: [
        { name: { en: "All Collections", ar: "جميع المجموعات" } as Bi, path: "/collections" },
        { name: { en: "Fine Jewelry", ar: "مجوهرات فاخرة" } as Bi, path: "/collections?category=jewelry" },
        { name: { en: "Luxury Timepieces", ar: "ساعات فاخرة" } as Bi, path: "/collections?category=watches" },
        { name: { en: "Designer Bags", ar: "حقائب مصممة" } as Bi, path: "/collections?category=bags" },
      ],
    },
    company: {
      title: { en: "Company", ar: "الشركة" } as Bi,
      items: [
        { name: { en: "Our Story", ar: "قصتنا" } as Bi, path: "/about" },
        { name: { en: "Craftsmanship", ar: "الحرفية" } as Bi, path: "/about" },
        { name: { en: "Sustainability", ar: "الاستدامة" } as Bi, path: "/about" },
        { name: { en: "Careers", ar: "الوظائف" } as Bi, path: "/about" },
      ],
    },
    support: {
      title: { en: "Support", ar: "الدعم" } as Bi,
      items: [
        { name: { en: "Contact Us", ar: "اتصل بنا" } as Bi, path: "/about" },
        { name: { en: "Shipping & Returns", ar: "الشحن والإرجاع" } as Bi, path: "/about" },
        { name: { en: "Size Guide", ar: "دليل المقاسات" } as Bi, path: "/about" },
        { name: { en: "Care Instructions", ar: "تعليمات العناية" } as Bi, path: "/about" },
      ],
    },
  },
  social: [
    { platform: "Instagram", href: "#" },
    { platform: "Facebook", href: "#" },
    { platform: "Twitter", href: "#" },
  ],
  privacy: { en: "Privacy Policy", ar: "سياسة الخصوصية" } as Bi,
  terms: { en: "Terms of Service", ar: "شروط الخدمة" } as Bi,
};

// ─── Search ───────────────────────────────────────────────────────
export const searchContent = {
  placeholder: { en: "Search for products...", ar: "ابحث عن المنتجات..." } as Bi,
  popularLabel: { en: "Popular Searches", ar: "عمليات بحث شائعة" } as Bi,
  popularSearches: [
    { en: "Jewelry", ar: "مجوهرات" },
    { en: "Watches", ar: "ساعات" },
    { en: "Bags", ar: "حقائب" },
    { en: "Accessories", ar: "إكسسوارات" },
  ] as Bi[],
  results: { en: "Result", ar: "نتيجة" } as Bi,
  resultsPlural: { en: "Results", ar: "نتائج" } as Bi,
  noResults: { en: "No products found for", ar: "لم يتم العثور على منتجات لـ" } as Bi,
  browseAll: { en: "Browse all products", ar: "تصفح جميع المنتجات" } as Bi,
  viewAllResults: { en: "View all results", ar: "عرض جميع النتائج" } as Bi,
};

// ─── Cart ─────────────────────────────────────────────────────────
export const cartContent = {
  title: { en: "Shopping Bag", ar: "حقيبة التسوق" } as Bi,
  item: { en: "item", ar: "عنصر" } as Bi,
  items: { en: "items", ar: "عناصر" } as Bi,
  empty: { en: "Your bag is empty", ar: "حقيبتك فارغة" } as Bi,
  emptyDesc: { en: "Discover our curated collection of luxury pieces.", ar: "اكتشف مجموعتنا المختارة من القطع الفاخرة." } as Bi,
  continueShopping: { en: "Continue Shopping", ar: "متابعة التسوق" } as Bi,
  subtotal: { en: "Subtotal", ar: "المجموع الفرعي" } as Bi,
  shippingNote: { en: "Shipping and taxes calculated at checkout", ar: "يتم حساب الشحن والضرائب عند الدفع" } as Bi,
  checkout: { en: "Proceed to Checkout", ar: "المتابعة للدفع" } as Bi,
  addToBag: { en: "Add to Bag", ar: "أضف للحقيبة" } as Bi,
  addedToBag: { en: "Added to Bag", ar: "أُضيف للحقيبة" } as Bi,
  size: { en: "Size", ar: "المقاس" } as Bi,
  color: { en: "Color", ar: "اللون" } as Bi,
};

// ─── Product Details ──────────────────────────────────────────────
export const productDetailsContent = {
  notFound: { en: "Product Not Found", ar: "المنتج غير موجود" } as Bi,
  notFoundDesc: { en: "The product you're looking for doesn't exist.", ar: "المنتج الذي تبحث عنه غير موجود." } as Bi,
  backToShop: { en: "Back to Shop", ar: "العودة للمتجر" } as Bi,
  home: { en: "Home", ar: "الرئيسية" } as Bi,
  shop: { en: "Shop", ar: "المتجر" } as Bi,
  addToBag: { en: "Add to Bag", ar: "أضف للحقيبة" } as Bi,
  addedToBag: { en: "Added to Bag", ar: "أُضيف للحقيبة" } as Bi,
  outOfStock: { en: "Out of Stock", ar: "نفد المخزون" } as Bi,
  freeShipping: { en: "Free Shipping", ar: "شحن مجاني" } as Bi,
  returns: { en: "30-Day Returns", ar: "إرجاع خلال ٣٠ يوماً" } as Bi,
  warranty: { en: "2-Year Warranty", ar: "ضمان سنتين" } as Bi,
  productDetails: { en: "Product Details", ar: "تفاصيل المنتج" } as Bi,
  youMayLike: { en: "You May Also Like", ar: "قد يعجبك أيضاً" } as Bi,
  new: { en: "New", ar: "جديد" } as Bi,
  sale: { en: "Sale", ar: "تخفيض" } as Bi,
};

// ─── Checkout ─────────────────────────────────────────────────────
export const checkoutContent = {
  title: { en: "Checkout", ar: "الدفع" } as Bi,
  emptyBag: { en: "Your Bag is Empty", ar: "حقيبتك فارغة" } as Bi,
  emptyDesc: { en: "Add some items to your bag before checking out.", ar: "أضف بعض المنتجات لحقيبتك قبل المتابعة." } as Bi,
  continueShopping: { en: "Continue Shopping", ar: "متابعة التسوق" } as Bi,
  contact: { en: "Contact Information", ar: "معلومات التواصل" } as Bi,
  email: { en: "Email address", ar: "البريد الإلكتروني" } as Bi,
  phone: { en: "Phone number", ar: "رقم الهاتف" } as Bi,
  shipping: { en: "Shipping Address", ar: "عنوان الشحن" } as Bi,
  firstName: { en: "First name", ar: "الاسم الأول" } as Bi,
  lastName: { en: "Last name", ar: "اسم العائلة" } as Bi,
  address: { en: "Address", ar: "العنوان" } as Bi,
  apartment: { en: "Apartment, suite, etc. (optional)", ar: "شقة، جناح، إلخ (اختياري)" } as Bi,
  city: { en: "City", ar: "المدينة" } as Bi,
  postalCode: { en: "Postal code", ar: "الرمز البريدي" } as Bi,
  country: { en: "Country", ar: "الدولة" } as Bi,
  payment: { en: "Payment", ar: "الدفع" } as Bi,
  cardNumber: { en: "Card number", ar: "رقم البطاقة" } as Bi,
  cardName: { en: "Name on card", ar: "الاسم على البطاقة" } as Bi,
  expiry: { en: "MM / YY", ar: "شهر / سنة" } as Bi,
  cvv: { en: "CVV", ar: "CVV" } as Bi,
  completeOrder: { en: "Complete Order", ar: "إتمام الطلب" } as Bi,
  processing: { en: "Processing...", ar: "جاري المعالجة..." } as Bi,
  securePayment: { en: "Your payment information is secure and encrypted", ar: "معلومات الدفع الخاصة بك آمنة ومشفرة" } as Bi,
  orderSummary: { en: "Order Summary", ar: "ملخص الطلب" } as Bi,
  subtotal: { en: "Subtotal", ar: "المجموع الفرعي" } as Bi,
  shippingCost: { en: "Shipping", ar: "الشحن" } as Bi,
  complimentary: { en: "Complimentary", ar: "مجاني" } as Bi,
  estimatedTax: { en: "Estimated Tax", ar: "الضريبة المقدرة" } as Bi,
  total: { en: "Total", ar: "الإجمالي" } as Bi,
  giftWrap: { en: "Include luxury gift wrapping (+$15)", ar: "تغليف هدايا فاخر (+١٥$)" } as Bi,
  freeShippingNote: { en: "more for complimentary shipping", ar: "إضافية للشحن المجاني" } as Bi,
  orderSuccess: { en: "Order placed successfully!", ar: "تم تقديم الطلب بنجاح!" } as Bi,
};

// ─── Common ───────────────────────────────────────────────────────
export const common = {
  new: { en: "New", ar: "جديد" } as Bi,
  sale: { en: "Sale", ar: "تخفيض" } as Bi,
  lightMode: { en: "Light", ar: "فاتح" } as Bi,
  darkMode: { en: "Dark", ar: "داكن" } as Bi,
  comingSoon: { en: "Premium Collection Coming Soon", ar: "المجموعة الفاخرة قادمة قريباً" } as Bi,
  comingSoonDesc: {
    en: "We're curating an extraordinary selection of luxury pieces. Stay tuned for our exclusive launch.",
    ar: "نحن ننسق مجموعة استثنائية من القطع الفاخرة. ترقبوا إطلاقنا الحصري.",
  } as Bi,
  loadingProducts: { en: "Loading collection...", ar: "جاري تحميل المجموعة..." } as Bi,
};
