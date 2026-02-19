/**
 * AURA Luxury Store - About Page (Bilingual)
 */

import { motion } from "framer-motion";
import { Gem, Award, Heart, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { brand, aboutContent } from "@/data/translations";

const iconMap = { Gem, Award, Heart, Globe };

const About = () => {
  const { t, lang } = useLanguage();
  const yearsActive = new Date().getFullYear() - brand.foundedYear;
  const paragraphs = aboutContent.story.paragraphs[lang];
  const craftParagraphs = aboutContent.craftsmanship.paragraphs[lang];

  return (
    <main className="min-h-screen pt-24 md:pt-32">
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={aboutContent.hero.image} alt={`${t(brand.name)} Atelier`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/60" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl px-6">
            <h1 className="text-4xl md:text-6xl font-serif mb-6 tracking-luxury">{t(aboutContent.hero.title)}</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{t(aboutContent.hero.subtitle)}</p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="luxury-container py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl md:text-4xl font-serif mb-8 tracking-wide">{t(aboutContent.story.title)}</h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            <img src={aboutContent.story.image} alt={`${t(brand.name)} Craftsmanship`} className="w-full aspect-[4/5] object-cover" />
            <div className="absolute -bottom-6 -start-6 bg-accent text-accent-foreground p-6 md:p-8">
              <span className="block text-4xl md:text-5xl font-serif">{yearsActive}+</span>
              <span className="text-sm tracking-widest uppercase">{t(aboutContent.story.yearsLabel)}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted py-20 md:py-32">
        <div className="luxury-container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 tracking-wide">{t(aboutContent.valuesTitle)}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t(aboutContent.valuesSubtitle)}</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutContent.values.map((value, index) => {
              const Icon = iconMap[value.icon];
              return (
                <motion.div key={t(value.title)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center p-6">
                  <Icon className="w-10 h-10 mx-auto mb-6 text-accent" />
                  <h3 className="text-lg font-serif mb-4">{t(value.title)}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{t(value.description)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="luxury-container py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="order-2 md:order-1">
            <img src={aboutContent.craftsmanship.image} alt="Artisan at work" className="w-full aspect-[4/5] object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-serif mb-8 tracking-wide">{t(aboutContent.craftsmanship.title)}</h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              {craftParagraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-background py-20 md:py-32">
        <div className="luxury-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-serif mb-6 tracking-wide">{t(aboutContent.cta.title)}</h2>
            <p className="text-background/70 max-w-2xl mx-auto mb-10">{t(aboutContent.cta.description)}</p>
            <a href={aboutContent.cta.link} className="inline-block bg-background text-foreground px-10 py-4 text-sm tracking-widest uppercase hover:bg-accent hover:text-accent-foreground transition-colors duration-300">
              {t(aboutContent.cta.buttonText)}
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;
