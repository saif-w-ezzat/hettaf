import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  MapPin,
  Check,
  ArrowUpRight,
  Compass,
  Images,
  Download,
  BadgeCheck,
  FileText,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export default function ProjectModal({ project, onClose, t, theme, lang, onOpenContact }) {
  if (!project) return null;

  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];
  const plans = project.floorPlans || [];
  const features = isAr ? project.featuresAr || [] : project.featuresEn || [];

  const [activeTab, setActiveTab] = useState('gallery'); // 'gallery' | 'floors' | 'specs'
  const [imgIdx, setImgIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const currentPlan = plans[selectedPlanIdx] || plans[0];

  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => onClose(), 290);
  }, [isClosing, onClose]);

  const prevImage = useCallback(() => {
    setImgIdx((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const nextImage = useCallback(() => {
    setImgIdx((i) => (i + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    setImgIdx(0);
    setSelectedPlanIdx(0);
    setActiveTab('gallery');
    setIsClosing(false);
  }, [project?.id]);

  // Smooth auto-carousel every 3 seconds (pauses on hover)
  useEffect(() => {
    if (activeTab !== 'gallery' || isHovered || images.length <= 1 || isClosing) return;
    const timer = setInterval(() => {
      setImgIdx((i) => (i + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeTab, isHovered, images.length, isClosing]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
      if (activeTab === 'gallery' && images.length > 1) {
        if (e.key === 'ArrowRight') isAr ? prevImage() : nextImage();
        if (e.key === 'ArrowLeft') isAr ? nextImage() : prevImage();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleClose, activeTab, images.length, isAr, prevImage, nextImage]);

  const priceDisplay = `${isAr ? project.priceAr : project.priceEn}${
    project.isPriceNumeric !== false ? ` ${t.projects.sar}` : ''
  }`;

  const tabs = [
    { id: 'gallery', label: isAr ? 'المعرض' : 'Gallery', icon: Images },
    { id: 'floors', label: isAr ? 'توزيع الأدوار' : 'Floor Plan', icon: Compass },
    { id: 'specs', label: isAr ? 'المواصفات والمستندات' : 'Specs & Docs', icon: ShieldCheck },
  ];

  // Quiet-luxury unified surface tokens (no jarring emerald/blue clashes)
  const shellClass = isDark
    ? 'bg-[#161512]/95 border border-[#C4B095]/25 text-[#F5F1EA] shadow-[0_40px_110px_-20px_rgba(0,0,0,0.92)]'
    : 'bg-[#FAF8F4]/95 border border-[#7D6F5D]/20 text-[#1F1D18] shadow-[0_36px_90px_-22px_rgba(20,18,14,0.28)]';

  const dividerClass = isDark ? 'border-white/[0.08]' : 'border-[#7D6F5D]/[0.14]';
  const mutedText = isDark ? 'text-[#A8A094]' : 'text-[#6E665A]';
  const subtleSurface = isDark ? 'bg-white/[0.035]' : 'bg-[#EFEAE0]/60';
  const accentText = isDark ? 'text-[#D6C5B1]' : 'text-[#7D6F5D]';

  return createPortal(
    <div
      onClick={handleClose}
      className={`fixed inset-0 z-[120] flex items-center justify-center p-2.5 sm:p-5 bg-black/82 backdrop-blur-lg ${
        isClosing ? 'anim-backdrop-out' : 'anim-backdrop-in'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? project.titleAr : project.titleEn}
        className={`relative w-full max-w-[920px] max-h-[91vh] rounded-[1.5rem] sm:rounded-[2rem] backdrop-blur-2xl overflow-hidden flex flex-col ${shellClass} ${
          isClosing ? 'anim-panel-out' : 'anim-panel-in'
        }`}
      >
        {/* Top Gold Hairline Accent */}
        <div className="shrink-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#C4B095]/75 to-transparent" />

        {/* Editorial Header */}
        <div className={`shrink-0 px-6 sm:px-8 pt-5 pb-4 border-b ${dividerClass} flex items-center justify-between gap-4`}>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
              <span className={`text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase ${accentText}`}>
                {project.status === 'ready' ? t.projects.readyDelivery : t.projects.underConstruction}
              </span>
              {project.certified && (
                <>
                  <span className={`text-xs ${isDark ? 'text-white/20' : 'text-black/20'}`}>•</span>
                  <span className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold ${accentText}`}>
                    <BadgeCheck className="w-3.5 h-3.5 text-[#C4B095]" />
                    <span>{isAr ? 'شهادة إشغال رسمية' : 'Officially Certified'}</span>
                  </span>
                </>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl md:text-[1.75rem] font-extrabold tracking-tight leading-snug truncate">
              {isAr ? project.titleAr : project.titleEn}
            </h2>

            <div className={`flex items-center gap-1.5 text-xs mt-1 ${mutedText}`}>
              <MapPin className="w-3.5 h-3.5 text-[#C4B095] shrink-0" />
              <span>{isAr ? project.locationAr : project.locationEn}</span>
            </div>
          </div>

          <button
            onClick={handleClose}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90 shrink-0 border ${
              isDark
                ? 'bg-white/[0.05] border-white/10 hover:border-[#C4B095]/50 text-[#F5F1EA]'
                : 'bg-white border-[#7D6F5D]/20 hover:border-[#7D6F5D]/50 text-[#1F1D18]'
            }`}
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Underline Tab Navigation (Ultra Editorial, Zero Clutter) */}
        <div className={`shrink-0 px-6 sm:px-8 border-b ${dividerClass} flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar`}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 py-3.5 text-xs sm:text-[13px] font-bold whitespace-nowrap transition-colors ${
                  active
                    ? isDark ? 'text-[#E3D3BC]' : 'text-[#1F1D18]'
                    : `${mutedText} hover:text-[#C4B095]`
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#C4B095]' : ''}`} />
                <span>{tab.label}</span>
                {active && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#B89569] via-[#D6C5B1] to-[#B89569]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Airy Editorial Content Area */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-4 sm:py-5 space-y-4">
          {/* TAB 1: CENTER-PEEK CAROUSEL (Active center + prev on right + next on left) */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative h-[220px] sm:h-[280px] md:h-[320px] max-h-[42vh] w-full flex items-center justify-center overflow-hidden select-none"
              >
                {images.map((src, i) => {
                  const total = images.length;
                  let offset = i - imgIdx;
                  // Shortest circular distance for infinite wrap-around peeking
                  if (offset > total / 2) offset -= total;
                  if (offset < -total / 2) offset += total;

                  const isActive = offset === 0;
                  const isPrev = offset === -1;
                  const isNext = offset === 1;
                  const isVisible = isActive || isPrev || isNext;

                  if (!isVisible) return null;

                  // In Arabic RTL: previous sits on the RIGHT (+X), next sits on the LEFT (-X)
                  const dirSign = isAr ? -1 : 1;
                  const translateX = offset * dirSign * 64; // %

                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        if (isPrev) prevImage();
                        else if (isNext) nextImage();
                      }}
                      aria-label={isActive ? `${isAr ? project.titleAr : project.titleEn} - ${i + 1}` : isPrev ? 'Previous photo' : 'Next photo'}
                      className={`absolute w-[70%] sm:w-[66%] h-full rounded-2xl overflow-hidden transition-all duration-700 ease-out focus:outline-none ${
                        isActive
                          ? 'z-20 opacity-100 scale-100 border-2 border-[#C4B095]/80 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.55)] cursor-default'
                          : 'z-10 opacity-45 hover:opacity-75 scale-[0.83] border border-white/15 cursor-pointer shadow-lg'
                      }`}
                      style={{
                        transform: `translate3d(${translateX}%, 0, 0) scale(${isActive ? 1 : 0.83})`,
                        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <img
                        src={src}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-50 pointer-events-none"
                      />
                      <img
                        src={src}
                        alt={`${isAr ? project.titleAr : project.titleEn} - ${i + 1}`}
                        className="relative z-10 w-full h-full object-cover"
                      />
                      {!isActive && (
                        <div className="absolute inset-0 z-20 bg-black/25 pointer-events-none" />
                      )}
                    </button>
                  );
                })}

                {/* Always-visible Left / Right Carousel Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      className="absolute top-1/2 -translate-y-1/2 start-1 sm:start-2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-[#C4B095] text-white hover:text-[#141412] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all shadow-lg"
                      aria-label="Previous photo"
                    >
                      {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      className="absolute top-1/2 -translate-y-1/2 end-1 sm:end-2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-[#C4B095] text-white hover:text-[#141412] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all shadow-lg"
                      aria-label="Next photo"
                    >
                      {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                  </>
                )}
              </div>

              {/* Clean Carousel Dots + Counter */}
              {images.length > 1 && (
                <div className="flex items-center justify-center gap-3">
                  <div className="flex items-center gap-1.5">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        aria-label={`Go to photo ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          imgIdx === i
                            ? 'w-7 bg-[#C4B095]'
                            : isDark
                              ? 'w-1.5 bg-white/25 hover:bg-white/50'
                              : 'w-1.5 bg-[#7D6F5D]/30 hover:bg-[#7D6F5D]/60'
                        }`}
                      />
                    ))}
                  </div>
                  <span dir="ltr" className={`text-[11px] font-semibold tabular-nums ${mutedText}`}>
                    {String(imgIdx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </span>
                </div>
              )}

              {/* Refined 3-Column Hairline Key Facts Bar */}
              <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 py-3.5 border-y ${dividerClass}`}>
                <div>
                  <span className={`block text-[10px] uppercase tracking-wider mb-0.5 ${mutedText}`}>
                    {t.projects.area}
                  </span>
                  <span className="text-xs sm:text-sm font-bold">{isAr ? project.areaAr : project.areaEn}</span>
                </div>
                <div className={`sm:border-x ${dividerClass} sm:px-4`}>
                  <span className={`block text-[10px] uppercase tracking-wider mb-0.5 ${mutedText}`}>
                    {t.projects.units}
                  </span>
                  <span className="text-xs sm:text-sm font-bold">{isAr ? project.unitsAr : project.unitsEn}</span>
                </div>
                <div className="sm:ps-2">
                  <span className={`block text-[10px] uppercase tracking-wider mb-0.5 ${mutedText}`}>
                    {t.projects.completion}
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#C4B095] tabular-nums">
                    {project.completionRate}% — {isAr ? 'مكتملة' : 'Completed'}
                  </span>
                </div>
              </div>

              {/* Clean Overview Copy */}
              <p className={`text-xs sm:text-sm leading-relaxed font-light max-w-3xl ${
                isDark ? 'text-[#DBD4C8]' : 'text-[#3F3A32]'
              }`}>
                {isAr ? project.descAr : project.descEn}
              </p>
            </div>
          )}

          {/* TAB 2: ARCHITECTURAL FLOOR BREAKDOWN */}
          {activeTab === 'floors' && (
            <div className="space-y-6">
              {/* Minimal Pill Switcher */}
              <div className="flex flex-wrap gap-2">
                {plans.map((p, idx) => (
                  <button
                    key={p.id || idx}
                    onClick={() => setSelectedPlanIdx(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                      selectedPlanIdx === idx
                        ? 'bg-[#C4B095] text-[#141412] border-[#C4B095]'
                        : isDark
                          ? `border-white/10 ${mutedText} hover:border-[#C4B095]/40 hover:text-white`
                          : `border-[#7D6F5D]/20 ${mutedText} hover:border-[#7D6F5D]/50 hover:text-[#1F1D18]`
                    }`}
                  >
                    {isAr ? p.nameAr : p.nameEn}
                  </button>
                ))}
              </div>

              {/* Architectural Ledger List (Clean Hairline Rows) */}
              {currentPlan && (
                <div className={`rounded-2xl ${subtleSurface} p-6 sm:p-7 space-y-5`}>
                  <div className={`flex flex-wrap items-end justify-between gap-2 pb-4 border-b ${dividerClass}`}>
                    <div>
                      <span className={`block text-[10px] font-bold uppercase tracking-[0.16em] text-[#C4B095] mb-1`}>
                        {isAr ? 'التوزيع المعماري للدور' : 'Level Spatial Layout'}
                      </span>
                      <h4 className="text-lg sm:text-xl font-extrabold">
                        {isAr ? currentPlan.nameAr : currentPlan.nameEn}
                      </h4>
                    </div>
                    <span className={`text-xs font-semibold ${mutedText}`}>
                      {isAr ? currentPlan.areaAr : currentPlan.areaEn}
                    </span>
                  </div>

                  <div className={`divide-y ${isDark ? 'divide-white/[0.07]' : 'divide-[#7D6F5D]/[0.14]'}`}>
                    {(isAr ? currentPlan.spacesAr : currentPlan.spacesEn).map((space, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-4 py-3.5 first:pt-1 last:pb-0">
                        <span dir="ltr" className="text-xs font-extrabold tracking-widest text-[#C4B095] tabular-nums pt-0.5 shrink-0">
                          {String(sIdx + 1).padStart(2, '0')}
                        </span>
                        <span className={`text-sm leading-relaxed ${isDark ? 'text-[#E8E2D7]' : 'text-[#2E2A23]'}`}>
                          {space}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SPECIFICATIONS & OFFICIAL DOCUMENTS */}
          {activeTab === 'specs' && (
            <div className="space-y-8">
              {/* Features List */}
              <div>
                <h3 className={`text-[11px] font-bold uppercase tracking-[0.15em] text-[#C4B095] mb-4`}>
                  {isAr ? 'أبرز المواصفات والمزايا' : 'Key Specifications & Finishes'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
                  {features.map((feat, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 py-3.5 border-b ${dividerClass}`}
                    >
                      <Check className="w-4 h-4 text-[#C4B095] shrink-0" />
                      <span className={`text-sm ${isDark ? 'text-[#E8E2D7]' : 'text-[#2E2A23]'}`}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Downloads (Refined Unified Gold/Stone Palette) */}
              <div>
                <h3 className={`text-[11px] font-bold uppercase tracking-[0.15em] text-[#C4B095] mb-4`}>
                  {isAr ? 'المستندات الرسمية' : 'Official Documents'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.brochureUrl && (
                    <a
                      href={project.brochureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className={`group p-4 sm:p-5 rounded-2xl border flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 ${
                        isDark
                          ? 'bg-white/[0.03] border-white/10 hover:border-[#C4B095]/50'
                          : 'bg-white/80 border-[#7D6F5D]/20 hover:border-[#C4B095]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#C4B095]/15 text-[#C4B095] flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-sm font-bold block truncate">
                            {isAr ? 'بروشور الفيلا الرسمي' : 'Official Villa Brochure'}
                          </span>
                          <span className={`text-xs block ${mutedText}`}>
                            PDF • {isAr ? project.titleAr : project.titleEn}
                          </span>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-[#C4B095] shrink-0 transition-transform group-hover:translate-y-0.5" />
                    </a>
                  )}

                  {project.certificateUrl && (
                    <a
                      href={project.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className={`group p-4 sm:p-5 rounded-2xl border flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 ${
                        isDark
                          ? 'bg-white/[0.03] border-white/10 hover:border-[#C4B095]/50'
                          : 'bg-white/80 border-[#7D6F5D]/20 hover:border-[#C4B095]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#C4B095]/15 text-[#C4B095] flex items-center justify-center shrink-0">
                          <BadgeCheck className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-sm font-bold block truncate">
                            {isAr ? 'شهادة الإشغال الرسمية' : 'Occupancy Certificate'}
                          </span>
                          <span dir="ltr" className={`text-xs block tabular-nums ${mutedText}`}>
                            #{project.certificateNumber}
                          </span>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-[#C4B095] shrink-0 transition-transform group-hover:translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Refined Sticky Footer */}
        <div className={`shrink-0 px-6 sm:px-8 py-4 border-t ${dividerClass} ${subtleSurface} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
          <div className="flex items-baseline justify-between sm:block">
            <span className={`text-[10px] uppercase tracking-[0.14em] block mb-0.5 ${mutedText}`}>
              {t.projects.startingFrom}
            </span>
            <span className="text-lg sm:text-xl font-extrabold font-heading text-[#C4B095]">
              {priceDisplay}
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {project.brochureUrl && (
              <a
                href={project.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className={`px-4 py-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 border transition-all whitespace-nowrap ${
                  isDark
                    ? 'bg-transparent hover:bg-white/5 border-white/15 text-[#F5F1EA]'
                    : 'bg-white hover:bg-[#EFEAE0] border-[#7D6F5D]/25 text-[#1F1D18]'
                }`}
              >
                <Download className="w-3.5 h-3.5 text-[#C4B095]" />
                <span>PDF</span>
              </a>
            )}

            <button
              onClick={() => {
                handleClose();
                setTimeout(onOpenContact, 240);
              }}
              className="flex-1 sm:flex-none bg-gradient-to-r from-[#C4B095] to-[#D6C5B1] hover:brightness-105 text-[#141412] font-extrabold text-xs px-7 py-3 rounded-full transition-all shadow-md flex items-center justify-center gap-2 group whitespace-nowrap"
            >
              <span>{t.nav.requestConsultation}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
