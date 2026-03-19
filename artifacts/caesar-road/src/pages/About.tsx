import React from 'react';
import { Shield, Star, Heart, Globe } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/i18n/LanguageContext';
import { FadeInSection } from '@/components/FadeInSection';

export default function About() {
  const { t, lang } = useLanguage();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const isRtl = lang === 'ar';

  const icons = [Shield, Star, Heart, Globe];

  return (
    <div className="w-full bg-background min-h-screen overflow-hidden pb-0">

      {/* 1. HERO — stays dark, full drama */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
          <img
            src={`${import.meta.env.BASE_URL}images/about-bg.png`}
            alt="About Caesar Road"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/80 bg-gradient-to-t from-background to-background/40"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <FadeInSection direction="up">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-gradient-gold">
              {t.aboutPage.title}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
              {t.aboutPage.intro}
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* 2. COMPANY STORY — light surface */}
      <section className="on-light py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeInSection direction="right">
              <p className="text-sm font-bold tracking-widest text-primary uppercase mb-4">Our Story</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                {isRtl ? 'رحلتنا في عالم السفر' : 'A Journey Built on Trust'}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                {t.aboutPage.story}
              </p>
              <div className="flex gap-4">
                <div className="px-6 py-5 bg-card border border-border rounded-2xl shadow-sm text-center">
                  <div className="text-3xl font-bold text-primary mb-1">10+</div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {isRtl ? 'سنوات خبرة' : 'Years Experience'}
                  </div>
                </div>
                <div className="px-6 py-5 bg-card border border-border rounded-2xl shadow-sm text-center">
                  <div className="text-3xl font-bold text-primary mb-1">50K+</div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {isRtl ? 'مسافر سعيد' : 'Happy Travelers'}
                  </div>
                </div>
                <div className="px-6 py-5 bg-card border border-border rounded-2xl shadow-sm text-center">
                  <div className="text-3xl font-bold text-primary mb-1">3</div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {isRtl ? 'فروع' : 'Branches'}
                  </div>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection direction="left" className="relative h-full min-h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 to-accent/5 rounded-3xl transform rotate-2 shadow-xl"></div>
              <div className="absolute inset-0 bg-card border border-border rounded-3xl flex items-center justify-center p-12 shadow-sm">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl animate-float">
                  <span className="text-primary-foreground font-bold text-6xl">C</span>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION — mid-dark island for contrast */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/8 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeInSection>
            <div className="glass-card rounded-3xl p-10 md:p-16 relative overflow-hidden border border-primary/10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-12 items-center relative z-10">
                <div className="text-center md:text-start">
                  <h3 className="text-2xl font-bold text-foreground mb-4 text-gradient-gold">{t.aboutPage.missionTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{t.aboutPage.missionText}</p>
                </div>

                <div className="hidden md:block w-px h-full bg-gradient-to-b from-transparent via-primary/50 to-transparent"></div>
                <div className="md:hidden h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

                <div className="text-center md:text-start">
                  <h3 className="text-2xl font-bold text-foreground mb-4 text-gradient-gold">{t.aboutPage.visionTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{t.aboutPage.visionText}</p>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 4. BRAND JOURNEY / TIMELINE — light surface */}
      <section className="on-light py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">
              {isRtl ? 'رحلتنا' : 'Our Journey'}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t.aboutPage.timelineTitle}</h2>
          </FadeInSection>

          <div className="relative">
            <div className="hidden md:block absolute top-6 left-0 right-0 h-1 bg-border rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className={`h-full bg-primary ${isRtl ? 'origin-right' : 'origin-left'}`}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {t.aboutPage.timeline.map((item, idx) => (
                <FadeInSection key={idx} delay={idx * 0.2}>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-card border-4 border-primary rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(194,169,107,0.25)]">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-3">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORE VALUES — warm surface */}
      <section className="on-warm py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <p className="text-sm font-bold tracking-widest text-primary uppercase mb-3">
              {isRtl ? 'ما نؤمن به' : 'What We Stand For'}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t.aboutPage.valuesTitle}</h2>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.aboutPage.valuesDesc.map((val, i) => {
              const Icon = icons[i];
              return (
                <FadeInSection key={i} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -5, borderColor: "rgba(194,169,107,0.35)" }}
                    className="bg-card border border-border p-8 rounded-2xl text-center h-full flex flex-col items-center group shadow-sm"
                  >
                    <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/15 transition-colors border border-border">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-3">{val.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{val.desc}</p>
                  </motion.div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PRESENCE BAND — back to dark gold, dramatic ending */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4xKSIvPjwvc3ZnPg==')] opacity-50"></div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10 drop-shadow-md">
                {t.aboutPage.presenceTitle}
              </h2>
              <div className="flex flex-wrap justify-center gap-6 md:gap-12 relative z-10 text-xl md:text-2xl font-semibold opacity-90 tracking-wider">
                <span>Dubai</span>
                <span>•</span>
                <span>Erbil</span>
                <span>•</span>
                <span>Homs</span>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

    </div>
  );
}
