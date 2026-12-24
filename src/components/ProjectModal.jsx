import React, { useState, useEffect } from 'react';
import { X, MapPin, Check, ArrowUpRight, Compass, Layers, Download, CheckCircle2, FileText } from 'lucide-react';

export default function ProjectModal({ project, onClose, t, theme, lang, onOpenContact }) {
  if (!project) return null;

  const [activeTab, setActiveTab] = useState('3d'); // '3d' or 'blueprint'
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    setSelectedImage(null);
    setSelectedPlanIdx(0);
    setActiveTab('3d');
  }, [project?.id]);

  const plans = project.floorPlans || [];
  const currentPlan = plans[selectedPlanIdx] || plans[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto bg-black/85 backdrop-blur-md animate-fade-in">
      <div className={`relative w-full max-w-4xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col border ${
        theme === 'dark' ? 'bg-hettaf-charcoal border-hettaf-borderDark text-white' : 'bg-white border-hettaf-borderLight text-hettaf-charcoal'
      }`}>
        
        {/* Sticky Header */}
        <div className={`flex items-center justify-between p-4 sm:p-6 border-b sticky top-0 z-20 ${
          theme === 'dark' ? 'bg-hettaf-charcoal/95 border-hettaf-borderDark' : 'bg-white/95 border-hettaf-borderLight'
        }`}>
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-hettaf-camel font-semibold block mb-0.5">
              {project.status === 'ready' ? t.projects.readyDelivery : t.projects.underConstruction}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
              {lang === 'ar' ? project.titleAr : project.titleEn}
            </h2>
          </div>

          <button
            onClick={onClose}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors shrink-0 ${
              theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher: 3D Renders vs 2D Architectural Blueprints */}
        <div className={`flex border-b px-4 sm:px-6 pt-2 ${
          theme === 'dark' ? 'bg-hettaf-surfaceDark/60 border-hettaf-borderDark' : 'bg-gray-50 border-gray-200'
        }`}>
          <button
            onClick={() => setActiveTab('3d')}
            className={`flex items-center gap-2 py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-all -mb-px ${
              activeTab === '3d'
                ? 'border-hettaf-camel text-hettaf-camel'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{t.floorPlans?.tab3d || 'المشاهد والمعاينة 3D'}</span>
          </button>

          <button
            onClick={() => setActiveTab('blueprint')}
            className={`flex items-center gap-2 py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-all -mb-px ${
              activeTab === 'blueprint'
                ? 'border-hettaf-camel text-hettaf-camel'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>{t.floorPlans?.tabBlueprint || 'المخططات المعمارية 2D'}</span>
            <span className="text-[10px] bg-hettaf-camel/20 text-hettaf-camel px-1.5 py-0.5 rounded-full font-bold">
              {plans.length}
            </span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-8 flex-1">
          
          {/* TAB 1: 3D Photo View */}
          {activeTab === '3d' ? (
            <div className="space-y-3">
              <div className="relative aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-hettaf-obsidian shadow-md">
                <img
                  src={selectedImage || project.image}
                  alt={lang === 'ar' ? project.titleAr : project.titleEn}
                  className="w-full h-full object-cover transition-all duration-300"
                  decoding="async"
                />
              </div>

              {/* Gallery Thumbnails */}
              {project.gallery && project.gallery.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {project.gallery.map((img, gIdx) => (
                    <button
                      key={gIdx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-24 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                        (selectedImage || project.image) === img
                          ? 'border-hettaf-camel ring-2 ring-hettaf-camel/30 scale-105'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* TAB 2: Architectural Blueprints & Floor Plans */
            <div className="space-y-6">
              
              {/* Level Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {plans.map((p, idx) => (
                  <button
                    key={p.id || idx}
                    onClick={() => setSelectedPlanIdx(idx)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      selectedPlanIdx === idx
                        ? 'bg-hettaf-camel text-hettaf-obsidian font-bold shadow-md'
                        : theme === 'dark'
                        ? 'bg-hettaf-surfaceDark border border-hettaf-borderDark text-gray-300 hover:border-hettaf-camel/50'
                        : 'bg-hettaf-alabaster border border-hettaf-borderLight text-gray-700 hover:border-hettaf-camel/50'
                    }`}
                  >
                    <span>{lang === 'ar' ? p.nameAr : p.nameEn}</span>
                    <span className="opacity-75 ms-1.5 text-[11px]">({lang === 'ar' ? p.areaAr : p.areaEn})</span>
                  </button>
                ))}
              </div>

              {/* Blueprint Display Canvas */}
              {currentPlan && (
                <div className="p-6 sm:p-8 rounded-2xl bg-[#0e141d] border border-blue-500/20 text-white relative overflow-hidden shadow-xl">
                  {/* Blueprint Grid Lines Pattern */}
                  <div 
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                      backgroundImage: `linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)`,
                      backgroundSize: '24px 24px'
                    }}
                  />

                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-blue-500/20 mb-6">
                    <div>
                      <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-1">
                        <Compass className="w-4 h-4" />
                        <span>{lang === 'ar' ? 'مخطط هندسي معتمد • كود البناء السعودي' : 'Approved Architectural Layout • SBC Code'}</span>
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold tracking-tight">
                        {lang === 'ar' ? currentPlan.nameAr : currentPlan.nameEn}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="px-3.5 py-1.5 rounded-lg bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs font-bold">
                        {lang === 'ar' ? 'المساحة الصافية' : 'Net Area'}: {lang === 'ar' ? currentPlan.areaAr : currentPlan.areaEn}
                      </div>
                      <a
                        href={project.brochureUrl || '/brand/hettaf_profile.pdf'}
                        download
                        className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    </div>
                  </div>

                  {/* Room Breakdown Grid */}
                  <div className="relative z-10">
                    <span className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-3">
                      {lang === 'ar' ? 'توزيع الفراغات والمساحات الداخلية' : 'Internal Spatial Zoning'}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(lang === 'ar' ? currentPlan.spacesAr : currentPlan.spacesEn).map((sp, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-light text-gray-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{sp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* Official Occupancy Certificate Banner */}
          {project.certificateUrl && (
            <div className={`p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              theme === 'dark'
                ? 'bg-emerald-950/30 border-emerald-500/30 text-white'
                : 'bg-emerald-50 border-emerald-200 text-gray-800'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-emerald-500">
                      {lang === 'ar' ? 'مشروع مكتمل ومعتمد رسمياً من أمانة منطقة الرياض' : 'Officially Certified by Riyadh Municipality'}
                    </span>
                  </div>
                  <span className={`text-[11px] block mt-0.5 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {lang === 'ar' 
                      ? `شهادة إشغال صادرة لشركة هتاف العقارية (رقم المعاملة: ${project.certificateNumber}) • بلدية العريجاء`
                      : `Occupancy Certificate issued to Hettaf Real Estate (No: ${project.certificateNumber})`}
                  </span>
                </div>
              </div>

              <a
                href={project.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'عرض الشهادة الرسمية PDF' : 'View Certificate PDF'}</span>
              </a>
            </div>
          )}

          {/* Location & Pricing */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-200/20">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-hettaf-taupe font-semibold">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{lang === 'ar' ? project.locationAr : project.locationEn}</span>
            </div>

            <div>
              <span className="text-[11px] text-gray-400 block mb-0.5">{t.projects.startingFrom}:</span>
              <span className="text-xl sm:text-2xl font-bold font-heading text-hettaf-camel">
                {lang === 'ar' ? project.priceAr : project.priceEn}
                {project.isPriceNumeric !== false ? ` ${t.projects.sar}` : ''}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-gray-400 mb-2">
              {lang === 'ar' ? 'نبذة عن المشروع' : 'Project Overview'}
            </h3>
            <p className={`text-sm sm:text-base font-light leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {lang === 'ar' ? project.descAr : project.descEn}
            </p>
          </div>

          {/* Specs Bar */}
          <div className={`grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl border ${
            theme === 'dark' ? 'bg-hettaf-surfaceDark border-hettaf-borderDark' : 'bg-hettaf-alabaster border-hettaf-borderLight'
          }`}>
            <div>
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">
                {t.projects.area}
              </span>
              <span className="text-xs sm:text-sm font-bold">
                {lang === 'ar' ? project.areaAr : project.areaEn}
              </span>
            </div>

            <div>
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">
                {t.projects.units}
              </span>
              <span className="text-xs sm:text-sm font-bold">
                {lang === 'ar' ? project.unitsAr : project.unitsEn}
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">
                {t.projects.completion}
              </span>
              <span className="text-xs sm:text-sm font-bold text-emerald-500">
                {project.completionRate}%
              </span>
            </div>
          </div>

          {/* Features List */}
          <div>
            <h3 className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-gray-400 mb-3">
              {lang === 'ar' ? 'أبرز المواصفات والضمانات' : 'Key Specifications & Warranties'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {(lang === 'ar' ? project.featuresAr : project.featuresEn).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-light">
                  <div className="w-4 h-4 rounded-full bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Actions */}
        <div className={`p-4 sm:p-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 ${
          theme === 'dark' ? 'bg-hettaf-surfaceDark border-hettaf-borderDark' : 'bg-gray-50 border-hettaf-borderLight'
        }`}>
          {project.brochureUrl ? (
            <a
              href={project.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className={`w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                theme === 'dark'
                  ? 'bg-white/5 hover:bg-white/10 border-white/20 text-white'
                  : 'bg-white hover:bg-gray-100 border-gray-300 text-hettaf-charcoal'
              }`}
            >
              <FileText className="w-4 h-4 text-hettaf-camel" />
              <span>{t.projects.downloadBrochure || (lang === 'ar' ? 'تحميل البروشور الرسمي PDF' : 'Download Official Brochure PDF')}</span>
            </a>
          ) : <div />}

          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="w-full sm:w-auto bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition-all shadow-md flex items-center justify-center gap-2 group"
          >
            <span>{t.nav.requestConsultation}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </div>
  );
}