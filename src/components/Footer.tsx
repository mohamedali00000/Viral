/**
 * AURA Luxury Store - Footer Component
 * Bilingual with all links pointing to valid routes
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { brand, footerContent } from "@/data/translations";

const socialIcons: Record<string, typeof Instagram> = { Instagram, Facebook, Twitter };

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { t } = useLanguage();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const linkSections = [
    footerContent.links.shop,
    footerContent.links.collections,
    footerContent.links.company,
    footerContent.links.support,
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter */}
      <div className="border-b border-primary-foreground/10">
        <div className="luxury-container section-padding">
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-accent text-sm tracking-luxury uppercase">{t(footerContent.newsletter.label)}</span>
            <h3 className="mt-4 text-3xl md:text-4xl font-serif">{t(footerContent.newsletter.title)}</h3>
            <p className="mt-4 text-primary-foreground/70">{t(footerContent.newsletter.description)}</p>
            <form onSubmit={handleSubscribe} className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input type="email" placeholder={t(footerContent.emailPlaceholder)} value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 px-6 py-4 bg-transparent border border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent focus:outline-none transition-colors" required />
              <button type="submit" className="px-8 py-4 bg-accent text-accent-foreground flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors">
                {isSubscribed ? (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{t(footerContent.thankYou)}</motion.span>
                ) : (
                  <>
                    <span className="text-sm tracking-widest uppercase">{t(footerContent.subscribeBtn)}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="luxury-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-serif tracking-luxury">{t(brand.name)}</h2>
            </Link>
            <p className="mt-4 text-primary-foreground/70 max-w-sm">{t(footerContent.brandBlurb)}</p>
            <div className="mt-6 flex gap-4">
              {footerContent.social.map((s) => {
                const Icon = socialIcons[s.platform] || Instagram;
                return (
                  <a key={s.platform} href={s.href} className="p-2 border border-primary-foreground/30 hover:border-accent hover:text-accent transition-colors" aria-label={s.platform}>
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {linkSections.map((section) => (
            <div key={t(section.title)}>
              <h4 className="text-sm tracking-luxury uppercase mb-6">{t(section.title)}</h4>
              <ul className="space-y-3">
                {section.items.map((link) => (
                  <li key={t(link.name)}>
                    <Link to={link.path} className="text-primary-foreground/70 hover:text-accent transition-colors">{t(link.name)}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-primary-foreground/10">
        <div className="luxury-container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">{t(brand.copyright)}</p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <Link to="/about" className="hover:text-accent transition-colors">{t(footerContent.privacy)}</Link>
            <Link to="/about" className="hover:text-accent transition-colors">{t(footerContent.terms)}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
