import React from 'react';
import { Sun, Cpu, Trees, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { companyData } from '../data/mockData';

const iconMap = {
  Sun,
  Cpu,
  Trees,
  ShieldAlert
};

export default function CommunitiesLifestyle() {
  return (
    <section id="communities" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-hettaf-taupe text-xs uppercase font-extrabold tracking-widest px-3 py-1 bg-hettaf-alabaster rounded-full mb-3 border border-hettaf-sand/30">
            مجتمعات هتاف ونمط الحياة
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-hettaf-charcoal tracking-tight mb-4">
            أكثر من مجرد سكن.. بيئة متكاملة تُلهم حياتك
          </h2>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            نؤمن بأن جودة السكن ترتبط بجودة المحيط؛ لذا نصمم مجتمعاتنا كمنظومة متكاملة من الرفاهية والهدوء والخدمات الذكية التي تلبي تطلعات العائلة السعودية العصرية.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {companyData.lifestyleFeatures.map((feat, idx) => {
            const Icon = iconMap[feat.icon] || Trees;
            return (
              <div 
                key={idx}
                className="bg-hettaf-alabaster/60 hover:bg-white rounded-3xl p-8 border border-hettaf-sand/30 hover:border-hettaf-camel hover:shadow-luxury transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-hettaf-charcoal text-hettaf-camel flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-hettaf-camel group-hover:text-hettaf-charcoal transition-all">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-hettaf-charcoal mb-3">
                  {feat.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Visual Showcase Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[420px] group">
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80" 
            alt="مجتمعات هتاف السكنية" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hettaf-charcoal/90 via-hettaf-charcoal/60 to-transparent" />
          
          <div className="absolute inset-0 flex items-center p-8 sm:p-14 text-white max-w-2xl">
            <div>
              <span className="px-3 py-1 rounded-full bg-hettaf-camel text-hettaf-charcoal text-xs font-bold mb-4 inline-block">
                جودة الحياة أولاً
              </span>
              <h3 className="text-2xl sm:text-4xl font-black mb-4 leading-tight">
                مساحات مفتوحة تعيد صياغة مفهوم الترابط والراحة
              </h3>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-6 font-light">
                حدائق مركزية، نوادٍ رياضية خاصة، مسابح أولمبية ومسارات آمنة للمشاة والدراجات، تمنح أسرتك أسلوب حياة استثنائي يجمع بين الخصوصية والانتماء لمجتمع راقٍ.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-hettaf-sand">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-hettaf-camel" /> مسطحات خضراء تفوق 35%
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-hettaf-camel" /> نوادٍ صحية متكاملة
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-hettaf-camel" /> حراسة وأمان 24/7
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
