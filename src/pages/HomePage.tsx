/**
 * AURA Luxury Store - Home Page (Bilingual)
 */

import { motion, Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts, getNewArrivals, Product } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { homeContent, common } from "@/data/translations";
import { useSupabaseProducts, SupabaseProduct } from "@/hooks/useSupabaseProducts";
import { Skeleton } from "@/components/ui/skeleton";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const HomePage = () => {
  const featuredProducts = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const { t } = useLanguage();
  const { data: supabaseProducts, isLoading: isLoadingSupabase } = useSupabaseProducts();

  // Convert Supabase products to local Product shape for ProductCard compatibility
  const mapSupabaseProduct = (sp: SupabaseProduct): Product => ({
    id: sp.id,
    name: sp.name,
    nameAr: sp.name,
    price: sp.price,
    category: (sp.category as Product["category"]) || "accessories",
    description: sp.description || "",
    descriptionAr: sp.description || "",
    details: [],
    detailsAr: [],
    images: sp.image_url ? [sp.image_url] : ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"],
    inStock: true,
    featured: false,
    new: false,
  });

  const hasSupabaseProducts = supabaseProducts && supabaseProducts.length > 0;

  return (
    <main>
      <Hero />

      {/* Supabase Products Section */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants} className="section-padding">
        <div className="luxury-container">
          <div className="text-center mb-12">
            <span className="text-accent text-sm tracking-luxury uppercase">
              {t({ en: "From Our Database", ar: "من قاعدة بياناتنا" })}
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-serif">
              {t({ en: "Supabase Collection", ar: "مجموعة Supabase" })}
            </h2>
          </div>

          {isLoadingSupabase ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : hasSupabaseProducts ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {supabaseProducts.map((sp, index) => (
                <ProductCard key={sp.id} product={mapSupabaseProduct(sp)} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card max-w-lg mx-auto text-center py-16 px-8"
            >
              <Sparkles className="w-10 h-10 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-serif mb-3">{t(common.comingSoon)}</h3>
              <p className="text-muted-foreground leading-relaxed">{t(common.comingSoonDesc)}</p>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Brand Statement */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants} className="section-padding">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="gold-line mx-auto mb-8" />
            <h2 className="text-3xl md:text-5xl font-serif leading-tight">{t(homeContent.brandStatement.title)}</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{t(homeContent.brandStatement.description)}</p>
          </div>
        </div>
      </motion.section>

      {/* Featured Products */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants} className="section-padding bg-secondary">
        <div className="luxury-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-accent text-sm tracking-luxury uppercase">{t(homeContent.featuredLabel)}</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-serif">{t(homeContent.featuredTitle)}</h2>
            </div>
            <Link to="/shop" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm tracking-wider uppercase link-underline">
              {t(homeContent.viewAll)} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.slice(0, 4).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Split Banner */}
      <section className="grid md:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="aspect-square md:aspect-auto">
          <img src={homeContent.seasonalBanner.image} alt="Luxury fashion" className="w-full h-full object-cover" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex items-center bg-primary text-primary-foreground p-8 md:p-16">
          <div className="max-w-lg">
            <span className="text-accent text-sm tracking-luxury uppercase">{t(homeContent.seasonalBanner.label)}</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-serif">{t(homeContent.seasonalBanner.title)}</h2>
            <p className="mt-4 text-primary-foreground/70 leading-relaxed">{t(homeContent.seasonalBanner.description)}</p>
            <Link to={homeContent.seasonalBanner.cta.link} className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground text-sm tracking-widest uppercase hover:bg-accent/90 transition-colors">
              {t(homeContent.seasonalBanner.cta.text)} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* New Arrivals */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants} className="section-padding">
        <div className="luxury-container">
          <div className="text-center mb-12">
            <span className="text-accent text-sm tracking-luxury uppercase">{t(homeContent.newArrivalsLabel)}</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-serif">{t(homeContent.newArrivalsTitle)}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {newArrivals.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Categories */}
      <section className="luxury-container section-padding">
        <div className="grid md:grid-cols-3 gap-6">
          {homeContent.categories.map((category, index) => (
            <motion.div key={t(category.title)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <Link to={category.link} className="group relative block aspect-[4/5] overflow-hidden">
                <img src={category.image} alt={t(category.title)} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 start-0 end-0 p-6">
                  <h3 className="text-2xl font-serif text-white">{t(category.title)}</h3>
                  <span className="mt-2 inline-flex items-center gap-2 text-white/80 text-sm tracking-wider uppercase">
                    {t(homeContent.shopNow)} <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants} className="bg-secondary section-padding">
        <div className="luxury-container">
          <div className="max-w-4xl mx-auto text-center">
            <blockquote className="text-2xl md:text-4xl font-serif italic leading-relaxed">
              "{t(homeContent.testimonial.quote)}"
            </blockquote>
            <cite className="mt-6 block text-muted-foreground not-italic">— {t(homeContent.testimonial.author)}</cite>
          </div>
        </div>
      </motion.section>
    </main>
  );
};

export default HomePage;
