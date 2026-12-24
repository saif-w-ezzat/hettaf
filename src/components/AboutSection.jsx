import React from 'react';
import { Compass, Eye } from 'lucide-react';
import AnimatedReveal from './AnimatedReveal';

export default function AboutSection({ t, theme, lang }) {
  const isDark = theme === 'dark';

  return (
    <section id="about" className={`relative w-full max-w-full overflow-hidden py-14 sm:py-20 md:py-24 transition-colors duration-500 ${
      isDark ? 'text-white' : 'text-hettaf-charcoal'
    }`}>
      <div className="pointer-events-none absolute -top-20 left-[12%] w-[420px] h-[280px] rounded-full blur-3xl bg-hettaf-camel/15 animate-ambient-breathe" aria-hidden="true" />
      <div className="container-luxury relative z-10">
        
        {/* Label */}
        <AnimatedReveal direction="up" className="mb-3 sm:mb-4">
          <span className={`text-xs uppercase tracking-widest font-bold inline-block ${
            isDark ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
          }`}>
            {t.about.badge}
          </span>
        </AnimatedReveal>

        {/* Two-Column Responsive Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 mb-10 sm:mb-14">
          <AnimatedReveal direction="up" className="lg:col-span-7">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.25] sm:leading-tight">
              {t.about.title}
            </h2>
          </AnimatedReveal>
          <AnimatedReveal direction="up" delay={120} className="lg:col-span-5 flex flex-col justify-center space-y-4">
            <p className={`text-sm sm:text-base leading-relaxed font-normal ${
              isDark ? 'text-gray-200' : 'text-[#3F3A32]'
            }`}>
              {t.about.description1}
            </p>
            <p className={`text-xs sm:text-sm leading-relaxed font-light ${
              isDark ? 'text-gray-400' : 'text-[#5C554A]'
            }`}>
              {t.about.description2}
            </p>
          </AnimatedReveal>
        </div>

        {/* Equal-Height Mission and Vision Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 items-stretch mb-8 sm:mb-10">
          
          {/* Mission Card */}
          <AnimatedReveal direction="up" delay={150} className="h-full">
            <div className={`p-7 sm:p-9 md:p-10 rounded-[2rem] h-full flex flex-col justify-start transition-all duration-500 hover:-translate-y-1.5 relative overflow-hidden ${
              isDark ? 'glass-surface-dark' : 'glass-surface-light'
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <span className={`text-xs sm:text-sm uppercase tracking-widest font-bold ${
                  isDark ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
                }`}>
                  {t.about.missionTitle}
                </span>
              </div>
              <p className={`text-base sm:text-lg font-normal leading-relaxed sm:leading-loose ${
                isDark ? 'text-gray-100' : 'text-hettaf-charcoal'
              }`}>
                {t.about.missionText}
              </p>
            </div>
          </AnimatedReveal>

          {/* Vision Card */}
          <AnimatedReveal direction="up" delay={230} className="h-full">
            <div className={`p-7 sm:p-9 md:p-10 rounded-[2rem] h-full flex flex-col justify-start transition-all duration-500 hover:-translate-y-1.5 relative overflow-hidden ${
              isDark ? 'glass-surface-dark' : 'glass-surface-light'
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <span className={`text-xs sm:text-sm uppercase tracking-widest font-bold ${
                  isDark ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
                }`}>
                  {t.about.visionTitle}
                </span>
              </div>
              <p className={`text-base sm:text-lg font-normal leading-relaxed sm:leading-loose ${
                isDark ? 'text-gray-100' : 'text-hettaf-charcoal'
              }`}>
                {t.about.visionText}
              </p>
            </div>
          </AnimatedReveal>

        </div>

        {/* Clean Centered Legal Bar */}
        <AnimatedReveal direction="up" delay={200} className={`flex items-center justify-center pt-6 border-t ${
          isDark ? 'border-white/10' : 'border-hettaf-taupe/20'
        }`}>
          <span className={`text-[11px] sm:text-xs font-medium tracking-wide ${
            isDark ? 'text-gray-400' : 'text-[#5C554A]'
          }`}>
            {lang === 'ar' ? 'سجل تجاري رقم: 1234567890 • الرياض، المملكة العربية السعودية' : 'Commercial Registration No: 1234567890 • Riyadh, KSA'}
          </span>
        </AnimatedReveal>

      </div>
    </section>
  );
}
