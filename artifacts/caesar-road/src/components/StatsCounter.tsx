import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';

export function StatsCounter() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: 500, suffix: "+", label: t.stats.dailyServices },
    { value: 10000, suffix: "+", label: t.stats.happyClients, step: 200 },
    { value: 3, suffix: "", label: t.stats.branches, step: 1 },
    { value: 15, suffix: "+", label: t.stats.airlines, step: 1 },
  ];

  return (
    <section className="bg-secondary/40 border-y border-border py-16" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border/50">
          {stats.map((stat, idx) => (
            <StatItem 
              key={idx} 
              targetValue={stat.value} 
              suffix={stat.suffix} 
              label={stat.label} 
              step={stat.step || Math.ceil(stat.value / 40)}
              inView={isInView}
              delay={idx * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ targetValue, suffix, label, step, inView, delay }: { targetValue: number, suffix: string, label: string, step: number, inView: boolean, delay: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    
    let current = 0;
    const interval = setInterval(() => {
      current += step;
      if (current >= targetValue) {
        setValue(targetValue);
        clearInterval(interval);
      } else {
        setValue(current);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [inView, targetValue, step]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center justify-center text-center pt-8 md:pt-0 first:pt-0"
    >
      <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2 tabular-nums">
        {value.toLocaleString()}{suffix}
      </div>
      <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}
