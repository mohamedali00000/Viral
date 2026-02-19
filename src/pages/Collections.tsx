/**
 * AURA Luxury Store - Collections Page (Bilingual)
 * Displays curated category collections with hero imagery
 */

import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products, Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useLanguage } from "@/context/LanguageContext";
import { collectionsContent, categoryLabels } from "@/data/translations";

const Collections = () => {
  const { t, lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") as Product["category"] | null;

  const filteredCollections = useMemo(() => {
    if (selectedCategory) {
      return collectionsContent.collectionsData.filter((c) => c.category === selectedCategory);
    }
    return collectionsContent.collectionsData;
  }, [selectedCategory]);

  const collectionProducts = useMemo(() => {
    if (selectedCategory) {
      return products.filter((p) => p.category === selectedCategory);
    }
    return null;
  }, [selectedCategory]);

  return (
    <main className="pt-24 md:pt-28">
      {/* Header */}
      <section className="luxury-container py-12 md:py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-serif">{t(collectionsContent.title)}</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t(collectionsContent.description)}</p>
        </div>
      </section>

      {/* If viewing a specific collection, show its products */}
      {selectedCategory && collectionProducts && (
        <section className="luxury-container section-padding pt-0">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-serif">
              {t(categoryLabels[selectedCategory])}
              <span className="text-muted-foreground text-lg ms-3">({collectionProducts.length} {t(collectionsContent.pieces)})</span>
            </h2>
            <Link to="/collections" className="text-sm tracking-wider uppercase hover:text-accent transition-colors">
              {t(collectionsContent.allCollections)}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {collectionProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>
      )}

      {/* Collection Cards Grid */}
      {!selectedCategory && (
        <section className="luxury-container section-padding pt-0">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredCollections.map((collection, index) => {
              const count = products.filter((p) => p.category === collection.category).length;
              return (
                <motion.div
                  key={collection.key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link
                    to={`/collections?category=${collection.category}`}
                    className="group relative block aspect-[4/3] overflow-hidden"
                  >
                    <img
                      src={collection.image}
                      alt={t(collection.title)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 start-0 end-0 p-8">
                      <span className="text-accent text-xs tracking-luxury uppercase">{count} {t(collectionsContent.pieces)}</span>
                      <h3 className="mt-2 text-2xl md:text-3xl font-serif text-white">{t(collection.title)}</h3>
                      <p className="mt-2 text-white/70 text-sm max-w-md">{t(collection.description)}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-white text-sm tracking-wider uppercase group-hover:text-accent transition-colors">
                        {t(collectionsContent.explore)}
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
};

export default Collections;
