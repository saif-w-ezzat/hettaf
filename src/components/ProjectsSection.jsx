import React, { useState } from 'react';
import { ArrowUpRight, MapPin, CheckCircle2 } from 'lucide-react';
import { authenticProjects } from '../data/translations';
import AnimatedReveal from './AnimatedReveal';

export default function ProjectsSection({ t, theme, lang, onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const filtered = authenticProjects.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className={`relative overflow-hidden py-14 sm:py-20 md:py-24 transition-colors duration-500 ${
      theme === 'dark' ? 'text-white' : 'text-hettaf-charcoal'
    }`}>
      {/* Calm breathing ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full blur-3xl bg-hettaf-camel/15 animate-ambient-breathe"
        aria-hidden="true"
      />
      <div className="container-luxury relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-5">
          <AnimatedReveal direction="up" className="max-w-2xl">
            <span className={`text-xs uppercase tracking-widest font-bold block mb-2 ${
              theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
            }`}>
              {t.projects.badge}
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              {t.projects.title}
            </h2>
          </AnimatedReveal>

          <AnimatedReveal direction="up" delay={120} className={`text-xs sm:text-sm max-w-md font-normal leading-relaxed ${
            theme === 'dark' ? 'text-hettaf-mutedDark' : 'text-[#5C554A]'
          }`}>
            <p>{t.projects.subtitle}</p>
          </AnimatedReveal>
        </div>

        {/* Segmented Glass Filter Track */}
        <AnimatedReveal direction="up" delay={100} className="mb-10 sm:mb-14">
          <div className={`inline-flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-full border max-w-full no-scrollbar glass-pill ${
            theme === 'dark'
              ? 'bg-hettaf-charcoal/80 border-white/10'
              : 'bg-hettaf-cream/80 border-hettaf-borderLight'
          }`}>
            {[
              { id: 'all', label: t.projects.tabAll },
              { id: 'villa-1', label: t.projects.tabVilla1 },
              { id: 'villa-2', label: t.projects.tabVilla2 },
              { id: 'villa-3', label: t.projects.tabVilla3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                  filter === tab.id
                    ? 'bg-gradient-to-r from-hettaf-camel to-hettaf-sand text-hettaf-obsidian shadow-md scale-[1.02]'
                    : theme === 'dark'
                      ? 'text-gray-300 hover:text-white hover:bg-white/10'
                      : 'text-gray-600 hover:text-hettaf-charcoal hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimatedReveal>

        {/* 3-Column Balanced Luxury Project Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${filtered.length === 1 ? 'lg:grid-cols-1 max-w-2xl mx-auto' : 'lg:grid-cols-3'} gap-8 sm:gap-8 lg:gap-10 items-stretch`}>
          {filtered.map((project, idx) => (
            <AnimatedReveal key={project.id} direction="up" delay={idx * 120} className="h-full">
              <div
                onClick={() => onSelectProject(project)}
                className={`group card-shine cursor-pointer rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between h-full ${
                  theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
                }`}
              >
                {/* Grand Architectural Exterior Facade Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-hettaf-obsidian shrink-0">
                  <picture>
                    {project.mobileImage && (
                      <source media="(max-width: 640px)" srcSet={project.mobileImage} type="image/webp" />
                    )}
                    <source srcSet={project.image} type="image/webp" />
                    <img
                      src={project.image}
                      alt={lang === 'ar' ? project.titleAr : project.titleEn}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-108"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 sm:top-6 right-4 sm:right-6">
                    <span className="px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase bg-hettaf-obsidian/85 text-hettaf-camel backdrop-blur-md border border-white/10 shadow-sm transition-transform duration-300 group-hover:scale-105">
                      {project.status === 'ready' ? t.projects.readyDelivery : t.projects.underConstruction}
                    </span>
                  </div>

                  {/* Certified Badge if officially approved */}
                  {project.certified && (
                    <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                      <span className="px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-emerald-950/90 text-emerald-300 backdrop-blur-md border border-emerald-500/40 flex items-center gap-1.5 shadow-md">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{lang === 'ar' ? 'شهادة إشغال معتمدة' : 'Occupancy Certified'}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Meta Body with clean padding */}
                <div className="p-6 sm:p-8 md:p-10 flex-1 flex flex-col justify-between">
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-hettaf-taupe font-semibold mb-2.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{lang === 'ar' ? project.locationAr : project.locationEn}</span>
                    </div>

                    <div className="flex items-start justify-between gap-3 mb-3 min-h-[4.25rem]">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight group-hover:text-hettaf-camel transition-colors leading-snug">
                        {lang === 'ar' ? project.titleAr : project.titleEn}
                      </h3>
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300/30 flex items-center justify-center shrink-0 group-hover:bg-hettaf-camel group-hover:text-hettaf-obsidian transition-all group-hover:scale-110">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>

                    <p className={`text-xs sm:text-sm font-light leading-relaxed mb-6 line-clamp-2 min-h-[2.5rem] sm:min-h-[2.75rem] ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {lang === 'ar' ? project.descAr : project.descEn}
                    </p>
                  </div>

                  {/* Clean Specs Row */}
                  <div className={`pt-5 border-t flex items-center justify-between text-xs mt-auto gap-3 ${
                    theme === 'dark' ? 'border-white/10' : 'border-gray-200/70'
                  }`}>
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 block mb-0.5 font-medium">
                        {t.projects.startingFrom}
                      </span>
                      <span className="text-base sm:text-lg font-extrabold font-heading text-hettaf-camel">
                        {lang === 'ar' ? project.priceAr : project.priceEn}
                        {project.isPriceNumeric !== false ? ` ${t.projects.sar}` : ''}
                      </span>
                    </div>

                    <div className="text-left rtl:text-right min-w-0">
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 block mb-0.5 font-medium">
                        {t.projects.units}
                      </span>
                      <span className="text-xs font-semibold truncate block">
                        {lang === 'ar' ? project.unitsAr : project.unitsEn}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </AnimatedReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
