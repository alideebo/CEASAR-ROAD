import React from 'react';
import { Link } from 'wouter';
import { MapPin, Phone, Instagram, Facebook, Youtube, Linkedin, Mail, Music2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { siteConfig } from '@/config/site';

export function Footer() {
  const { t, lang } = useLanguage();
  const isRtl = lang === 'ar';

  return (
    <footer className="bg-background relative mt-20">
      {/* Top Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      {/* Pre-footer CTA */}
      <div className="bg-primary/5 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground">
            {t.footer.preTitle}
          </h3>
          <a 
            href={siteConfig.whatsapp.general}
            className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-accent transition-all shadow-lg shadow-primary/20 whitespace-nowrap"
          >
            {t.cta.button}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <span className="text-primary-foreground font-bold text-xl">C</span>
              </div>
              <div className="flex flex-col">
                <span className="text-foreground font-bold text-xl leading-tight">Caesar Road</span>
                <span className="text-foreground font-bold text-lg leading-tight font-arabic">طريق القيصر</span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {t.footer.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.social.instagram.dubai} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:-translate-y-1">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.facebook.dubai} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:-translate-y-1">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.tiktok} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:-translate-y-1">
                <Music2 className="w-4 h-4" /> {/* TikTok Fallback */}
              </a>
              <a href={siteConfig.social.youtube} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:-translate-y-1">
                <Youtube className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.linkedin} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all hover:-translate-y-1">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-foreground font-bold mb-6 tracking-wide">{t.footer.nav}</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.home}</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.about}</Link></li>
              <li><Link href="/branches" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.branches}</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-foreground font-bold mb-6 tracking-wide">{t.footer.services}</h4>
            <ul className="space-y-4">
              {t.servicesPage.items.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-3">
            <h4 className="text-foreground font-bold mb-6 tracking-wide">{t.footer.contact}</h4>
            <ul className="space-y-5">
              <li className="flex gap-4 text-sm text-muted-foreground items-start">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">Dubai • Erbil • Homs</span>
              </li>
              <li className="flex gap-4 text-sm text-muted-foreground items-center">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href={siteConfig.phone.dubai} className="hover:text-primary transition-colors" dir="ltr">
                  {siteConfig.phone.dubai.replace('tel:', '')}
                </a>
              </li>
              <li className="flex gap-4 text-sm text-muted-foreground items-center">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@caesar-road.com" className="hover:text-primary transition-colors">
                  info@caesar-road.com
                </a>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-sm font-medium">
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="hover:text-primary cursor-default transition-colors">Dubai</span>
            <div className="w-1 h-1 rounded-full bg-primary/50"></div>
            <span className="hover:text-primary cursor-default transition-colors">Erbil</span>
            <div className="w-1 h-1 rounded-full bg-primary/50"></div>
            <span className="hover:text-primary cursor-default transition-colors">Homs</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
