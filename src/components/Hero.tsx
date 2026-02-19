/**
 * AURA Luxury Store - Hero Component
 * Cinematic hero section - bilingual content
 */

import { motion, Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { heroContent } from "@/data/translations";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }} className="absolute inset-0">
        <img src={heroContent.backgroundImage} alt="Hero background" className="w-full h-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

      <div className="relative luxury-container w-full">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-2xl mx-auto text-center">
          <motion.div variants={itemVariants} className="gold-line mb-8 mx-auto" />
          <motion.span variants={itemVariants} className="text-accent text-sm tracking-luxury uppercase">{t(heroContent.label)}</motion.span>
          <motion.h1 variants={itemVariants} className="mt-6 text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight">{t(heroContent.title)}</motion.h1>
          <motion.p variants={itemVariants} className="mt-6 text-lg md:text-xl text-white/80 leading-relaxed">{t(heroContent.subtitle)}</motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={heroContent.cta.link} className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black text-sm tracking-widest uppercase transition-all duration-300 hover:bg-accent hover:text-white">
              {t(heroContent.cta.text)}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" />
            </Link>
            <Link to={heroContent.secondaryCta.link} className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-white text-white text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white hover:text-black">
              {t(heroContent.secondaryCta.text)}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }} className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-px h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
      </motion.div>
    </section>
  );
};

export default Hero;
