import React from 'react';
import { Trees, Cpu, Sparkles, ShieldCheck } from 'lucide-react';
import AnimatedReveal from './AnimatedReveal';

export default function CommunitiesSection({ t, theme }) {
  const features = [
    { title: t.communities.feat1Title, desc: t.communities.feat1Desc, icon: Trees },
    { title: t.communities.feat2Title, desc: t.communities.feat2Desc, icon: Cpu },
    { title: t.communities.feat3Title, desc: t.communities.feat3Desc, icon: Sparkles },
    { title: t.communities.feat4Title, desc: t.communities.feat4Desc, icon: ShieldCheck },
  ];

  return (
    <section id="communities" className={`relative w-full max-w-full overflow-hidden py-14 sm:py-20 md:py-24 transition-colors duration-500 ${
      theme === 'dark' ? 'bg-hettaf-charcoal text-white' : 'bg-white text-hettaf-charcoal'
    }`}>
      <div className="pointer-events-none absolute top-20 left-[10%] w-[460px] h-[300px] rounded-full blur-3xl bg-hettaf-sand/15 animate-ambient-breathe" aria-hidden="true" />
      <div className="container-luxury relative z-10">
        
        {/* Header */}
        <AnimatedReveal direction="up" className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 px-2">
          <span className={`text-xs uppercase tracking-widest font-bold block mb-2 ${
            theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
          }`}>
            {t.communities.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight mb-4 leading-tight">
            {t.communities.title}
          </h2>
          <p className={`text-xs sm:text-base font-light leading-relaxed sm:leading-loose ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t.communities.subtitle}
          </p>
        </AnimatedReveal>

        {/* 4 Pillars Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12 items-stretch">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <AnimatedReveal key={idx} direction="up" delay={idx * 100}>
                <div
                  className={`p-6 sm:p-8 rounded-[1.75rem] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between h-full group ${
                    theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
                  }`}
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-hettaf-camel/15 text-hettaf-camel flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold mb-2.5 tracking-tight group-hover:text-hettaf-camel transition-colors">
                      {feat.title}
                    </h3>
                    <p className={`text-xs sm:text-sm font-light leading-relaxed ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </AnimatedReveal>
            );
          })}
        </div>

        {/* Cinematic Master Banner */}
        <AnimatedReveal direction="up" delay={200}>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl w-full min-h-[260px] sm:min-h-[360px] sm:aspect-[21/9] bg-hettaf-obsidian group">
            <picture>
              <source media="(max-width: 640px)" srcSet="/images/lifestyle_terrace_mobile.webp" type="image/webp" />
              <source srcSet="/images/lifestyle_terrace.webp" type="image/webp" />
              <img
                src="/images/lifestyle_terrace.webp"
                alt="Hettaf Sky Terrace Lifestyle"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/90 via-black/55 to-transparent pointer-events-none" />
            
            <div className="absolute inset-0 flex items-center p-6 sm:p-12 md:p-16 text-white max-w-xl">
              <div>
                <span className="text-[11px] sm:text-xs uppercase tracking-widest text-hettaf-camel font-semibold block mb-2 sm:mb-3">
                  {t.communities.bannerBadge}
                </span>
                <h3 className="text-xl sm:text-3xl md:text-4xl font-normal leading-snug sm:leading-tight mb-3 sm:mb-4">
                  {t.communities.bannerTitle}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                  {t.communities.bannerDesc}
                </p>
              </div>
            </div>
          </div>
        </AnimatedReveal>

      </div>
    </section>
  );
}
