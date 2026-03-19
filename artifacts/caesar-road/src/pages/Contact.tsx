import React from 'react';
import { MessageCircle, MapPin, Instagram, Facebook, Youtube, Linkedin, Phone } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { siteConfig } from '@/config/site';
import { FadeInSection } from '@/components/FadeInSection';

export default function Contact() {
  const { t, lang } = useLanguage();

  return (
    <div className="w-full pt-28 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeInSection className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-gradient-gold">
            {t.contactPage.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-4">
            {t.contactPage.subtitle}
          </p>
          <div className="inline-flex items-center gap-2 text-sm text-primary bg-primary/10 px-4 py-2 rounded-full">
            <MessageCircle className="w-4 h-4" />
            {t.contactPage.whatsappNote}
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Quick Contact Options */}
          <div className="lg:col-span-8 space-y-6">
            {siteConfig.branches.map((branch, index) => {
              const branchData = branch[lang];
              const waLink = siteConfig.whatsapp[branch.id as keyof typeof siteConfig.whatsapp];
              const phLink = siteConfig.phone[branch.id as keyof typeof siteConfig.phone];
              
              return (
                <FadeInSection key={branch.id} delay={index * 0.1}>
                  <div className="bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center justify-between hover:border-primary/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">{branchData.city} Branch</h3>
                        <p className="text-sm text-muted-foreground">{branchData.hours}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                       <a 
                        href={phLink}
                        className="px-6 py-3 bg-secondary text-foreground font-medium rounded-xl hover:bg-secondary/80 transition-colors flex items-center gap-2 border border-border"
                      >
                        <Phone className="w-4 h-4" />
                        {t.branchesPage.callBtn}
                      </a>
                      <a 
                        href={waLink}
                        className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:bg-accent transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {t.branchesPage.waBtn}
                      </a>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>

          {/* Social Links Panel */}
          <div className="lg:col-span-4">
            <FadeInSection delay={0.3}>
              <div className="bg-secondary/30 border border-border rounded-3xl p-8 h-full">
                <h3 className="text-xl font-bold text-foreground mb-8 text-center">{t.contactPage.socialTitle}</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <a href={siteConfig.social.instagram.dubai} className="flex flex-col items-center gap-3 p-4 bg-card rounded-2xl border border-border hover:border-primary/50 transition-colors group">
                    <Instagram className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium text-foreground">Instagram</span>
                  </a>
                  <a href={siteConfig.social.facebook.dubai} className="flex flex-col items-center gap-3 p-4 bg-card rounded-2xl border border-border hover:border-primary/50 transition-colors group">
                    <Facebook className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium text-foreground">Facebook</span>
                  </a>
                  <a href={siteConfig.social.youtube} className="flex flex-col items-center gap-3 p-4 bg-card rounded-2xl border border-border hover:border-primary/50 transition-colors group">
                    <Youtube className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium text-foreground">YouTube</span>
                  </a>
                  <a href={siteConfig.social.linkedin} className="flex flex-col items-center gap-3 p-4 bg-card rounded-2xl border border-border hover:border-primary/50 transition-colors group">
                    <Linkedin className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium text-foreground">LinkedIn</span>
                  </a>
                </div>
              </div>
            </FadeInSection>
          </div>

        </div>
      </div>
    </div>
  );
}
