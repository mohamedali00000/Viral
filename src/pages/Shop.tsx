/**
 * AURA Luxury Store - Shop Page (Bilingual)
 */

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, ChevronDown } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products, priceRanges, Product } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { shopContent, categoryLabels } from "@/data/translations";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const { t } = useLanguage();

  const initialCategory = searchParams.get("category") as Product["category"] | null;
  const [selectedCategory, setSelectedCategory] = useState<Product["category"] | null>(initialCategory);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);

  useEffect(() => {
    if (selectedCategory) {
      searchParams.set("category", selectedCategory);
    } else {
      searchParams.delete("category");
    }
    setSearchParams(searchParams, { replace: true });
  }, [selectedCategory, searchParams, setSearchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategory) result = result.filter((p) => p.category === selectedCategory);
    if (selectedPriceRange !== null) {
      const range = priceRanges[selectedPriceRange];
      result = result.filter((p) => p.price >= range.min && p.price < range.max);
    }
    switch (sortBy) {
      case "price-low": result.sort((a, b) => a.price - b.price); break;
      case "price-high": result.sort((a, b) => b.price - a.price); break;
      case "name": result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return result;
  }, [selectedCategory, selectedPriceRange, sortBy]);

  const clearFilters = () => { setSelectedCategory(null); setSelectedPriceRange(null); setSortBy("featured"); };
  const hasActiveFilters = selectedCategory !== null || selectedPriceRange !== null;

  const FilterPanel = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? "p-6" : ""}>
      {mobile && (
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-serif">{t(shopContent.filters)}</h2>
          <button onClick={() => setIsFilterOpen(false)} className="p-2"><X className="w-5 h-5" /></button>
        </div>
      )}
      <div className="mb-8">
        <h3 className="text-sm tracking-wider uppercase mb-4">{t(shopContent.category)}</h3>
        <div className="space-y-2">
          {(Object.keys(categoryLabels) as Product["category"][]).map((category) => (
            <button key={category} onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
              className={`block w-full text-start py-2 px-3 transition-colors ${selectedCategory === category ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>
              {t(categoryLabels[category])}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-8">
        <h3 className="text-sm tracking-wider uppercase mb-4">{t(shopContent.priceRange)}</h3>
        <div className="space-y-2">
          {priceRanges.map((range, index) => (
            <button key={range.label} onClick={() => setSelectedPriceRange(selectedPriceRange === index ? null : index)}
              className={`block w-full text-start py-2 px-3 transition-colors ${selectedPriceRange === index ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>
              {range.label}
            </button>
          ))}
        </div>
      </div>
      {hasActiveFilters && <button onClick={clearFilters} className="w-full btn-luxury-outline">{t(shopContent.clearAll)}</button>}
    </div>
  );

  return (
    <main className="pt-24 md:pt-28">
      <section className="luxury-container py-12 md:py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-serif">{t(shopContent.title)}</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t(shopContent.description)}</p>
        </div>
      </section>

      <section className="border-y border-border sticky top-20 md:top-24 bg-background z-40">
        <div className="luxury-container py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center gap-2 text-sm tracking-wider uppercase hover:text-accent transition-colors">
              <Filter className="w-4 h-4" /> {t(shopContent.filters)} {hasActiveFilters && <span className="w-2 h-2 bg-accent rounded-full" />}
            </button>
            <div className="hidden md:flex items-center gap-2">
              {selectedCategory && <button onClick={() => setSelectedCategory(null)} className="flex items-center gap-1 px-3 py-1 bg-secondary text-sm">{t(categoryLabels[selectedCategory])}<X className="w-3 h-3" /></button>}
              {selectedPriceRange !== null && <button onClick={() => setSelectedPriceRange(null)} className="flex items-center gap-1 px-3 py-1 bg-secondary text-sm">{priceRanges[selectedPriceRange].label}<X className="w-3 h-3" /></button>}
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden md:block text-sm text-muted-foreground">{filteredProducts.length} {t(shopContent.products)}</span>
            <div className="relative">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none bg-transparent text-sm tracking-wider uppercase pe-6 cursor-pointer focus:outline-none">
                <option value="featured">{t(shopContent.sortFeatured)}</option>
                <option value="price-low">{t(shopContent.sortPriceLow)}</option>
                <option value="price-high">{t(shopContent.sortPriceHigh)}</option>
                <option value="name">{t(shopContent.sortName)}</option>
              </select>
              <ChevronDown className="absolute end-0 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsFilterOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />
            <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="fixed start-0 top-0 bottom-0 w-80 bg-background z-50 lg:hidden overflow-y-auto">
              <FilterPanel mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <section className="luxury-container section-padding">
        <div className="flex gap-12">
          <aside className="hidden lg:block w-64 flex-shrink-0"><FilterPanel /></aside>
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">{t(shopContent.noProducts)}</p>
                <button onClick={clearFilters} className="mt-4 text-accent hover:underline">{t(shopContent.clearFilters)}</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Shop;
