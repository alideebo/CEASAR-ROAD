import React from 'react';
import { Link } from 'wouter';
import { MapPin, Phone, Instagram, Facebook, Youtube, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { siteConfig } from '@/config/site';

export function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-primary-foreground font-bold">C</span>
              </div>
              <span className="text-foreground font-bold text-lg">
                {lang === 'en' ? 'Caesar Road' : 'طريق القيصر'}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              <a href={siteConfig.social.instagram.dubai} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.facebook.dubai} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.youtube} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href={siteConfig.social.linkedin} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">{t.footer.nav}</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.home}</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.about}</Link></li>
              <li><Link href="/branches" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.branches}</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">{t.footer.services}</h4>
            <ul className="space-y-3">
              {t.servicesPage.items.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">{t.footer.contact}</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Dubai • Erbil • Homs</span>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href={siteConfig.phone.dubai} className="hover:text-primary transition-colors">
                  Dubai HQ: {siteConfig.phone.dubai.replace('tel:', '')}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@caesar-road.com" className="hover:text-primary transition-colors">
                  info@caesar-road.com
                </a>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            {t.footer.copyright}
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground font-medium">
            <span>Dubai</span>
            <span>•</span>
            <span>Erbil</span>
            <span>•</span>
            <span>Homs</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
