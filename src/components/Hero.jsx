import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Play, X, Volume2, Sparkles } from 'lucide-react';

export default function Hero({ t, lang, onOpenContact }) {
  const [showFilmModal, setShowFilmModal] = useState(false);

  return (
    <section id="hero" className="relative w-full max-w-full min-h-[90vh] sm:min-h-[94vh] flex items-center justify-center pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden">
      
      {/* Background Architectural Image */}
      <div className="absolute inset-0 z-0 bg-hettaf-obsidian overflow-hidden">
        <picture>
          <source media="(max-width: 640px)" srcSet="/images/hero_architectural_mobile.webp" type="image/webp" />
          <source srcSet="/images/hero_architectural.webp" type="image/webp" />
          <img 
            src="/images/hero_architectural.webp" 
            alt="Hettaf Real Estate" 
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
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-hettaf-sand text-[11px] sm:text-xs tracking-wider uppercase mb-6 sm:mb-8 animate-fade-in font-medium">
          <Sparkles className="w-3.5 h-3.5 text-hettaf-camel" />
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

      {/* Brand Architectural Film Modal */}
      {showFilmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/90 backdrop-blur-lg animate-fade-in">
          <div className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-hettaf-obsidian border border-hettaf-camel/30 shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 bg-black/40">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center">
                  <Play className="w-4 h-4 fill-hettaf-camel ms-0.5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {t.filmModal?.title}
                  </h3>
                  <span className="text-[11px] text-gray-400 block">
                    {t.filmModal?.desc}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowFilmModal(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Close film"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cinema Viewport with Ken Burns Cinematic Reel */}
            <div className="relative aspect-[16/9] w-full bg-black overflow-hidden group">
              <img
                src="/images/hero_architectural.webp"
                alt="Hettaf Cinematic Reel"
                className="w-full h-full object-cover animate-ken-burns opacity-85"
              />

              {/* Cinematic Letterbox & Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50 pointer-events-none" />

              {/* Center Play Overlay & Cinematic Tags */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-hettaf-camel text-hettaf-obsidian flex items-center justify-center shadow-2xl animate-pulse mb-4">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-hettaf-obsidian ms-1" />
                </div>
                <span className="px-3 py-1 rounded-full bg-black/60 border border-white/20 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-hettaf-camel mb-2">
                  4K Ultra HD • Riyadh Landmarks
                </span>
                <p className="text-xs sm:text-sm text-gray-200 max-w-md font-light">
                  {lang === 'ar' ? 'رحلة بصرية تستعرض فلسفة هتاف في العمارة السلمانية والمجتمعات المستدامة' : 'A visual journey into Hettaf’s Salmani architecture and sustainable communities'}
                </p>
              </div>

              {/* Bottom Cinema Controls Strip */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between text-xs text-white/80 bg-gradient-to-t from-black to-transparent">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span>Hettaf Official Media Reel (2026)</span>
                </span>
                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4 text-hettaf-camel" />
                  <span>Stereo Master</span>
                </div>
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="p-4 sm:p-6 bg-hettaf-surfaceDark/80 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-gray-300">
                {lang === 'ar' ? 'ترغب في معاينة المشاريع على أرض الواقع؟' : 'Interested in an exclusive private site viewing?'}
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href="#projects"
                  onClick={() => setShowFilmModal(false)}
                  className="w-full sm:w-auto text-center px-6 py-2.5 rounded-full bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-bold text-xs uppercase tracking-wider transition-all"
                >
                  {t.hero.exploreProjects}
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}