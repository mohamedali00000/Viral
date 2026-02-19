/**
 * AURA Luxury Store - Cart Drawer (Bilingual)
 */

import { Fragment } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { cartContent } from "@/data/translations";

const CartDrawer = () => {
  const { items, isOpen, closeCart, subtotal, updateQuantity, removeItem } = useCart();
  const { t, lang } = useLanguage();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(price);

  const getProductName = (product: { name: string; nameAr: string }) => lang === "ar" ? product.nameAr : product.name;

  return (
    <AnimatePresence>
      {isOpen && (
        <Fragment>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={closeCart} className="fixed inset-0 bg-black/50 z-50" />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed end-0 top-0 bottom-0 w-full max-w-md glass bg-background/90 z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="text-lg font-serif">{t(cartContent.title)}</h2>
                <span className="text-muted-foreground">
                  ({items.length} {items.length === 1 ? t(cartContent.item) : t(cartContent.items)})
                </span>
              </div>
              <button onClick={closeCart} className="p-2 hover:bg-secondary rounded transition-colors" aria-label="Close cart">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
                  <h3 className="text-xl font-serif mb-2">{t(cartContent.empty)}</h3>
                  <p className="text-muted-foreground mb-6">{t(cartContent.emptyDesc)}</p>
                  <Link to="/shop" onClick={closeCart} className="btn-luxury-primary">{t(cartContent.continueShopping)}</Link>
                </div>
              ) : (
                <div className="space-y-6">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.div key={item.product.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }} className="flex gap-4 pb-6 border-b border-border">
                        <Link to={`/product/${item.product.id}`} onClick={closeCart} className="w-24 h-32 flex-shrink-0 bg-secondary">
                          <img src={item.product.images[0]} alt={getProductName(item.product)} className="w-full h-full object-cover" />
                        </Link>
                        <div className="flex-1 flex flex-col">
                          <div className="flex justify-between">
                            <div>
                              <Link to={`/product/${item.product.id}`} onClick={closeCart} className="font-serif hover:text-accent transition-colors">{getProductName(item.product)}</Link>
                              <p className="text-sm text-muted-foreground mt-1">
                                {item.selectedSize && `${t(cartContent.size)}: ${item.selectedSize}`}
                                {item.selectedSize && item.selectedColor && " | "}
                                {item.selectedColor && `${t(cartContent.color)}: ${item.selectedColor}`}
                              </p>
                            </div>
                            <button onClick={() => removeItem(item.product.id)} className="p-1 text-muted-foreground hover:text-destructive transition-colors" aria-label="Remove item">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center border border-border">
                              <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-2 hover:bg-secondary transition-colors"><Minus className="w-4 h-4" /></button>
                              <span className="px-4 text-sm">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-2 hover:bg-secondary transition-colors"><Plus className="w-4 h-4" /></button>
                            </div>
                            <span className="font-medium">{formatPrice(item.product.price * item.quantity)}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">{t(cartContent.subtotal)}</span>
                  <span className="text-xl font-serif">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t(cartContent.shippingNote)}</p>
                <Link to="/checkout" onClick={closeCart} className="w-full btn-luxury-primary flex items-center justify-center gap-2">
                  {t(cartContent.checkout)}
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </Link>
                <button onClick={closeCart} className="w-full btn-luxury-outline">{t(cartContent.continueShopping)}</button>
              </div>
            )}
          </motion.div>
        </Fragment>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
