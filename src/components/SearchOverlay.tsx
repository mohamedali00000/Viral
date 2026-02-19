/**
 * AURA Luxury Store - Search Overlay (Bilingual)
 * Searches both English and Arabic product names/descriptions
 */

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, ArrowRight } from "lucide-react";
import { products, Product } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { searchContent, categoryLabels } from "@/data/translations";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const { t, lang } = useLanguage();

  useEffect(() => { if (isOpen && inputRef.current) setTimeout(() => inputRef.current?.focus(), 100); }, [isOpen]);
  useEffect(() => { if (!isOpen) { setQuery(""); setResults([]); } }, [isOpen]);
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (query.trim().length > 0) {
      const q = query.toLowerCase();
      setResults(
        products.filter((p) => {
          // Search both English and Arabic fields
          const nameEn = p.name.toLowerCase();
          const nameAr = p.nameAr;
          const descEn = p.description.toLowerCase();
          const descAr = p.descriptionAr;
          const catEn = p.category.toLowerCase();
          const catLabel = categoryLabels[p.category];
          const catAr = catLabel ? catLabel.ar : "";

          return (
            nameEn.includes(q) ||
            nameAr.includes(q) ||
            descEn.includes(q) ||
            descAr.includes(q) ||
            catEn.includes(q) ||
            catAr.includes(q)
          );
        }).slice(0, 6)
      );
    } else {
      setResults([]);
    }
  }, [query]);

  const formatPrice = (price: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(price);

  const getProductName = (p: Product) => lang === "ar" ? p.nameAr : p.name;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-[100] bg-background">
          <button onClick={onClose} className="absolute top-6 end-6 p-2 hover:text-accent transition-colors" aria-label="Close search"><X className="w-6 h-6" /></button>
          <div className="luxury-container pt-24 md:pt-32">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="max-w-3xl mx-auto">
              <div className="relative">
                <Search className="absolute start-0 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
                <input ref={inputRef} type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(searchContent.placeholder)}
                  className="w-full bg-transparent border-b-2 border-border focus:border-accent py-4 ps-10 pe-4 text-2xl md:text-3xl font-serif outline-none placeholder:text-muted-foreground/50 transition-colors" />
              </div>

              {query.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-12">
                  <p className="text-sm text-muted-foreground uppercase tracking-widest mb-6">{t(searchContent.popularLabel)}</p>
                  <div className="flex flex-wrap gap-3">
                    {searchContent.popularSearches.map((term) => (
                      <button key={t(term)} onClick={() => setQuery(t(term))} className="px-4 py-2 border border-border hover:border-accent hover:text-accent transition-colors text-sm">{t(term)}</button>
                    ))}
                  </div>
                </motion.div>
              )}

              {results.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-12">
                  <p className="text-sm text-muted-foreground uppercase tracking-widest mb-6">
                    {results.length} {t(results.length > 1 ? searchContent.resultsPlural : searchContent.results)}
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.map((product, index) => (
                      <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                        <Link to={`/product/${product.id}`} onClick={onClose} className="group block">
                          <div className="aspect-square overflow-hidden bg-muted mb-4">
                            <img src={product.images[0]} alt={getProductName(product)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <h3 className="text-sm font-medium mb-1 group-hover:text-accent transition-colors">{getProductName(product)}</h3>
                          <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                  <Link to={`/shop?search=${encodeURIComponent(query)}`} onClick={onClose} className="inline-flex items-center gap-2 mt-8 text-sm tracking-wide hover:text-accent transition-colors">
                    {t(searchContent.viewAllResults)} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                </motion.div>
              )}

              {query.length > 0 && results.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-12 text-center">
                  <p className="text-muted-foreground">{t(searchContent.noResults)} "{query}"</p>
                  <Link to="/shop" onClick={onClose} className="inline-block mt-4 text-sm underline hover:text-accent transition-colors">{t(searchContent.browseAll)}</Link>
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
