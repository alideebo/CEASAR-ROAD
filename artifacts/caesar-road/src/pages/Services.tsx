import React from 'react';
import { Plane, Ticket, FileText, MessageSquare, Map as MapIcon, Hotel, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { FadeInSection } from '@/components/FadeInSection';
import { siteConfig } from '@/config/site';

export default function Services() {
  const { t, lang } = useLanguage();
  const isRtl = lang === 'ar';

  const icons = {
    flight: Plane,
    ticket: Ticket,
    visa: FileText,
    consult: MessageSquare,
    tourism: MapIcon,
    hotel: Hotel,
  };

  return (
    <div className="w-full pt-28 pb-24 on-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeInSection className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-gradient-gold">
            {t.servicesPage.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t.servicesPage.subtitle}
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.servicesPage.items.map((service, index) => {
            const Icon = icons[service.id as keyof typeof icons] || Plane;
            return (
              <FadeInSection key={service.id} delay={index * 0.1}>
                <div className="bg-card border border-border shadow-sm h-full rounded-3xl p-8 flex flex-col group hover:-translate-y-2 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow mb-8">
                    {service.desc}
                  </p>
                  <a 
                    href={siteConfig.whatsapp.general}
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors mt-auto w-fit"
                  >
                    {t.hero.ctaWhatsApp}
                    <ArrowRight className={`w-4 h-4 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                  </a>
                </div>
              </FadeInSection>
            );
          })}
        </div>

      </div>
    </div>
  );
}
