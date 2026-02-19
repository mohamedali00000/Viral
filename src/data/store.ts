/**
 * AURA Luxe - Centralized Store Configuration
 * ============================================
 * This is the SINGLE SOURCE OF TRUTH for all store content.
 * To customize the store, edit the values below.
 * Product data is in ./products.ts
 *
 * THEMING: Colors are controlled via CSS variables in src/index.css.
 * To rebrand, change --accent and --primary in index.css (see comments there).
 */

// ─── Brand Identity ──────────────────────────────────────────────
export const brand = {
  /** Store name displayed in header, footer, and meta tags */
  name: "AURA",
  /** Full brand title for SEO and page titles */
  title: "AURA Luxe | Premium Perfume Collection",
  /** Tagline shown in meta description and marketing */
  tagline: "Discover timeless elegance crafted for the discerning few.",
  /** Year the brand was founded */
  foundedYear: 1987,
  /** Brand origin city */
  origin: "Paris",
  /** Copyright line */
  copyright: `© ${new Date().getFullYear()} AURA Luxury Store. All rights reserved.`,
};

// ─── Navigation Links ────────────────────────────────────────────
export const navigation = {
  /** Main header navigation */
  main: [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Collections", path: "/shop?category=jewelry" },
    { name: "About", path: "/about" },
  ],
};

// ─── Hero Section Content ────────────────────────────────────────
export const heroContent = {
  /** Label above the main title */
  label: "AURA Collection 2024",
  /** Main hero headline */
  title: "The Art of Luxury",
  /** Hero subtitle / description */
  subtitle:
    "Discover timeless elegance crafted for the discerning few. Each piece a masterwork of design and precision.",
  /** Primary CTA button */
  cta: { text: "Explore Collection", link: "/shop" },
  /** Secondary CTA button (set to null to hide) */
  secondaryCta: { text: "View Lookbook", link: "/shop?category=clothing" },
  /** Hero background image URL */
  backgroundImage:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80",
};

// ─── Home Page Sections ──────────────────────────────────────────
export const homeContent = {
  /** Brand statement section */
  brandStatement: {
    title: "Where Exceptional Craftsmanship Meets Timeless Design",
    description:
      "Since 1987, AURA has been synonymous with uncompromising quality and refined aesthetics. Our artisans blend traditional techniques with contemporary vision to create pieces that transcend trends.",
  },
  /** Split banner / seasonal promo */
  seasonalBanner: {
    label: "New Season",
    title: "The Spring 2024 Collection",
    description:
      "Explore our latest collection, where modern minimalism meets timeless sophistication. Each piece is designed to elevate your everyday elegance.",
    cta: { text: "Discover Now", link: "/shop" },
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
  },
  /** Category banners shown on home page */
  categories: [
    {
      title: "Jewelry",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
      link: "/shop?category=jewelry",
    },
    {
      title: "Watches",
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80",
      link: "/shop?category=watches",
    },
    {
      title: "Bags",
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      link: "/shop?category=bags",
    },
  ],
  /** Testimonial quote */
  testimonial: {
    quote:
      "Luxury is not about the price tag. It's about the feeling of wearing something extraordinary.",
    author: "Isabella Laurent, Creative Director",
  },
};

// ─── About Page Content ──────────────────────────────────────────
export const aboutContent = {
  /** Hero section */
  hero: {
    title: "Our Story",
    subtitle: "A legacy of elegance, crafted for the discerning collector",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
  },
  /** Brand story paragraphs */
  story: {
    title: "The AURA Legacy",
    paragraphs: [
      "Founded in the heart of Paris in 1987, AURA was born from a singular vision: to create luxury goods that embody the perfect marriage of timeless elegance and exceptional craftsmanship.",
      "For over three decades, we have remained true to our founding principles, working with the world's finest artisans to create pieces that are not merely accessories, but heirlooms to be treasured for generations.",
      "Each AURA creation begins with a sketch, evolves through countless hours of meticulous handwork, and culminates in a finished piece that represents the pinnacle of luxury craftsmanship.",
    ],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    yearsLabel: "Years of Excellence",
  },
  /** Brand values */
  values: [
    {
      icon: "Gem" as const,
      title: "Exquisite Craftsmanship",
      description:
        "Every piece is meticulously handcrafted by master artisans using time-honored techniques passed down through generations.",
    },
    {
      icon: "Award" as const,
      title: "Uncompromising Quality",
      description:
        "We source only the finest materials from around the world, ensuring each product meets our exacting standards.",
    },
    {
      icon: "Heart" as const,
      title: "Timeless Design",
      description:
        "Our designs transcend trends, creating pieces that remain elegant and relevant for years to come.",
    },
    {
      icon: "Globe" as const,
      title: "Sustainable Luxury",
      description:
        "We are committed to ethical sourcing and sustainable practices, ensuring luxury with a conscience.",
    },
  ],
  /** Craftsmanship section */
  craftsmanship: {
    title: "The Art of Creation",
    paragraphs: [
      "Behind every AURA piece lies countless hours of dedicated craftsmanship. Our master artisans, many of whom have honed their skills over decades, bring an unparalleled level of expertise to their work.",
      "From the initial selection of premium materials to the final quality inspection, every step of our creation process is guided by an unwavering commitment to excellence.",
      "We believe that true luxury cannot be rushed. Each piece takes time to perfect, resulting in creations that are as exceptional in their construction as they are in their beauty.",
    ],
    image:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80",
  },
  /** CTA section at bottom */
  cta: {
    title: "Experience AURA",
    description:
      "Discover our collection of timeless pieces, each crafted to become a treasured part of your story.",
    buttonText: "Explore Collection",
    link: "/shop",
  },
};

// ─── Shop Page Content ───────────────────────────────────────────
export const shopContent = {
  title: "The Collection",
  description:
    "Discover our curated selection of luxury pieces, each crafted with exceptional attention to detail.",
};

// ─── Footer Content ──────────────────────────────────────────────
export const footerContent = {
  /** Newsletter section */
  newsletter: {
    label: "Newsletter",
    title: "Join the World of AURA",
    description:
      "Subscribe to receive exclusive access to new collections, private events, and curated content.",
  },
  /** Brand blurb in footer */
  brandBlurb:
    "Crafting timeless luxury since 1985. Each piece tells a story of exceptional craftsmanship and enduring elegance.",
  /** Footer link columns */
  links: {
    shop: [
      { name: "All Products", path: "/shop" },
      { name: "Bags", path: "/shop?category=bags" },
      { name: "Jewelry", path: "/shop?category=jewelry" },
      { name: "Watches", path: "/shop?category=watches" },
      { name: "Accessories", path: "/shop?category=accessories" },
    ],
    company: [
      { name: "Our Story", path: "/about" },
      { name: "Craftsmanship", path: "/about" },
      { name: "Sustainability", path: "/about" },
      { name: "Careers", path: "/about" },
    ],
    support: [
      { name: "Contact Us", path: "/contact" },
      { name: "Shipping & Returns", path: "/shipping" },
      { name: "Size Guide", path: "/size-guide" },
      { name: "Care Instructions", path: "/care" },
    ],
  },
  /** Social media links */
  social: [
    { platform: "Instagram", href: "#" },
    { platform: "Facebook", href: "#" },
    { platform: "Twitter", href: "#" },
  ],
};

// ─── Search Overlay ──────────────────────────────────────────────
export const searchContent = {
  placeholder: "Search for products...",
  popularSearches: ["Jewelry", "Watches", "Bags", "Accessories"],
};
