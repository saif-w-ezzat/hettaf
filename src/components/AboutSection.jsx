import React from 'react';
import { Download, ArrowUpRight } from 'lucide-react';
import AnimatedReveal from './AnimatedReveal';

export default function AboutSection({ t, theme, lang }) {
  return (
    <section id="about" className={`w-full max-w-full overflow-hidden py-20 sm:py-28 md:py-36 transition-colors duration-500 ${
      theme === 'dark' ? 'bg-hettaf-charcoal text-white' : 'bg-white text-hettaf-charcoal'
    }`}>
      <div className="container-luxury">
        
        {/* Label */}
        <AnimatedReveal direction="up" className="mb-4 sm:mb-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-hettaf-camel inline-block">
            {t.about.badge}
          </span>
        </AnimatedReveal>

        {/* Two-Column Responsive Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 mb-16 sm:mb-24">
          <AnimatedReveal direction="up" className="lg:col-span-7">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-[1.25] sm:leading-tight">
              {t.about.title}
            </h2>
          </AnimatedReveal>
          <AnimatedReveal direction="up" delay={150} className="lg:col-span-5 flex flex-col justify-between space-y-4 sm:space-y-6">
            <p className={`text-sm sm:text-base md:text-lg leading-relaxed font-light ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t.about.description1}
            </p>
            <p className={`text-xs sm:text-sm leading-relaxed font-light ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {t.about.description2}
            </p>
          </AnimatedReveal>
        </div>

        {/* Mission and Vision Architectural Cards with generous padding */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-14 sm:mb-20">
          
          {/* Mission Card */}
          <AnimatedReveal direction="up" delay={200}>
            <div className={`p-6 sm:p-10 md:p-12 rounded-3xl border transition-all duration-500 hover:-translate-y-1 ${
              theme === 'dark'
                ? 'bg-hettaf-surfaceDark border-hettaf-borderDark hover:border-hettaf-camel/40 hover:shadow-2xl'
                : 'bg-hettaf-alabaster border-hettaf-borderLight hover:border-hettaf-taupe/40 hover:shadow-xl'
            }`}>
              <span className="text-xs uppercase tracking-widest font-semibold text-hettaf-taupe block mb-4">
                {t.about.missionTitle}
              </span>
              <p className={`text-base sm:text-lg md:text-xl font-light leading-relaxed sm:leading-loose ${
                theme === 'dark' ? 'text-gray-200' : 'text-hettaf-charcoal'
              }`}>
                {t.about.missionText}
              </p>
            </div>
          </AnimatedReveal>

          {/* Vision Card */}
          <AnimatedReveal direction="up" delay={300}>
            <div className={`p-6 sm:p-10 md:p-12 rounded-3xl border transition-all duration-500 hover:-translate-y-1 ${
              theme === 'dark'
                ? 'bg-hettaf-surfaceDark border-hettaf-borderDark hover:border-hettaf-camel/40 hover:shadow-2xl'
                : 'bg-hettaf-alabaster border-hettaf-borderLight hover:border-hettaf-taupe/40 hover:shadow-xl'
            }`}>
              <span className="text-xs uppercase tracking-widest font-semibold text-hettaf-camel block mb-4">
                {t.about.visionTitle}
              </span>
              <p className={`text-base sm:text-lg md:text-xl font-light leading-relaxed sm:leading-loose ${
                theme === 'dark' ? 'text-gray-200' : 'text-hettaf-charcoal'
              }`}>
                {t.about.visionText}
              </p>
            </div>
          </AnimatedReveal>

        </div>

        {/* Action Row */}
        <AnimatedReveal direction="up" delay={250} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 sm:pt-8 border-t border-gray-200/20">
          <a
            href="/brand/hettaf_profile.pdf"
            download="Hettaf_Real_Estate_Profile.pdf"
            className="flex items-center gap-2 text-xs sm:text-sm font-bold text-hettaf-camel hover:text-hettaf-sand transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-hettaf-camel/15 flex items-center justify-center transition-transform group-hover:scale-110">
              <Download className="w-4 h-4 text-hettaf-camel" />
            </div>
            <span>{t.about.downloadBrochure}</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <span className="text-[11px] sm:text-xs text-gray-400">
            {lang === 'ar' ? 'سجل تجاري رقم: 1234567890 • الرياض، المملكة العربية السعودية' : 'Commercial Registration No: 1234567890 • Riyadh, KSA'}
          </span>
        </AnimatedReveal>

      </div>
    </section>
  );
}
