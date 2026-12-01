import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, Landmark, Calendar, ArrowUpRight, Check, Percent } from 'lucide-react';
import AnimatedReveal from './AnimatedReveal';

export default function InvestmentCalculator({ t, theme, lang, onOpenContact }) {
  const [propertyPrice, setPropertyPrice] = useState(2500000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [tenureYears, setTenureYears] = useState(20);

  // Preset quick property types
  const presets = [
    { nameAr: "شقة فاخرة (الملقا)", nameEn: "Luxury Apartment (Al-Malqa)", price: 1850000 },
    { nameAr: "تاون هاوس (النرجس)", nameEn: "Townhouse (Al-Narjis)", price: 2400000 },
    { nameAr: "مكتب تنفيذي (طريق الملك فهد)", nameEn: "Corporate Office (King Fahd Rd)", price: 3400000 },
    { nameAr: "فيلا مستقلة (حطين)", nameEn: "Signature Villa (Hittin)", price: 5200000 },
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
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US').format(num);
  };

  return (
    <section id="calculator" className={`w-full max-w-full overflow-hidden py-20 sm:py-28 transition-colors duration-500 ${
      theme === 'dark' ? 'bg-hettaf-charcoal text-white' : 'bg-white text-hettaf-charcoal'
    }`}>
      <div className="container-luxury">
        
        {/* Section Header */}
        <AnimatedReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 px-2">
          <span className="text-xs uppercase tracking-widest font-semibold text-hettaf-camel block mb-2 sm:mb-3">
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
          <div className={`lg:col-span-7 p-6 sm:p-9 rounded-3xl border flex flex-col justify-between ${
            theme === 'dark'
              ? 'bg-hettaf-surfaceDark/70 border-hettaf-borderDark'
              : 'bg-hettaf-alabaster border-hettaf-borderLight shadow-sm'
          }`}>
            
            <div className="space-y-8">
              
              {/* Property Value Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-hettaf-taupe flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-hettaf-camel" />
                    <span>{t.calculator.propPrice}</span>
                  </label>
                  <span className="text-xl sm:text-2xl font-bold font-heading text-hettaf-camel">
                    {formatNumber(propertyPrice)} <span className="text-xs font-normal text-gray-400">{t.calculator.sar}</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={800000}
                  max={10000000}
                  step={50000}
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full h-2 bg-gray-300 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-hettaf-camel"
                />
                <div className="flex justify-between text-[11px] text-gray-400 mt-1.5">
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
                  <span className="text-base sm:text-lg font-bold">
                    {formatNumber(downPaymentAmount)} <span className="text-xs font-normal text-gray-400">{t.calculator.sar}</span> ({downPaymentPercent}%)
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
                    {tenureYears} {t.calculator.years}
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
                      {yrs} {t.calculator.years}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <p className="text-[11px] text-gray-400 font-light mt-8 pt-4 border-t border-gray-200/10">
              {t.calculator.disclaimer}
            </p>

          </div>

          {/* Results Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-9 rounded-3xl bg-gradient-to-br from-[#1b1b17] via-hettaf-charcoal to-hettaf-obsidian border border-hettaf-camel/30 text-white shadow-2xl relative overflow-hidden group">
            
            {/* Ambient Gold Glow Background */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-hettaf-camel/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-hettaf-camel/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              <div className="flex items-center gap-2.5 text-hettaf-camel text-xs font-semibold uppercase tracking-wider">
                <Calculator className="w-4 h-4" />
                <span>{lang === 'ar' ? 'التقديرات المالية المعتمدة' : 'Verified Financial Estimates'}</span>
              </div>

              {/* Monthly Payment Hero Box */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1">
                  {t.calculator.monthlyInstallment}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-hettaf-camel tracking-tight">
                    {formatNumber(monthlyPayment)}
                  </span>
                  <span className="text-sm font-semibold text-gray-300">{t.calculator.sar} / {lang === 'ar' ? 'شهرياً' : 'month'}</span>
                </div>
              </div>

              {/* Yield and Financed Stats */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs sm:text-sm">
                  <span className="text-gray-300 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>{t.calculator.projectedRoi}</span>
                  </span>
                  <span className="font-bold text-emerald-400">
                    +{formatNumber(annualYield)} {t.calculator.sar} / {lang === 'ar' ? 'سنوياً' : 'yr'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs sm:text-sm">
                  <span className="text-gray-300">
                    {t.calculator.totalFinanced}
                  </span>
                  <span className="font-bold">
                    {formatNumber(loanPrincipal)} {t.calculator.sar}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs sm:text-sm">
                  <span className="text-gray-300">
                    {lang === 'ar' ? 'النمو الرأسمالي المقدر (5 سنوات)' : 'Projected 5-Yr Capital Gain'}
                  </span>
                  <span className="font-bold text-hettaf-sand">
                    +{formatNumber(fiveYearGain)} {t.calculator.sar}
                  </span>
                </div>
              </div>

            </div>

            {/* CTA */}
            <div className="relative z-10 pt-6 mt-6 border-t border-white/10">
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