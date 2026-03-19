import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { siteConfig } from '@/config/site';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { t, lang, toggleLang } = useLanguage();
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/services', label: t.nav.services },
    { href: '/about', label: t.nav.about },
    { href: '/branches', label: t.nav.branches },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'backdrop-blur-md bg-background/95 border-b border-border/50 py-3 shadow-sm' 
          : 'backdrop-blur-sm bg-background/60 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
          
          {/* Logo Area */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform border-2 border-primary/20 p-0.5">
              <div className="w-full h-full rounded-full bg-background/50 flex items-center justify-center">
                <span className="text-primary font-bold text-xl">C</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-foreground font-bold text-lg leading-tight tracking-wide">
                {lang === 'en' ? 'Caesar Road' : 'طريق القيصر'}
              </span>
              <span className="text-muted-foreground text-[10px] font-medium tracking-[0.2em] uppercase">
                {lang === 'en' ? 'Travel & Tourism' : 'للسياحة والسفر'}
              </span>
            </div>
          </Link>

          {/* Nav Links (Centered) */}
          <nav className="hidden md:flex justify-center items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary relative py-2 ${
                  location === link.href ? 'text-primary' : 'text-foreground/90'
                }`}
              >
                {link.label}
                {location === link.href && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions (Right) */}
          <div className="hidden md:flex justify-end items-center gap-5">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 border border-primary/30 hover:border-primary px-3 py-1.5 rounded-full text-xs font-semibold text-foreground transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'عر' : 'EN'}</span>
            </button>
            <a 
              href={siteConfig.whatsapp.general}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:bg-accent transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 duration-200 group"
            >
              {t.hero.ctaWhatsApp}
              <ArrowRight className={`w-4 h-4 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex justify-end">
            <button 
              className="text-foreground p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border shadow-xl overflow-hidden"
          >
            <div className="px-6 py-6 space-y-6">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block w-full py-3 text-lg font-medium border-b border-border/50 last:border-0 ${
                      location === link.href ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              
              <div className="pt-2 flex flex-col gap-4">
                <button 
                  onClick={() => { toggleLang(); setMobileMenuOpen(false); }}
                  className="flex items-center justify-center gap-2 text-base font-medium text-foreground py-3 border border-border rounded-xl"
                >
                  <Globe className="w-5 h-5" />
                  <span>{t.nav.switchLang}</span>
                </button>
                <a 
                  href={siteConfig.whatsapp.general}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground font-semibold rounded-xl text-lg shadow-lg shadow-primary/20"
                >
                  {t.hero.ctaWhatsApp}
                  <ArrowRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
