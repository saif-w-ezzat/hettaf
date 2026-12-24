import React from 'react';
import { useCountUp } from '../hooks/useCountUp';
import AnimatedReveal from './AnimatedReveal';

function AnimatedStatItem({ rawValue, unit, label, theme }) {
  const hasPlus = rawValue.includes('+');
  const hasPercent = rawValue.includes('%');
  const hasM = rawValue.includes('M');
  
  const numeric = parseFloat(rawValue.replace(/[^0-9.]/g, '')) || 0;
  const decimals = rawValue.includes('.') ? 1 : 0;
  
  const [current, ref] = useCountUp(numeric, { duration: 1800, decimals });

  const formatNumber = (val) => {
    if (numeric >= 1000) {
      return Number(val).toLocaleString();
    }
    return val;
  };

  return (
    <div ref={ref} className="text-center flex flex-col items-center p-3 sm:p-4 group">
      <div className="flex items-baseline justify-center gap-1 mb-2 sm:mb-3">
        {hasPlus && (
          <span className={`text-2xl sm:text-3xl font-light font-heading transition-transform group-hover:scale-110 duration-300 ${
            theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-charcoal'
          }`}>
            +
          </span>
        )}
        <span className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight font-heading tabular-nums transition-colors duration-300 ${
          theme === 'dark' ? 'text-hettaf-camel group-hover:text-hettaf-sand' : 'text-hettaf-charcoal group-hover:text-hettaf-taupe'
        }`}>
          {formatNumber(current)}
        </span>
        {hasM && (
          <span className={`text-xl sm:text-2xl font-bold font-heading ${
            theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-charcoal'
          }`}>
            M
          </span>
        )}
        {hasPercent && (
          <span className={`text-2xl sm:text-3xl font-light font-heading ${
            theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-charcoal'
          }`}>
            %
          </span>
        )}
        {unit && (
          <span className="text-xs sm:text-sm font-semibold text-hettaf-taupe mr-1 rtl:mr-1 ltr:ml-1">
            {unit}
          </span>
        )}
      </div>
      <p className={`text-xs sm:text-sm font-light max-w-[200px] sm:max-w-[220px] leading-relaxed transition-colors ${
        theme === 'dark' ? 'text-hettaf-mutedDark group-hover:text-gray-200' : 'text-hettaf-mutedLight group-hover:text-gray-800'
      }`}>
        {label}
      </p>
    </div>
  );
}

export default function StatsSection({ t, theme }) {
  const statsList = [
    t.stats.stat1,
    t.stats.stat2,
    t.stats.stat3,
    t.stats.stat4,
  ];

  return (
    <section className={`w-full max-w-full overflow-hidden py-14 sm:py-20 border-y transition-colors duration-500 relative arch-grid ${
      theme === 'dark' 
        ? 'bg-hettaf-obsidian border-hettaf-borderDark' 
        : 'bg-hettaf-alabaster border-hettaf-borderLight'
    }`}>
      {/* Soft warm glow orbs behind glassy Bento cards */}
      <div className="pointer-events-none absolute -top-20 right-[10%] w-[380px] h-[260px] rounded-full blur-3xl bg-hettaf-camel/15 animate-ambient-breathe" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 left-[8%] w-[340px] h-[240px] rounded-full blur-3xl bg-hettaf-sand/15 animate-ambient-breathe" style={{ animationDelay: '3s' }} aria-hidden="true" />
      <div className="container-luxury relative z-10">
        
        {/* Section Heading with subtle spacing */}
        <AnimatedReveal direction="up" className="text-center mb-12 sm:mb-14">
          <span className={`inline-block px-3.5 py-1 rounded-full border text-[11px] sm:text-xs uppercase tracking-widest font-bold mb-3 ${
            theme === 'dark'
              ? 'bg-hettaf-camel/10 border-hettaf-camel/25 text-hettaf-camel'
              : 'bg-hettaf-taupe/10 border-hettaf-taupe/25 text-hettaf-deepTaupe'
          }`}>
            Hettaf In Numbers
          </span>
          <h2 className={`text-xl sm:text-2xl md:text-4xl font-bold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-hettaf-charcoal'
          }`}>
            {t.stats.heading}
          </h2>
        </AnimatedReveal>

        {/* Clean Bento 4-Grid with CountUp Animation */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {statsList.map((stat, idx) => (
            <AnimatedReveal key={idx} direction="up" delay={idx * 100}>
              <div className={`rounded-[1.5rem] sm:rounded-[1.75rem] p-2 sm:p-5 transition-all duration-500 hover:-translate-y-1.5 h-full flex items-center justify-center ${
                theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
              }`}>
                <AnimatedStatItem
                  rawValue={stat.value}
                  unit={stat.unit}
                  label={stat.label}
                  theme={theme}
                />
              </div>
            </AnimatedReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
