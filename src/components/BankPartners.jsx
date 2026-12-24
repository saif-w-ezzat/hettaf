import React from 'react';
import { ShieldCheck, Droplets, Sparkles, Building2, CheckCircle2 } from 'lucide-react';
import AnimatedReveal from './AnimatedReveal';

export default function BankPartners({ t, theme, lang }) {
  const bankPartners = [
    { nameAr: "مصرف الراجحي", nameEn: "Al Rajhi Bank", tag: "Al Rajhi" },
    { nameAr: "البنك الأهلي السعودي", nameEn: "SNB", tag: "SNB" },
    { nameAr: "بنك الرياض", nameEn: "Riyad Bank", tag: "Riyad" },
    { nameAr: "مصرف الإنماء", nameEn: "Alinma Bank", tag: "Alinma" },
    { nameAr: "البنك السعودي الأول", nameEn: "SAB", tag: "SAB" },
  ];

  const regulatoryBadges = [
    { labelAr: "الهيئة العامة للعقار (فال)", labelEn: "REGA Licensed", code: "Fal: 1234567890" },
    { labelAr: "برنامج وافي للبيع على الخارطة", labelEn: "Wafi Accredited", code: "Wafi Certified" },
    { labelAr: "كود البناء السعودي المعتمد", labelEn: "Saudi Building Code", code: "SBC Compliant" },
    { labelAr: "حساب ضمان بنكي مستقل", labelEn: "Dedicated Escrow", code: "Escrow Protected" },
  ];

  const guarantees = [
    {
      icon: ShieldCheck,
      title: t.partners.guarantee1Title,
      desc: t.partners.guarantee1Desc,
    },
    {
      icon: Droplets,
      title: t.partners.guarantee2Title,
      desc: t.partners.guarantee2Desc,
    },
    {
      icon: Sparkles,
      title: t.partners.guarantee3Title,
      desc: t.partners.guarantee3Desc,
    },
    {
      icon: Building2,
      title: t.partners.guarantee4Title,
      desc: t.partners.guarantee4Desc,
    },
  ];

  return (
    <section id="partners" className={`relative w-full max-w-full overflow-hidden py-14 sm:py-20 md:py-24 transition-colors duration-500 border-t ${
      theme === 'dark' 
        ? 'bg-hettaf-obsidian border-hettaf-borderDark/40 text-white' 
        : 'bg-hettaf-alabaster border-hettaf-borderLight/60 text-hettaf-charcoal'
    }`}>
      <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full blur-3xl bg-hettaf-camel/15 animate-ambient-breathe" aria-hidden="true" />
      <div className="container-luxury relative z-10">
        
        {/* Section Header */}
        <AnimatedReveal direction="up" className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 px-2">
          <span className={`text-xs uppercase tracking-widest font-bold block mb-2 ${
            theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
          }`}>
            {t.partners.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
            {t.partners.title}
          </h2>
          <p className={`text-xs sm:text-base font-light leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t.partners.subtitle}
          </p>
        </AnimatedReveal>

        {/* 4 Guarantees Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-12 items-stretch">
          {guarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <AnimatedReveal key={idx} direction="up" delay={idx * 100}>
                <div className={`p-6 sm:p-7 rounded-[1.75rem] transition-all duration-300 hover:-translate-y-1.5 h-full ${
                  theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
                }`}>
                  <div className="w-12 h-12 rounded-xl bg-hettaf-camel/15 text-hettaf-camel flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className={`text-xs sm:text-sm font-light leading-relaxed ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {item.desc}
                  </p>
                </div>
              </AnimatedReveal>
            );
          })}
        </div>

        {/* Bank & Regulatory Ecosystem Strip */}
        <AnimatedReveal direction="up" delay={200}>
          <div className={`p-6 sm:p-10 rounded-[2rem] transition-all duration-500 ${
            theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
          }`}>
            
            {/* Top: Accredited Saudi Banks */}
            <div className="mb-8 pb-8 border-b border-gray-200/10">
              <span className="block text-center text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-hettaf-taupe mb-6">
                {lang === 'ar' ? 'حلول تمويل عقاري معتمدة بالشراكة مع كبرى البنوك السعودية' : 'Pre-Approved Mortgages in Partnership with Top Saudi Banks'}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
                {bankPartners.map((bank, idx) => (
                  <div
                    key={idx}
                    className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border text-xs sm:text-sm font-semibold transition-all duration-300 hover:border-hettaf-camel hover:scale-105 ${
                      theme === 'dark'
                        ? 'bg-hettaf-obsidian/70 border-hettaf-borderDark text-gray-200'
                        : 'bg-hettaf-alabaster border-hettaf-borderLight text-hettaf-charcoal'
                    }`}
                  >
                    <span>{lang === 'ar' ? bank.nameAr : bank.nameEn}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom: Regulatory & Compliance Badges */}
            <div>
              <span className="block text-center text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-hettaf-taupe mb-6">
                {lang === 'ar' ? 'اعتمادات رسمية وحوكمة رقابية صارمة' : 'Institutional Compliance & Regulatory Accreditations'}
              </span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {regulatoryBadges.map((badge, idx) => (
                  <div
                    key={idx}
                    className={`p-3 sm:p-4 rounded-xl border text-center flex flex-col items-center justify-center gap-1 ${
                      theme === 'dark'
                        ? 'bg-black/30 border-white/5'
                        : 'bg-gray-50 border-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-emerald-500 text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{badge.code}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-medium">
                      {lang === 'ar' ? badge.labelAr : badge.labelEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </AnimatedReveal>

      </div>
    </section>
  );
}