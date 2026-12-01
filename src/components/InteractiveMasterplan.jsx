import React, { useState } from 'react';
import { BedDouble, Bath, Maximize2, Check, Download, Video, ArrowLeft, Building, Sparkles } from 'lucide-react';
import { companyData } from '../data/mockData';

export default function InteractiveMasterplan({ onOpenVipModal }) {
  const [selectedModel, setSelectedModel] = useState(companyData.interactiveModels[0]);

  return (
    <section id="masterplan" className="py-24 bg-hettaf-charcoal text-white relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-hettaf-camel/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-hettaf-taupe/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-hettaf-camel text-xs font-extrabold tracking-widest mb-3 border border-white/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>مستكشف الوحدات والمخططات الذكي</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            تصاميم معمارية مدروسة لكل تفصيلة
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
            استكشف نماذج ومخططات وحدات هتاف المعمارية، وتمعّن في استغلال المساحات وتوزيع الضوء الطبيعي والخصوصية التامة لكل أفراد العائلة.
          </p>
        </div>

        {/* Model Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {companyData.interactiveModels.map((model) => (
            <button
              key={model.id}
              onClick={() => setSelectedModel(model)}
              className={`px-6 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center gap-3 ${
                selectedModel.id === model.id
                  ? 'bg-hettaf-camel text-hettaf-charcoal shadow-gold-glow scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>{model.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-md ${
                selectedModel.id === model.id ? 'bg-hettaf-charcoal/20 text-hettaf-charcoal' : 'bg-white/10 text-hettaf-camel'
              }`}>
                {model.area}
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Showcase Box */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left/Interactive Blueprint Visualizer */}
            <div className="lg:col-span-7 bg-hettaf-dark/80 rounded-2xl p-6 border border-white/10 relative overflow-hidden">
              
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10 text-xs">
                <span className="text-hettaf-camel font-mono font-bold">SCHEMATIC FLOORPLAN // REV. 2026</span>
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  {selectedModel.status}
                </span>
              </div>

              {/* Architectural Blueprint Visual Graphic */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-[#1e2022] to-[#151618] rounded-xl flex items-center justify-center border border-white/10 p-6 overflow-hidden group">
                
                {/* Architectural Grid Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />
                
                {/* SVG Blueprint Mockup */}
                <svg viewBox="0 0 500 350" className="w-full h-full text-hettaf-camel transition-all duration-500">
                  {/* Outer Walls */}
                  <rect x="40" y="30" width="420" height="290" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 2" opacity="0.4" />
                  <rect x="50" y="40" width="400" height="270" fill="rgba(196, 176, 149, 0.04)" stroke="currentColor" strokeWidth="2.5" />
                  
                  {/* Master Suite */}
                  <rect x="50" y="40" width="180" height="130" fill="rgba(255,255,255,0.03)" stroke="currentColor" strokeWidth="1.5" />
                  <text x="70" y="70" fill="#fff" fontSize="12" fontWeight="bold">جناح الماستر الرئيسي</text>
                  <text x="70" y="90" fill="#C4B095" fontSize="10">6.50 × 5.20 م</text>
                  
                  {/* Ensuite Bathroom */}
                  <rect x="170" y="40" width="60" height="70" fill="rgba(255,255,255,0.02)" stroke="currentColor" strokeWidth="1" />
                  <text x="175" y="65" fill="#aaa" fontSize="8">حمام ماستر</text>

                  {/* Living Room & Dining */}
                  <rect x="230" y="40" width="220" height="170" fill="rgba(255,255,255,0.03)" stroke="currentColor" strokeWidth="1.5" />
                  <text x="250" y="75" fill="#fff" fontSize="13" fontWeight="bold">صالون الضيافة والمعيشة</text>
                  <text x="250" y="95" fill="#C4B095" fontSize="10">8.80 × 6.40 م • إطلالة حديقة</text>

                  {/* Private Pool / Terrace Area */}
                  <rect x="250" y="140" width="180" height="60" fill="rgba(56, 189, 248, 0.1)" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 2" />
                  <text x="280" y="175" fill="#38bdf8" fontSize="11" fontWeight="bold">مسبح خاص وتراس شمسي</text>

                  {/* Open Kitchen */}
                  <rect x="50" y="170" width="150" height="140" fill="rgba(255,255,255,0.02)" stroke="currentColor" strokeWidth="1.5" />
                  <text x="70" y="210" fill="#fff" fontSize="11" fontWeight="bold">مطبخ تحضيري + جزيرة</text>
                  <text x="70" y="230" fill="#aaa" fontSize="9">4.50 × 3.80 م</text>

                  {/* Private Elevator */}
                  <rect x="200" y="210" width="50" height="50" fill="rgba(196, 176, 149, 0.15)" stroke="currentColor" strokeWidth="1.5" />
                  <text x="208" y="240" fill="#C4B095" fontSize="9" fontWeight="bold">مصعد</text>

                  {/* Secondary Bedrooms */}
                  <rect x="250" y="210" width="200" height="100" fill="rgba(255,255,255,0.03)" stroke="currentColor" strokeWidth="1.5" />
                  <text x="270" y="250" fill="#fff" fontSize="11" fontWeight="bold">أجنحة نوم إضافية</text>
                  <text x="270" y="270" fill="#aaa" fontSize="9">خزانة ملابس وحمام خاص</text>

                  {/* Dimension lines */}
                  <line x1="50" y1="325" x2="450" y2="325" stroke="#7D6F5D" strokeWidth="1" markerEnd="url(#arrow)" />
                  <text x="230" y="340" fill="#7D6F5D" fontSize="10" fontFamily="monospace">عرض الواجهة 20.0 م</text>
                </svg>

                {/* Floating 360 VR Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/20 text-xs text-white">
                  <Video className="w-4 h-4 text-hettaf-camel" />
                  <span>متوفر جولة افتراضية 360°</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                <span>* المخططات قابلة للتخصيص حسب رغبة العميل في مرحلة التنفيذ المبكر.</span>
                <button 
                  onClick={onOpenVipModal}
                  className="text-hettaf-camel hover:underline flex items-center gap-1 font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تحميل المخطط بصيغة PDF عالية الدقة</span>
                </button>
              </div>

            </div>

            {/* Right/Specs & Features */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-extrabold text-hettaf-camel tracking-widest block mb-1">
                  المواصفات الفنية المعتمدة
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                  {selectedModel.name}
                </h3>
                <p className="text-hettaf-sand text-sm font-semibold mb-6">
                  {selectedModel.type}
                </p>

                {/* Stat Icons Row */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                    <Maximize2 className="w-5 h-5 text-hettaf-camel mx-auto mb-1" />
                    <span className="block text-[11px] text-gray-400">إجمالي المساحة</span>
                    <span className="text-sm font-extrabold text-white">{selectedModel.area}</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                    <BedDouble className="w-5 h-5 text-hettaf-camel mx-auto mb-1" />
                    <span className="block text-[11px] text-gray-400">غرف النوم</span>
                    <span className="text-sm font-extrabold text-white">{selectedModel.bedrooms}</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                    <Bath className="w-5 h-5 text-hettaf-camel mx-auto mb-1" />
                    <span className="block text-[11px] text-gray-400">دورات المياه</span>
                    <span className="text-sm font-extrabold text-white">{selectedModel.bathrooms}</span>
                  </div>
                </div>

                {/* Highlights List */}
                <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-3">مزايا التصميم الداخلي:</h4>
                <div className="space-y-2.5 mb-8">
                  {selectedModel.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-sm text-gray-200">
                      <div className="w-4 h-4 rounded-full bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-gray-400 block font-medium">القيمة التقديرية للوحدة:</span>
                  <span className="text-2xl font-black text-hettaf-camel">{selectedModel.price}</span>
                </div>
                <button
                  onClick={onOpenVipModal}
                  className="w-full sm:w-auto bg-hettaf-camel hover:bg-white text-hettaf-charcoal font-black px-7 py-3 rounded-xl transition-all shadow-lg hover:shadow-gold-glow flex items-center justify-center gap-2 text-sm"
                >
                  <span>حجز هذه الوحدة</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
