import React from 'react';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle, Shield, Globe, Clock, Plane, Ticket, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import { FadeInSection } from '@/components/FadeInSection';
import { StatsCounter } from '@/components/StatsCounter';
import { Testimonials } from '@/components/Testimonials';
import { AirlinesStrip } from '@/components/AirlinesStrip';
import { siteConfig } from '@/config/site';

export default function Home() {
  const { t, lang } = useLanguage();
  const isRtl = lang === 'ar';

  const servicesPreview = [
    { icon: Plane, ...t.servicesPage.items[0] },
    { icon: Ticket, ...t.servicesPage.items[1] },
    { icon: FileText, ...t.servicesPage.items[2] },
  ];

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden">
        {/* Animated Radial Gradient Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Luxury Travel Background" 
            className="w-full h-full object-cover scale-105 animate-float"
            style={{ animationDuration: '20s' }}
          />
          <div className="absolute inset-0 bg-background/80 bg-gradient-to-t from-background via-background/60 to-transparent backdrop-blur-[2px]"></div>
          
          {/* Subtle animated glowing orb */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <FadeInSection>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-transparent mb-8 rounded-full"></div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6 text-gradient-gold pb-2">
                {t.hero.headline}
              </h1>
            </FadeInSection>
            
            <FadeInSection delay={0.2}>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed font-light">
                {t.hero.subheadline}
              </p>
            </FadeInSection>

            <FadeInSection delay={0.4} className="flex flex-wrap gap-4">
              <a 
                href={siteConfig.whatsapp.general}
                className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-accent transition-all shadow-[0_0_20px_rgba(194,169,107,0.3)] hover:shadow-[0_0_30px_rgba(194,169,107,0.5)] hover:-translate-y-1"
              >
                {t.hero.ctaWhatsApp}
                <ArrowRight className={`w-4 h-4 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
              </a>
              <Link 
                href="/services"
                className="px-8 py-4 bg-secondary/80 backdrop-blur-sm text-secondary-foreground font-semibold rounded-full hover:bg-secondary transition-all border border-border hover:border-primary/50"
              >
                {t.hero.ctaServices}
              </Link>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="py-24 bg-background relative overflow-hidden section-gradient-top">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <FadeInSection direction="scale">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-b from-secondary to-background border border-border rounded-2xl mb-8 shadow-xl shadow-primary/5 animate-float">
              <Globe className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              {t.intro.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {t.intro.body}
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* NEW STATS SECTION */}
      <StatsCounter />

      {/* SERVICES PREVIEW */}
      <section className="py-24 bg-secondary/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <FadeInSection>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t.services.title}</h2>
              <p className="text-muted-foreground max-w-xl">{t.services.subtitle}</p>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <Link href="/services" className="inline-flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors group px-6 py-3 border border-primary/30 rounded-full hover:border-primary">
                {t.services.viewAll} 
                <ArrowRight className={`w-4 h-4 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
              </Link>
            </FadeInSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesPreview.map((service, index) => {
              const Icon = service.icon;
              return (
                <FadeInSection key={service.id} delay={index * 0.1}>
                  <motion.div 
                    whileHover={{ y: -8 }}
                    className="glass-card rounded-2xl p-8 h-full group cursor-pointer"
                  >
                    <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500 shadow-sm border border-border">
                      <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                  </motion.div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-background section-gradient-top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t.whyUs.title}</h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-6 rounded-full"></div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: t.whyUs.reliability, desc: t.whyUs.reliabilityDesc, icon: Shield },
              { title: t.whyUs.experience, desc: t.whyUs.experienceDesc, icon: CheckCircle },
              { title: t.whyUs.reach, desc: t.whyUs.reachDesc, icon: Globe },
              { title: t.whyUs.support, desc: t.whyUs.supportDesc, icon: Clock },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeInSection key={i} delay={i * 0.1}>
                  <motion.div 
                    whileHover={{ y: -4, borderColor: "rgba(194,169,107,0.4)", backgroundColor: "hsl(var(--secondary)/0.5)" }}
                    className="bg-card border border-border p-8 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-6 transition-colors"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary shrink-0 border border-primary/20">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-foreground mb-2">{item.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEW TESTIMONIALS SECTION */}
      <Testimonials />

      {/* NEW AIRLINES STRIP */}
      <AirlinesStrip />

      {/* FINAL CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-background to-transparent"></div>
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-background to-transparent"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <FadeInSection direction="scale">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-gradient-gold">{t.cta.title}</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light">{t.cta.body}</p>
            <a 
              href={siteConfig.whatsapp.general}
              className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground font-bold rounded-full hover:scale-105 transition-transform shadow-xl shadow-primary/30 text-lg animate-glow"
            >
              <CheckCircle className="w-6 h-6" />
              {t.cta.button}
            </a>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
