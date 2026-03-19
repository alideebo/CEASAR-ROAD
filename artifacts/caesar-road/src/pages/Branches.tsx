import React from 'react';
import { MapPin, Clock, CalendarX, Map, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { siteConfig } from '@/config/site';
import { FadeInSection } from '@/components/FadeInSection';

export default function Branches() {
  const { t, lang } = useLanguage();

  return (
    <div className="w-full pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeInSection className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-gradient-gold">
            {t.branchesPage.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t.branchesPage.subtitle}
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {siteConfig.branches.map((branch, index) => {
            const branchData = branch[lang];
            const whatsappLink = siteConfig.whatsapp[branch.id as keyof typeof siteConfig.whatsapp];
            const phoneLink = siteConfig.phone[branch.id as keyof typeof siteConfig.phone];

            return (
              <FadeInSection key={branch.id} delay={index * 0.1}>
                <div className="bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/40 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary/5 h-full flex flex-col">
                  
                  <div className="h-32 bg-secondary flex items-end p-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
                    <h2 className="text-3xl font-bold text-foreground relative z-10">{branchData.city}</h2>
                  </div>

                  <div className="p-8 flex-grow flex flex-col gap-6">
                    <div className="flex gap-4 items-start">
                      <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                      <div>
                        <span className="block text-xs font-semibold text-primary uppercase tracking-wider mb-1">{t.branchesPage.address}</span>
                        <p className="text-muted-foreground leading-relaxed">{branchData.address}</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                      <div>
                        <span className="block text-xs font-semibold text-primary uppercase tracking-wider mb-1">{t.branchesPage.hours}</span>
                        <p className="text-muted-foreground">{branchData.hours}</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start mb-6">
                      <CalendarX className="w-6 h-6 text-destructive shrink-0 mt-1" />
                      <div>
                        <p className="text-muted-foreground mt-1">{branchData.closed}</p>
                      </div>
                    </div>

                    <div className="mt-auto space-y-3">
                      <a 
                        href={branch.mapUrl}
                        target="_blank" rel="noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-3 bg-secondary text-foreground rounded-xl hover:bg-secondary/80 transition-colors font-medium border border-border"
                      >
                        <Map className="w-5 h-5" />
                        {t.branchesPage.mapBtn}
                      </a>
                      <div className="grid grid-cols-2 gap-3">
                        <a 
                          href={phoneLink}
                          className="flex items-center justify-center gap-2 py-3 bg-primary/10 text-primary rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
                        >
                          <Phone className="w-5 h-5" />
                          {t.branchesPage.callBtn}
                        </a>
                        <a 
                          href={whatsappLink}
                          className="flex items-center justify-center gap-2 py-3 bg-primary/10 text-primary rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
                        >
                          <MessageCircle className="w-5 h-5" />
                          {t.branchesPage.waBtn}
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
              </FadeInSection>
            );
          })}
        </div>

      </div>
    </div>
  );
}
