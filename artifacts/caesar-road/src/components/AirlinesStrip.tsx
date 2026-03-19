import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

export function AirlinesStrip() {
  const { t } = useLanguage();

  const airlines = [
    "Emirates",
    "Turkish Airlines", 
    "Qatar Airways",
    "flydubai",
    "Air Arabia",
    "Etihad",
    "Royal Jordanian",
    "Iraqi Airways",
    "Syrian Air",
    "EgyptAir"
  ];

  // Double the array for seamless loop
  const displayAirlines = [...airlines, ...airlines, ...airlines];

  return (
    <section className="py-16 bg-background border-y border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <h3 className="text-sm font-bold tracking-widest text-muted-foreground uppercase">
          {t.airlines.title}
        </h3>
      </div>
      
      <div className="relative flex w-full">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
        
        {/* Marquee Track */}
        <div className="flex gap-6 items-center w-max animate-marquee">
          {displayAirlines.map((airline, idx) => (
            <div 
              key={idx}
              className="px-6 py-3 rounded-full border border-border/50 bg-secondary/20 text-muted-foreground font-medium text-sm whitespace-nowrap hover:border-primary/50 hover:text-primary transition-colors cursor-default"
            >
              {airline}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
