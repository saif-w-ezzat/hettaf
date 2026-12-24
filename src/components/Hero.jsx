import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import BrandFilmModal from './BrandFilmModal';

export default function Hero({ t, lang, onOpenContact }) {
  const [showFilmModal, setShowFilmModal] = useState(false);

  return (
    <section id="hero" className="relative w-full max-w-full min-h-[90vh] sm:min-h-[94vh] flex items-center justify-center pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden">
      
      {/* Background Architectural Image */}
      <div className="absolute inset-0 z-0 bg-hettaf-obsidian overflow-hidden">
        <picture>
          <source media="(max-width: 640px)" srcSet="/images/hero_villas_mobile.webp" type="image/webp" />
          <source srcSet="/images/hero_villas.webp" type="image/webp" />
          <img 
            src="/images/hero_villas.webp" 
            alt="Hettaf Real Estate Villas" 
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center animate-ken-burns"
          />
        </picture>
        {/* Layered Vignette Overlays for Maximum Contrast & Luxury */}
        <div className="absolute inset-0 bg-gradient-to-t from-hettaf-obsidian via-hettaf-obsidian/75 to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      </div>

      <div className="relative z-10 container-luxury text-center text-white my-auto">
        
        {/* Brand Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-hettaf-sand text-[11px] sm:text-xs tracking-wider uppercase mb-6 sm:mb-8 animate-fade-in font-medium">
          <span>{t.hero.badge}</span>
        </div>

        {/* Fluid Responsive Editorial Headline with Almarai Architectural Weight */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.25] sm:leading-[1.18] mb-6 sm:mb-8 drop-shadow-md max-w-5xl mx-auto px-1">
          <span className="block mb-1 sm:mb-2">{t.hero.headlineMain}</span>
          <span className="block font-extrabold text-hettaf-camel">
            {t.hero.headlineHighlight}
          </span>
        </h1>

        {/* Quiet Subtitle with generous line-height */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200/90 max-w-2xl sm:max-w-3xl mx-auto font-light leading-relaxed sm:leading-loose mb-10 sm:mb-14 px-2">
          {t.hero.subtitle}
        </p>

        {/* Buttons: 3 Options Stacked on mobile, side-by-side on sm+ */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto mb-12 sm:mb-16">
          <a
            href="#projects"
            className="w-full sm:w-auto bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-bold px-7 sm:px-9 py-3.5 sm:py-4 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-2.5 text-xs sm:text-sm tracking-wide group gold-glow-hover"
          >
            <span>{t.hero.exploreProjects}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Luxury Brand Drone Film Trigger */}
          <button
            onClick={() => setShowFilmModal(true)}
            className="w-full sm:w-auto bg-black/40 hover:bg-black/60 text-white backdrop-blur-md border border-hettaf-camel/40 hover:border-hettaf-camel font-medium px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:scale-[1.02] text-xs sm:text-sm tracking-wide text-center flex items-center justify-center gap-2.5 group"
          >
            <span className="w-6 h-6 rounded-full bg-hettaf-camel/20 flex items-center justify-center text-hettaf-camel group-hover:scale-110 transition-transform">
              <Play className="w-3 h-3 fill-hettaf-camel ms-0.5" />
            </span>
            <span>{t.filmModal?.btn || 'مشاهدة فيلم الهوية'}</span>
          </button>

          <a
            href="#about"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/25 hover:border-white/40 font-medium px-6 sm:px-7 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:scale-[1.02] text-xs sm:text-sm tracking-wide text-center"
          >
            <span>{t.hero.discoverMore}</span>
          </a>
        </div>

      </div>

      {/* Subtle Scroll Prompt */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/50 text-xs tracking-widest uppercase">
        <ArrowDown className="w-4 h-4 animate-bounce text-hettaf-camel" />
      </div>

      {/* Animated Brand Identity Film Modal */}
      {showFilmModal && (
        <BrandFilmModal
          onClose={() => setShowFilmModal(false)}
          t={t}
          lang={lang}
          onOpenContact={onOpenContact}
        />
      )}

    </section>
  );
}