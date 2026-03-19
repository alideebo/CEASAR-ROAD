import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { FadeInSection } from './FadeInSection';

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="on-warm py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/8 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeInSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.testimonials.title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t.testimonials.subtitle}</p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.items.map((item, index) => (
            <FadeInSection key={index} delay={index * 0.1} className="h-full">
              <motion.div 
                whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(30,33,64,0.13), 0 0 0 1px rgba(194,169,107,0.25)" }}
                className="bg-card border border-border p-8 rounded-2xl h-full flex flex-col relative before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-primary/0 before:via-primary/50 before:to-primary/0 before:opacity-0 hover:before:opacity-100 before:transition-opacity overflow-hidden shadow-sm"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/90 italic text-lg leading-relaxed mb-8 flex-grow">
                  "{item.quote}"
                </p>
                <div>
                  <div className="font-bold text-foreground">{item.name}</div>
                  <div className="text-sm text-primary">{item.location}</div>
                </div>
              </motion.div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
