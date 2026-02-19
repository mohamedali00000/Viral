/**
 * AURA Luxury Store - Checkout Page (Bilingual)
 */

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, Lock, CreditCard, Truck, Gift } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { checkoutContent, cartContent } from "@/data/translations";

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    email: "", firstName: "", lastName: "", address: "", apartment: "",
    city: "", country: "", postalCode: "", phone: "",
    cardNumber: "", expiryDate: "", cvv: "", cardName: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(price);

  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const getProductName = (product: { name: string; nameAr: string }) => lang === "ar" ? product.nameAr : product.name;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    clearCart();
    toast.success(t(checkoutContent.orderSuccess));
    navigate("/");
    setIsProcessing(false);
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen pt-24 md:pt-32">
        <div className="luxury-container py-20 text-center">
          <h1 className="text-3xl md:text-4xl font-serif mb-6">{t(checkoutContent.emptyBag)}</h1>
          <p className="text-muted-foreground mb-8">{t(checkoutContent.emptyDesc)}</p>
          <Link to="/shop" className="inline-block bg-foreground text-background px-10 py-4 text-sm tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-colors duration-300">
            {t(checkoutContent.continueShopping)}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 md:pt-32 pb-20">
      <div className="luxury-container">
        <Link to="/shop" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ChevronLeft className="w-4 h-4 me-2 rtl:rotate-180" />
          <span className="text-sm tracking-wide">{t(checkoutContent.continueShopping)}</span>
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl md:text-4xl font-serif mb-8 tracking-wide">{t(checkoutContent.title)}</h1>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <h2 className="text-lg font-serif mb-4">{t(checkoutContent.contact)}</h2>
                <div className="space-y-4">
                  <Input type="email" name="email" placeholder={t(checkoutContent.email)} value={formData.email} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                  <Input type="tel" name="phone" placeholder={t(checkoutContent.phone)} value={formData.phone} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                </div>
              </div>

              <div>
                <h2 className="text-lg font-serif mb-4 flex items-center gap-2"><Truck className="w-5 h-5" />{t(checkoutContent.shipping)}</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input type="text" name="firstName" placeholder={t(checkoutContent.firstName)} value={formData.firstName} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                    <Input type="text" name="lastName" placeholder={t(checkoutContent.lastName)} value={formData.lastName} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                  </div>
                  <Input type="text" name="address" placeholder={t(checkoutContent.address)} value={formData.address} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                  <Input type="text" name="apartment" placeholder={t(checkoutContent.apartment)} value={formData.apartment} onChange={handleInputChange} className="bg-transparent border-border focus:border-accent" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input type="text" name="city" placeholder={t(checkoutContent.city)} value={formData.city} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                    <Input type="text" name="postalCode" placeholder={t(checkoutContent.postalCode)} value={formData.postalCode} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                  </div>
                  <Input type="text" name="country" placeholder={t(checkoutContent.country)} value={formData.country} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                </div>
              </div>

              <div>
                <h2 className="text-lg font-serif mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5" />{t(checkoutContent.payment)}</h2>
                <div className="space-y-4">
                  <Input type="text" name="cardNumber" placeholder={t(checkoutContent.cardNumber)} value={formData.cardNumber} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                  <Input type="text" name="cardName" placeholder={t(checkoutContent.cardName)} value={formData.cardName} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input type="text" name="expiryDate" placeholder={t(checkoutContent.expiry)} value={formData.expiryDate} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                    <Input type="text" name="cvv" placeholder={t(checkoutContent.cvv)} value={formData.cvv} onChange={handleInputChange} required className="bg-transparent border-border focus:border-accent" />
                  </div>
                </div>
              </div>

              <Button type="submit" disabled={isProcessing} className="w-full bg-foreground text-background hover:bg-accent hover:text-accent-foreground py-6 text-sm tracking-widest uppercase transition-colors duration-300">
                {isProcessing ? t(checkoutContent.processing) : (
                  <><Lock className="w-4 h-4 me-2" />{t(checkoutContent.completeOrder)} • {formatPrice(total)}</>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center">{t(checkoutContent.securePayment)}</p>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="lg:sticky lg:top-32 h-fit">
            <div className="bg-muted p-8">
              <h2 className="text-lg font-serif mb-6">{t(checkoutContent.orderSummary)}</h2>
              <div className="space-y-6 mb-8">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <div className="relative w-20 h-20 bg-background">
                      <img src={item.product.images[0]} alt={getProductName(item.product)} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -end-2 w-5 h-5 bg-foreground text-background text-xs flex items-center justify-center">{item.quantity}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium">{getProductName(item.product)}</h3>
                      {item.selectedSize && <p className="text-xs text-muted-foreground">{t(cartContent.size)}: {item.selectedSize}</p>}
                      {item.selectedColor && <p className="text-xs text-muted-foreground">{t(cartContent.color)}: {item.selectedColor}</p>}
                    </div>
                    <span className="text-sm">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-6 mb-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 accent-accent" />
                  <Gift className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">{t(checkoutContent.giftWrap)}</span>
                </label>
              </div>

              <div className="border-t border-border pt-6 space-y-3">
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t(checkoutContent.subtotal)}</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t(checkoutContent.shippingCost)}</span><span>{shipping === 0 ? t(checkoutContent.complimentary) : formatPrice(shipping)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">{t(checkoutContent.estimatedTax)}</span><span>{formatPrice(tax)}</span></div>
                <div className="flex justify-between text-lg font-serif pt-3 border-t border-border"><span>{t(checkoutContent.total)}</span><span>{formatPrice(total)}</span></div>
              </div>

              {subtotal < 500 && (
                <p className="text-xs text-muted-foreground mt-6 text-center">
                  {formatPrice(500 - subtotal)} {t(checkoutContent.freeShippingNote)}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
