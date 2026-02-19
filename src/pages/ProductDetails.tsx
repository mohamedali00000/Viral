/**
 * AURA Luxury Store - Product Details Page (Bilingual)
 */

import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, Check, Truck, RefreshCw, Shield } from "lucide-react";
import { getProductById, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { productDetailsContent, categoryLabels, cartContent } from "@/data/translations";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const { t, lang } = useLanguage();

  const product = getProductById(id || "");

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.colors?.[0]?.name);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <main className="pt-24 md:pt-28">
        <div className="luxury-container section-padding text-center">
          <h1 className="text-3xl font-serif">{t(productDetailsContent.notFound)}</h1>
          <p className="mt-4 text-muted-foreground">{t(productDetailsContent.notFoundDesc)}</p>
          <Link to="/shop" className="mt-8 inline-block btn-luxury-primary">{t(productDetailsContent.backToShop)}</Link>
        </div>
      </main>
    );
  }

  const productName = lang === "ar" ? product.nameAr : product.name;
  const productDescription = lang === "ar" ? product.descriptionAr : product.description;
  const productDetails = lang === "ar" ? product.detailsAr : product.details;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(price);

  const nextImage = () => setCurrentImageIndex((prev) => prev === product.images.length - 1 ? 0 : prev + 1);
  const prevImage = () => setCurrentImageIndex((prev) => prev === 0 ? product.images.length - 1 : prev - 1);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const getColorName = (color: { name: string; nameAr: string }) => lang === "ar" ? color.nameAr : color.name;
  const selectedColorDisplay = product.colors?.find((c) => c.name === selectedColor);

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <main className="pt-24 md:pt-28">
      {/* Breadcrumb */}
      <nav className="luxury-container py-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">{t(productDetailsContent.home)}</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-foreground transition-colors">{t(productDetailsContent.shop)}</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-foreground transition-colors">{t(categoryLabels[product.category])}</Link>
          <span>/</span>
          <span className="text-foreground">{productName}</span>
        </div>
      </nav>

      <section className="luxury-container pb-16 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <div className="relative">
            <div className="relative aspect-[3/4] bg-secondary overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img key={currentImageIndex} src={product.images[currentImageIndex]} alt={productName}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="w-full h-full object-cover" />
              </AnimatePresence>
              {product.images.length > 1 && (
                <>
                  <button onClick={prevImage} className="absolute start-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 flex items-center justify-center hover:bg-background transition-colors"><ChevronLeft className="w-5 h-5 rtl:rotate-180" /></button>
                  <button onClick={nextImage} className="absolute end-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 flex items-center justify-center hover:bg-background transition-colors"><ChevronRight className="w-5 h-5 rtl:rotate-180" /></button>
                </>
              )}
              <div className="absolute top-4 start-4 flex flex-col gap-2">
                {product.new && <span className="px-3 py-1 bg-accent text-accent-foreground text-xs tracking-widest uppercase">{t(productDetailsContent.new)}</span>}
                {product.originalPrice && <span className="px-3 py-1 bg-primary text-primary-foreground text-xs tracking-widest uppercase">{t(productDetailsContent.sale)}</span>}
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="mt-4 flex gap-4">
                {product.images.map((image, index) => (
                  <button key={index} onClick={() => setCurrentImageIndex(index)}
                    className={`w-20 h-24 flex-shrink-0 overflow-hidden transition-opacity ${currentImageIndex === index ? "ring-2 ring-primary" : "opacity-60 hover:opacity-100"}`}>
                    <img src={image} alt={`${productName} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:py-8">
            <span className="text-sm text-muted-foreground tracking-wider uppercase">{t(categoryLabels[product.category])}</span>
            <h1 className="mt-2 text-3xl md:text-4xl font-serif">{productName}</h1>
            <div className="mt-4 flex items-center gap-4">
              <span className="text-2xl">{formatPrice(product.price)}</span>
              {product.originalPrice && <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>}
            </div>
            <p className="mt-6 text-muted-foreground leading-relaxed">{productDescription}</p>

            {product.colors && product.colors.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm tracking-wider uppercase mb-4">{t(cartContent.color)}: <span className="font-medium">{selectedColorDisplay ? getColorName(selectedColorDisplay) : selectedColor}</span></h3>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button key={color.name} onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full transition-all ${selectedColor === color.name ? "ring-2 ring-offset-2 ring-primary" : ""}`}
                      style={{ backgroundColor: color.hex }} title={getColorName(color)} />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm tracking-wider uppercase mb-4">{t(cartContent.size)}: <span className="font-medium">{selectedSize}</span></h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)}
                      className={`min-w-[3rem] px-4 py-2 border transition-colors ${selectedSize === size ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border border-border">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-3 hover:bg-secondary transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="px-6 text-center min-w-[3rem]">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="p-3 hover:bg-secondary transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <button onClick={handleAddToCart} disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 px-8 py-4 text-sm tracking-widest uppercase transition-all ${product.inStock ? "bg-primary text-primary-foreground hover:bg-accent" : "bg-muted text-muted-foreground cursor-not-allowed"}`}>
                {addedToCart ? <><Check className="w-4 h-4" />{t(productDetailsContent.addedToBag)}</> : product.inStock ? t(productDetailsContent.addToBag) : t(productDetailsContent.outOfStock)}
              </button>
              <button onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-4 border transition-colors ${isWishlisted ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent"}`}>
                <Heart className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2"><Truck className="w-5 h-5 text-accent" /><span className="text-xs text-muted-foreground">{t(productDetailsContent.freeShipping)}</span></div>
                <div className="flex flex-col items-center gap-2"><RefreshCw className="w-5 h-5 text-accent" /><span className="text-xs text-muted-foreground">{t(productDetailsContent.returns)}</span></div>
                <div className="flex flex-col items-center gap-2"><Shield className="w-5 h-5 text-accent" /><span className="text-xs text-muted-foreground">{t(productDetailsContent.warranty)}</span></div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="text-sm tracking-wider uppercase mb-4">{t(productDetailsContent.productDetails)}</h3>
              <ul className="space-y-2">
                {productDetails.map((detail, index) => (
                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                    <span className="w-1 h-1 mt-2 bg-accent rounded-full flex-shrink-0" />{detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="bg-secondary section-padding">
          <div className="luxury-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif">{t(productDetailsContent.youMayLike)}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {relatedProducts.map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetails;
