import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, Landmark, Calendar, ArrowUpRight, Check, Percent } from 'lucide-react';
import AnimatedReveal from './AnimatedReveal';

export default function InvestmentCalculator({ t, theme, lang, onOpenContact }) {
  const [propertyPrice, setPropertyPrice] = useState(2500000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [tenureYears, setTenureYears] = useState(20);

  // Real Hettaf Villas quick presets (indicative estimates)
  const presets = [
    { nameAr: "فيلا 1 (فناء جانبي)", nameEn: "Villa 1 (Side Courtyard)", price: 1500000 },
    { nameAr: "فيلا 2 (واجهات حجرية)", nameEn: "Villa 2 (Stone Facade)", price: 1650000 },
    { nameAr: "فيلا 3 (روف وسكاي تيراس)", nameEn: "Villa 3 (Sky Terrace)", price: 1950000 },
  ];

  // Calculations
  const { downPaymentAmount, loanPrincipal, monthlyPayment, annualYield, fiveYearGain } = useMemo(() => {
    const down = Math.round(propertyPrice * (downPaymentPercent / 100));
    const principal = propertyPrice - down;
    const annualRate = 0.0385; // 3.85% competitive APR benchmark
    const monthlyRate = annualRate / 12;
    const numberOfMonths = tenureYears * 12;

    const monthly = principal > 0
      ? Math.round(
          (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) /
          (Math.pow(1 + monthlyRate, numberOfMonths) - 1)
        )
      : 0;

    const yieldAmount = Math.round(propertyPrice * 0.095); // 9.5% annual ROI
    const growthAmount = Math.round(propertyPrice * (Math.pow(1.075, 5) - 1)); // 7.5% annual capital appreciation over 5 yrs

    return {
      downPaymentAmount: down,
      loanPrincipal: principal,
      monthlyPayment: monthly,
      annualYield: yieldAmount,
      fiveYearGain: growthAmount,
    };
  }, [propertyPrice, downPaymentPercent, tenureYears]);

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatYears = (yrs) => {
    if (lang !== 'ar') return `${yrs} ${t.calculator.years}`;
    return yrs <= 10 ? `${yrs} سنوات` : `${yrs} سنة`;
  };

  const sliderPercent = ((propertyPrice - 800000) / (10000000 - 800000)) * 100;

  return (
    <section id="calculator" className={`relative w-full max-w-full overflow-hidden py-14 sm:py-20 md:py-24 transition-colors duration-500 ${
      theme === 'dark' ? 'bg-hettaf-charcoal text-white' : 'bg-white text-hettaf-charcoal'
    }`}>
      <div className="pointer-events-none absolute top-24 right-[8%] w-[440px] h-[300px] rounded-full blur-3xl bg-hettaf-camel/15 animate-ambient-breathe" aria-hidden="true" />
      <div className="container-luxury relative z-10">
        
        {/* Section Header */}
        <AnimatedReveal direction="up" className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 px-2">
          <span className={`text-xs uppercase tracking-widest font-bold block mb-2 ${
            theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
          }`}>
            {t.calculator.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
            {t.calculator.title}
          </h2>
          <p className={`text-xs sm:text-base font-light leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {t.calculator.subtitle}
          </p>
        </AnimatedReveal>

        {/* Quick Model Presets */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 max-w-4xl mx-auto px-2">
          {presets.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setPropertyPrice(item.price)}
              className={`text-xs sm:text-sm px-4 py-2 rounded-full border transition-all duration-300 ${
                propertyPrice === item.price
                  ? 'bg-hettaf-camel text-hettaf-obsidian border-hettaf-camel font-bold shadow-md'
                  : theme === 'dark'
                  ? 'bg-hettaf-surfaceDark/70 border-hettaf-borderDark text-gray-300 hover:border-hettaf-camel/40'
                  : 'bg-hettaf-alabaster border-hettaf-borderLight text-gray-700 hover:border-hettaf-camel/40'
              }`}
            >
              <span>{lang === 'ar' ? item.nameAr : item.nameEn}</span>
              <span className="opacity-75 text-[11px] ms-1.5 font-sans">
                ({formatNumber(item.price)} {t.calculator.sar})
              </span>
            </button>
          ))}
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Controls Column (7 cols) */}
          <div className={`lg:col-span-7 p-6 sm:p-9 rounded-[2rem] flex flex-col justify-between transition-all duration-500 ${
            theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
          }`}>
            
            <div className="space-y-8">
              
              {/* Property Value Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-hettaf-taupe flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-hettaf-camel" />
                    <span>{t.calculator.propPrice}</span>
                  </label>
                  <span dir="ltr" className="text-xl sm:text-2xl font-bold font-heading text-hettaf-camel tabular-nums">
                    {formatNumber(propertyPrice)} <span className="text-xs font-normal text-gray-500">{t.calculator.sar}</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={800000}
                  max={10000000}
                  step={50000}
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full hettaf-slider cursor-pointer"
                  style={{
                    background: `linear-gradient(${lang === 'ar' ? 'to left' : 'to right'}, #C4B095 ${sliderPercent}%, rgba(196, 176, 149, 0.25) ${sliderPercent}%)`,
                  }}
                />
                <div className="flex justify-between text-[11px] text-gray-500 mt-1.5 tabular-nums" dir="ltr">
                  <span>800,000 {t.calculator.sar}</span>
                  <span>5,000,000 {t.calculator.sar}</span>
                  <span>10,000,000+ {t.calculator.sar}</span>
                </div>
              </div>

              {/* Down Payment Buttons */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-hettaf-taupe flex items-center gap-2">
                    <Percent className="w-4 h-4 text-hettaf-camel" />
                    <span>{t.calculator.downPayment}</span>
                  </label>
                  <span dir="ltr" className="text-base sm:text-lg font-bold tabular-nums">
                    {formatNumber(downPaymentAmount)} <span className="text-xs font-normal text-gray-500">{t.calculator.sar}</span> ({downPaymentPercent}%)
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[10, 15, 20, 30].map((pct) => (
                    <button
                      key={pct}
                      onClick={() => setDownPaymentPercent(pct)}
                      className={`py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all ${
                        downPaymentPercent === pct
                          ? 'bg-hettaf-camel text-hettaf-obsidian border-hettaf-camel shadow-md'
                          : theme === 'dark'
                          ? 'bg-hettaf-charcoal border-hettaf-borderDark hover:border-hettaf-camel/50'
                          : 'bg-white border-hettaf-borderLight hover:border-hettaf-camel/50'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Financing Tenure */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-hettaf-taupe flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-hettaf-camel" />
                    <span>{t.calculator.tenure}</span>
                  </label>
                  <span className="text-base sm:text-lg font-bold">
                    {formatYears(tenureYears)}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[10, 15, 20, 25].map((yrs) => (
                    <button
                      key={yrs}
                      onClick={() => setTenureYears(yrs)}
                      className={`py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all ${
                        tenureYears === yrs
                          ? 'bg-hettaf-camel text-hettaf-obsidian border-hettaf-camel shadow-md'
                          : theme === 'dark'
                          ? 'bg-hettaf-charcoal border-hettaf-borderDark hover:border-hettaf-camel/50'
                          : 'bg-white border-hettaf-borderLight hover:border-hettaf-camel/50'
                      }`}
                    >
                      {formatYears(yrs)}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <p className="text-[11px] text-gray-400 font-light mt-8 pt-4 border-t border-gray-200/10">
              {t.calculator.disclaimer}
            </p>

          </div>

          {/* Results Column (5 cols) — Harmonized Glass Surface in Both Modes */}
          <div className={`lg:col-span-5 flex flex-col justify-between p-6 sm:p-9 rounded-[2rem] relative overflow-hidden group transition-all duration-500 ${
            theme === 'dark' ? 'glass-surface-dark text-white' : 'glass-surface-light text-hettaf-charcoal'
          }`}>
            
            {/* Ambient Gold Glow Background */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-hettaf-camel/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-hettaf-sand/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              <div className="flex items-center gap-2.5 text-hettaf-camel text-xs font-bold uppercase tracking-wider">
                <Calculator className="w-4 h-4" />
                <span>{lang === 'ar' ? 'التقديرات المالية المعتمدة' : 'Verified Financial Estimates'}</span>
              </div>

              {/* Monthly Payment Hero Box */}
              <div className={`p-5 sm:p-6 rounded-2xl border backdrop-blur-sm ${
                theme === 'dark'
                  ? 'bg-white/5 border-hettaf-camel/25'
                  : 'bg-hettaf-camel/15 border-hettaf-camel/35'
              }`}>
                <span className={`block text-xs uppercase tracking-wider font-medium mb-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-hettaf-deepTaupe'
                }`}>
                  {t.calculator.monthlyInstallment}
                </span>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span dir="ltr" className={`text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading tracking-tight tabular-nums ${
                    theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-charcoal'
                  }`}>
                    {formatNumber(monthlyPayment)}
                  </span>
                  <span className={`text-sm font-semibold ${
                    theme === 'dark' ? 'text-gray-300' : 'text-hettaf-taupe'
                  }`}>
                    {t.calculator.sar} / {lang === 'ar' ? 'شهرياً' : 'month'}
                  </span>
                </div>
              </div>

              {/* Yield and Financed Stats */}
              <div className="space-y-3">
                <div className={`flex items-center justify-between gap-2 p-3.5 rounded-xl border text-xs sm:text-sm ${
                  theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/70 border-hettaf-taupe/15'
                }`}>
                  <span className={`flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    <TrendingUp className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t.calculator.projectedRoi}</span>
                  </span>
                  <span dir="ltr" className="font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap tabular-nums">
                    +{formatNumber(annualYield)} {t.calculator.sar}
                  </span>
                </div>

                <div className={`flex items-center justify-between gap-2 p-3.5 rounded-xl border text-xs sm:text-sm ${
                  theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/70 border-hettaf-taupe/15'
                }`}>
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                    {t.calculator.totalFinanced}
                  </span>
                  <span dir="ltr" className="font-bold whitespace-nowrap tabular-nums">
                    {formatNumber(loanPrincipal)} {t.calculator.sar}
                  </span>
                </div>

                <div className={`flex items-center justify-between gap-2 p-3.5 rounded-xl border text-xs sm:text-sm ${
                  theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/70 border-hettaf-taupe/15'
                }`}>
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                    {lang === 'ar' ? 'النمو الرأسمالي المقدر (5 سنوات)' : 'Projected 5-Yr Capital Gain'}
                  </span>
                  <span dir="ltr" className={`font-bold whitespace-nowrap tabular-nums ${
                    theme === 'dark' ? 'text-hettaf-sand' : 'text-hettaf-deepTaupe'
                  }`}>
                    +{formatNumber(fiveYearGain)} {t.calculator.sar}
                  </span>
                </div>
              </div>

            </div>

            {/* CTA */}
            <div className={`relative z-10 pt-6 mt-6 border-t ${
              theme === 'dark' ? 'border-white/10' : 'border-hettaf-taupe/15'
            }`}>
              <button
                onClick={onOpenContact}
                className="w-full bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-bold py-3.5 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] gold-glow-hover"
              >
                <span>{t.calculator.requestPlan}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}