import React from 'react';
import { ArrowUpRight, TrendingUp, ShieldCheck } from 'lucide-react';
import AnimatedReveal from './AnimatedReveal';
import { useCountUp } from '../hooks/useCountUp';

export default function InvestorsSection({ t, theme, onOpenContact }) {
  const [roiCount, roiRef] = useCountUp(9.5, { duration: 1600, decimals: 1 });

  return (
    <section id="investors" className={`w-full max-w-full overflow-hidden py-20 sm:py-28 md:py-36 border-t transition-colors duration-500 ${
      theme === 'dark'
        ? 'bg-hettaf-obsidian border-hettaf-borderDark text-white'
        : 'bg-hettaf-alabaster border-hettaf-borderLight text-hettaf-charcoal'
    }`}>
      <div className="container-luxury">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center">
          
          {/* Text Info */}
          <AnimatedReveal direction="up" className="lg:col-span-7">
            <span className="text-xs uppercase tracking-widest font-semibold text-hettaf-camel block mb-2 sm:mb-3">
              {t.investors.badge}
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight mb-5 sm:mb-7 leading-tight">
              {t.investors.title}
            </h2>
            <p className={`text-sm sm:text-base md:text-lg font-light leading-relaxed sm:leading-loose mb-8 sm:mb-10 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {t.investors.text}
            </p>

            <button
              onClick={onOpenContact}
              className="bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-bold text-xs uppercase px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 flex items-center gap-2 group shadow-md hover:shadow-xl hover:scale-[1.02] gold-glow-hover"
            >
              <span>{t.investors.fundButton}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </AnimatedReveal>

          {/* Metric Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            <AnimatedReveal direction="up" delay={150}>
              <div className={`p-6 sm:p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-1.5 h-full ${
                theme === 'dark'
                  ? 'bg-hettaf-surfaceDark border-hettaf-borderDark hover:border-hettaf-camel/40 hover:shadow-2xl'
                  : 'bg-white border-hettaf-borderLight hover:border-hettaf-taupe/40 hover:shadow-xl'
              }`}>
                <div className="w-12 h-12 rounded-2xl bg-hettaf-camel/15 text-hettaf-camel flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-xl sm:text-2xl font-bold block mb-1 font-heading text-hettaf-camel">
                  {t.investors.statFunds}
                </span>
                <span className={`text-xs font-light leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {t.investors.statFundsDesc}
                </span>
              </div>
            </AnimatedReveal>

            <AnimatedReveal direction="up" delay={250}>
              <div ref={roiRef} className={`p-6 sm:p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-1.5 h-full ${
                theme === 'dark'
                  ? 'bg-hettaf-surfaceDark border-hettaf-borderDark hover:border-hettaf-camel/40 hover:shadow-2xl'
                  : 'bg-white border-hettaf-borderLight hover:border-hettaf-taupe/40 hover:shadow-xl'
              }`}>
                <div className="w-12 h-12 rounded-2xl bg-hettaf-taupe/15 text-hettaf-taupe flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div className="flex items-baseline gap-0.5 mb-1">
                  <span className="text-2xl sm:text-3xl font-bold font-heading text-hettaf-camel tabular-nums">
                    {roiCount}
                  </span>
                  <span className="text-lg font-bold font-heading text-hettaf-camel">%</span>
                </div>
                <span className={`text-xs font-light leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {t.investors.statRoi}
                </span>
              </div>
            </AnimatedReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
