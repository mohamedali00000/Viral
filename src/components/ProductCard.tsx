/**
 * AURA Luxury Store - Product Card Component (Bilingual)
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, Eye } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { cartContent, common, categoryLabels } from "@/data/translations";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { addItem } = useCart();
  const { t, lang } = useLanguage();

  const productName = lang === "ar" ? product.nameAr : product.name;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(price);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1, product.sizes?.[0], product.colors?.[0]?.name);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setCurrentImageIndex(0); }}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden bg-secondary aspect-product glass-card">
          <motion.img
            src={product.images[currentImageIndex]}
            alt={productName}
            className="w-full h-full object-cover"
            initial={false}
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.7 }}
          />

          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {product.images.map((_, idx) => (
                <button key={idx} onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCurrentImageIndex(idx); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${currentImageIndex === idx ? "bg-white w-4" : "bg-white/50"}`} />
              ))}
            </div>
          )}

          <div className="absolute top-3 sm:top-4 start-3 sm:start-4 flex flex-col gap-2">
            {product.new && <span className="px-2 sm:px-3 py-1 bg-accent text-accent-foreground text-[10px] sm:text-xs tracking-widest uppercase">{t(common.new)}</span>}
            {product.originalPrice && <span className="px-2 sm:px-3 py-1 bg-primary text-primary-foreground text-[10px] sm:text-xs tracking-widest uppercase">{t(common.sale)}</span>}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-4 start-3 sm:start-4 end-3 sm:end-4 flex gap-2"
          >
            <button onClick={handleAddToCart} className="flex-1 flex items-center justify-center gap-2 py-2.5 sm:py-3 glass bg-primary/80 text-primary-foreground text-xs sm:text-sm tracking-wider uppercase transition-colors hover:bg-accent">
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              {t(cartContent.addToBag)}
            </button>
            <button onClick={handleWishlist} className={`p-2.5 sm:p-3 transition-colors ${isWishlisted ? "bg-accent text-accent-foreground" : "glass hover:bg-accent hover:text-accent-foreground"}`}>
              <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            <Link to={`/product/${product.id}`} onClick={(e) => e.stopPropagation()} className="p-2.5 sm:p-3 glass hover:bg-accent hover:text-accent-foreground transition-colors">
              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="mt-4 space-y-2">
          <span className="text-xs text-muted-foreground tracking-wider uppercase">{t(categoryLabels[product.category])}</span>
          <h3 className="text-lg font-serif group-hover:text-accent transition-colors duration-300">{productName}</h3>
          <div className="flex items-center gap-3">
            <span className="text-lg font-medium">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>}
          </div>
          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-2 pt-1">
              {product.colors.map((color) => (
                <span key={color.name} className="w-4 h-4 rounded-full border border-border" style={{ backgroundColor: color.hex }} title={lang === "ar" ? color.nameAr : color.name} />
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  );
};

export default ProductCard;
