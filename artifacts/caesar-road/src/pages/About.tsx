import React from 'react';
import { Target, Eye, Star } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { FadeInSection } from '@/components/FadeInSection';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="w-full pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <FadeInSection direction="right">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-gradient-gold">
              {t.aboutPage.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {t.aboutPage.intro}
            </p>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
          </FadeInSection>
          <FadeInSection direction="left" className="relative h-96 rounded-3xl overflow-hidden shadow-2xl border border-border">
             <img 
              src={`${import.meta.env.BASE_URL}images/about-bg.png`} 
              alt="About Caesar Road" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
          </FadeInSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <FadeInSection delay={0.1}>
            <div className="bg-card border border-border rounded-3xl p-10 h-full relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
              <Target className="w-12 h-12 text-primary mb-6 relative z-10" />
              <h3 className="text-2xl font-bold text-foreground mb-4 relative z-10">{t.aboutPage.missionTitle}</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">{t.aboutPage.missionText}</p>
            </div>
          </FadeInSection>
          <FadeInSection delay={0.2}>
            <div className="bg-card border border-border rounded-3xl p-10 h-full relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
              <Eye className="w-12 h-12 text-primary mb-6 relative z-10" />
              <h3 className="text-2xl font-bold text-foreground mb-4 relative z-10">{t.aboutPage.visionTitle}</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">{t.aboutPage.visionText}</p>
            </div>
          </FadeInSection>
        </div>

        <FadeInSection>
          <div className="bg-secondary/40 border border-border rounded-3xl p-10 lg:p-16 text-center">
            <Star className="w-12 h-12 text-primary mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-foreground mb-12">{t.aboutPage.valuesTitle}</h3>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {t.aboutPage.values.map((value, i) => (
                <div key={i} className="px-6 py-3 bg-card border border-border rounded-full shadow-sm text-foreground font-medium">
                  {value}
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>

      </div>
    </div>
  );
}
