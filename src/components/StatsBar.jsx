import React from 'react';
import { TrendingUp, Building2, Layers, ShieldCheck, Clock } from 'lucide-react';
import { companyData } from '../data/mockData';

const iconMap = {
  TrendingUp,
  Building2,
  Layers,
  ShieldCheck,
  Clock
};

export default function StatsBar() {
  return (
    <section className="relative z-20 -mt-10 sm:-mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-hettaf-charcoal text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-hettaf-camel/30 relative overflow-hidden">
        
        {/* Subtle Background Pattern */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-hettaf-camel/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-hettaf-taupe/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-white/10">
          {companyData.stats.map((item, index) => {
            const Icon = iconMap[item.icon] || TrendingUp;
            return (
              <div key={index} className="pt-4 lg:pt-0 lg:px-4 text-center flex flex-col items-center justify-center group">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-3 text-hettaf-camel group-hover:scale-110 group-hover:bg-hettaf-camel group-hover:text-hettaf-charcoal transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-baseline justify-center gap-1.5 mb-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {item.value}
                  </span>
                  {item.suffix && (
                    <span className="text-xs sm:text-sm font-semibold text-hettaf-camel">
                      {item.suffix}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
