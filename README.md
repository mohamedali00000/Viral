# AURA Luxury Store

A premium, minimalist e-commerce theme built with React, TypeScript, and Tailwind CSS. Designed for luxury brands seeking Apple-style aesthetics and exceptional user experience.

## ✨ Features

- **Cinematic Hero Section** - Full-screen hero with animated text and smooth transitions
- **Product Catalog** - Grid layout with real-time filtering by category and price
- **Product Details** - Professional gallery with size/color selectors
- **Global Shopping Cart** - Slide-out drawer accessible from anywhere
- **Fully Responsive** - Perfect on iPhone, iPad, and Desktop
- **Smooth Animations** - Powered by Framer Motion

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd aura-luxury-store

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx       # Navigation with cart indicator
│   ├── Footer.tsx       # Newsletter & links
│   ├── Hero.tsx         # Cinematic hero section
│   ├── ProductCard.tsx  # Product display card
│   └── CartDrawer.tsx   # Slide-out shopping cart
├── pages/               # Page components
│   ├── HomePage.tsx     # Landing page
│   ├── Shop.tsx         # Product catalog with filters
│   └── ProductDetails.tsx # Individual product page
├── data/                # Data layer
│   └── products.ts      # Product catalog data
├── context/             # React Context providers
│   └── CartContext.tsx  # Global cart state
└── index.css            # Global styles & design tokens
```

## 🎨 Customization

### Colors

Edit `src/index.css` to modify the color palette:

```css
:root {
  --primary: 0 0% 0%;           /* Black */
  --accent: 37 30% 54%;         /* Muted Gold */
  --background: 0 0% 100%;      /* White */
}
```

### Typography

Fonts are configured in `tailwind.config.ts`:

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Products

Add or modify products in `src/data/products.ts`:

```typescript
{
  id: "unique-id",
  name: "Product Name",
  price: 1999,
  category: "bags", // bags | jewelry | watches | accessories | clothing
  description: "Product description...",
  images: ["image-url-1.jpg", "image-url-2.jpg"],
  sizes: ["S", "M", "L"],
  colors: [{ name: "Black", hex: "#000000" }],
  inStock: true,
  featured: true,
  new: false,
}
```

## 🛠 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Lucide React** - Icons

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 📄 License

MIT License - feel free to use for personal or commercial projects.

---

Built with ❤️ by AURA
