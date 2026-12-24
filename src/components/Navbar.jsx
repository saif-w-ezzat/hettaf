import React, { useState, useEffect } from 'react';
import { Moon, Sun, ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar({ lang, setLang, theme, setTheme, t, onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerClosing, setDrawerClosing] = useState(false);

  const closeDrawer = () => {
    if (!mobileOpen || drawerClosing) return;
    setDrawerClosing(true);
    setTimeout(() => {
      setMobileOpen(false);
      setDrawerClosing(false);
    }, 230);
  };

  const toggleDrawer = () => {
    if (mobileOpen) closeDrawer();
    else setMobileOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  const navItems = [
    { label: t.nav.home, href: '#hero' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.calculator, href: '#calculator' },
    { label: t.nav.communities, href: '#communities' },
    { label: t.nav.investors, href: '#investors' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <header className={`fixed left-0 right-0 z-50 w-full max-w-full transition-all duration-500 ${
      scrolled ? 'top-2.5 sm:top-4 px-2.5 sm:px-6' : 'top-0'
    }`}>
      <div className={`mx-auto transition-all duration-500 ${
        scrolled
          ? theme === 'dark'
            ? 'max-w-7xl rounded-full bg-hettaf-obsidian/80 glass-pill border border-white/10 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.75)] px-4 sm:px-7 py-2.5 sm:py-3'
            : 'max-w-7xl rounded-full bg-white/85 glass-pill border border-hettaf-taupe/15 shadow-[0_12px_35px_-12px_rgba(20,20,18,0.18)] px-4 sm:px-7 py-2.5 sm:py-3'
          : 'container-luxury py-4 sm:py-6'
      }`}>
        <div className="flex items-center justify-between">
          
          {/* Logo with perfect responsive sizing */}
          <a href="#hero" className="flex items-center gap-3 shrink-0 focus:outline-none">
            <img 
              src={scrolled && theme === 'light' ? '/brand/hettaf_logo_dark.png' : '/brand/hettaf_logo_light.png'} 
              alt="Hettaf Real Estate" 
              className="h-8 sm:h-10 md:h-11 w-auto object-contain transition-all duration-300"
            />
          </a>

          {/* Desktop Nav Links with modern pill hover */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`text-[13px] font-medium px-3.5 py-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-hettaf-camel/70 ${
                  scrolled 
                    ? theme === 'dark'
                      ? 'text-gray-300 hover:text-white hover:bg-white/10'
                      : 'text-hettaf-charcoal/85 hover:text-hettaf-charcoal hover:bg-black/5'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Controls: Lang + Theme + VIP Button */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Language Spring Toggle Switch (Exact match to Theme Switch) */}
            <button
              type="button"
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              dir="ltr"
              role="switch"
              aria-checked={lang === 'en'}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
              title={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
              className={`relative w-[54px] h-[30px] rounded-full p-0.5 transition-all duration-400 border focus:outline-none focus-visible:ring-2 focus-visible:ring-hettaf-camel/70 shrink-0 ${
                lang === 'en'
                  ? 'bg-hettaf-camel/25 border-hettaf-camel/60 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]'
                  : scrolled && theme === 'light'
                    ? 'bg-hettaf-cream border-hettaf-taupe/25 shadow-[inset_0_1px_4px_rgba(0,0,0,0.1)]'
                    : 'bg-white/25 border-white/40 shadow-[inset_0_1px_4px_rgba(0,0,0,0.18)]'
              }`}
            >
              {/* Subtle background glyphs */}
              <span className={`text-[11px] font-bold absolute left-[9px] top-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                lang === 'en'
                  ? (scrolled && theme === 'light' ? 'text-hettaf-deepTaupe opacity-100' : 'text-hettaf-sand/85 opacity-100')
                  : 'opacity-0'
              }`}>ع</span>
              <span className={`text-[9px] font-bold absolute right-[6px] top-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                lang === 'ar'
                  ? (scrolled && theme === 'light' ? 'text-hettaf-deepTaupe opacity-100' : 'text-white/85 opacity-100')
                  : 'opacity-0'
              }`}>EN</span>

              {/* Gliding spring thumb */}
              <span
                className={`absolute top-[3px] left-[3px] w-[22px] h-[22px] rounded-full flex items-center justify-center shadow-md text-[10px] font-extrabold leading-none transition-all duration-500 ${
                  lang === 'en'
                    ? 'translate-x-[24px] bg-hettaf-camel text-hettaf-obsidian shadow-[0_2px_10px_rgba(196,176,149,0.55)]'
                    : 'translate-x-0 bg-white text-hettaf-taupe shadow-[0_2px_8px_rgba(0,0,0,0.18)]'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                {lang === 'en' ? 'EN' : 'ع'}
              </span>
            </button>

            {/* Dark / Light Mode Spring Toggle Switch */}
            <button
              onClick={setTheme}
              dir="ltr"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
              className={`relative w-[54px] h-[30px] rounded-full p-0.5 transition-all duration-400 border focus:outline-none focus-visible:ring-2 focus-visible:ring-hettaf-camel/70 shrink-0 ${
                theme === 'dark'
                  ? 'bg-hettaf-camel/25 border-hettaf-camel/60 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]'
                  : scrolled
                    ? 'bg-hettaf-cream border-hettaf-taupe/25 shadow-[inset_0_1px_4px_rgba(0,0,0,0.1)]'
                    : 'bg-white/25 border-white/40 shadow-[inset_0_1px_4px_rgba(0,0,0,0.18)]'
              }`}
            >
              {/* Subtle background glyphs */}
              <Sun className={`w-3 h-3 absolute left-[7px] top-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                theme === 'dark' ? 'text-hettaf-sand/40 opacity-100' : 'opacity-0'
              }`} />
              <Moon className={`w-3 h-3 absolute right-[7px] top-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                theme === 'light' ? 'text-hettaf-taupe/60 opacity-100' : 'opacity-0'
              }`} />

              {/* Gliding spring thumb */}
              <span
                className={`absolute top-[3px] left-[3px] w-[22px] h-[22px] rounded-full flex items-center justify-center shadow-md transition-all duration-500 ${
                  theme === 'dark'
                    ? 'translate-x-[24px] bg-hettaf-camel text-hettaf-obsidian shadow-[0_2px_10px_rgba(196,176,149,0.55)]'
                    : 'translate-x-0 bg-white text-hettaf-taupe shadow-[0_2px_8px_rgba(0,0,0,0.18)]'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                {theme === 'dark'
                  ? <Moon className="w-3 h-3 fill-current" />
                  : <Sun className="w-3.5 h-3.5" />}
              </span>
            </button>

            {/* VIP CTA Button */}
            <button
              onClick={onOpenContact}
              className="bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-bold text-xs px-5 sm:px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 group whitespace-nowrap"
            >
              <span>{t.nav.requestConsultation}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

          </div>

          {/* Mobile Right Controls: Theme + Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            {/* Mobile Language Spring Switch (Exact match to Theme Switch) */}
            <button
              type="button"
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              dir="ltr"
              role="switch"
              aria-checked={lang === 'en'}
              aria-label="Toggle language"
              className={`relative w-[46px] h-[26px] rounded-full p-0.5 transition-all duration-400 border shrink-0 ${
                lang === 'en'
                  ? 'bg-hettaf-camel/25 border-hettaf-camel/60'
                  : scrolled && theme === 'light'
                    ? 'bg-hettaf-cream border-hettaf-taupe/25'
                    : 'bg-white/25 border-white/40'
              }`}
            >
              <span
                className={`absolute top-[2px] left-[2px] w-[20px] h-[20px] rounded-full flex items-center justify-center shadow text-[9px] font-extrabold leading-none transition-all duration-500 ${
                  lang === 'en'
                    ? 'translate-x-[20px] bg-hettaf-camel text-hettaf-obsidian'
                    : 'translate-x-0 bg-white text-hettaf-taupe'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                {lang === 'en' ? 'EN' : 'ع'}
              </span>
            </button>
            <button
              onClick={setTheme}
              dir="ltr"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label="Toggle theme"
              className={`relative w-[46px] h-[26px] rounded-full p-0.5 transition-all duration-400 border shrink-0 ${
                theme === 'dark'
                  ? 'bg-hettaf-camel/25 border-hettaf-camel/60'
                  : scrolled
                    ? 'bg-hettaf-cream border-hettaf-taupe/25'
                    : 'bg-white/25 border-white/40'
              }`}
            >
              <span
                className={`absolute top-[2px] left-[2px] w-[20px] h-[20px] rounded-full flex items-center justify-center shadow transition-all duration-500 ${
                  theme === 'dark'
                    ? 'translate-x-[20px] bg-hettaf-camel text-hettaf-obsidian'
                    : 'translate-x-0 bg-white text-hettaf-taupe'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                {theme === 'dark' ? <Moon className="w-2.5 h-2.5 fill-current" /> : <Sun className="w-3 h-3" />}
              </span>
            </button>
            <button
              onClick={toggleDrawer}
              className={`p-2 rounded-lg transition-colors ${
                scrolled && theme === 'light' ? 'text-hettaf-charcoal' : 'text-white'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Tablet Menu Toggle (sm to lg) */}
          <div className="hidden sm:flex lg:hidden items-center gap-2">
            <button
              onClick={toggleDrawer}
              className={`p-2 rounded-lg transition-colors ${
                scrolled && theme === 'light' ? 'text-hettaf-charcoal' : 'text-white'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Full-Screen Dedicated Mobile / Tablet Luxury Overlay */}
      {mobileOpen && (
        <div className={`fixed inset-0 z-50 h-[100dvh] w-full flex flex-col justify-between p-6 sm:p-8 overflow-y-auto ${
          drawerClosing ? 'anim-drawer-out' : 'anim-drawer-in'
        } ${
          theme === 'dark' 
            ? 'bg-[#141412]/95 glass-pill text-white' 
            : 'bg-[#FAF8F5]/95 glass-pill text-hettaf-charcoal'
        }`}>
          {/* Drawer Top Bar: Brand Logo + Controls + Close */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-200/20">
            <a 
              href="#hero" 
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3"
            >
              <img 
                src={theme === 'light' ? '/brand/hettaf_logo_dark.png' : '/brand/hettaf_logo_light.png'} 
                alt="Hettaf Real Estate" 
                className="h-10 w-auto object-contain"
              />
            </a>

            <div className="flex items-center gap-2.5">
              {/* Drawer Language Spring Switch (Exact match to Theme Switch) */}
              <button
                type="button"
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                dir="ltr"
                role="switch"
                aria-checked={lang === 'en'}
                aria-label="Toggle language"
                className={`relative w-[48px] h-[28px] rounded-full p-0.5 transition-all duration-400 border shrink-0 ${
                  lang === 'en'
                    ? 'bg-hettaf-camel/25 border-hettaf-camel/60'
                    : 'bg-hettaf-cream border-hettaf-taupe/25'
                }`}
              >
                <span
                  className={`absolute top-[2.5px] left-[2.5px] w-[21px] h-[21px] rounded-full flex items-center justify-center shadow text-[9px] font-extrabold leading-none transition-all duration-500 ${
                    lang === 'en'
                      ? 'translate-x-[20px] bg-hettaf-camel text-hettaf-obsidian'
                      : 'translate-x-0 bg-white text-hettaf-taupe'
                  }`}
                  style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  {lang === 'en' ? 'EN' : 'ع'}
                </span>
              </button>

              {/* Theme Switch */}
              <button
                onClick={setTheme}
                dir="ltr"
                role="switch"
                aria-checked={theme === 'dark'}
                aria-label="Toggle theme"
                className={`relative w-[48px] h-[28px] rounded-full p-0.5 transition-all duration-400 border shrink-0 ${
                  theme === 'dark'
                    ? 'bg-hettaf-camel/25 border-hettaf-camel/60'
                    : 'bg-hettaf-cream border-hettaf-taupe/25'
                }`}
              >
                <span
                  className={`absolute top-[2.5px] left-[2.5px] w-[21px] h-[21px] rounded-full flex items-center justify-center shadow transition-all duration-500 ${
                    theme === 'dark'
                      ? 'translate-x-[20px] bg-hettaf-camel text-hettaf-obsidian'
                      : 'translate-x-0 bg-white text-hettaf-taupe'
                  }`}
                  style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  {theme === 'dark' ? <Moon className="w-2.5 h-2.5 fill-current" /> : <Sun className="w-3 h-3" />}
                </span>
              </button>

              {/* Close Button */}
              <button
                onClick={closeDrawer}
                className={`p-2 rounded-full border transition-all hover:rotate-90 duration-300 ${
                  theme === 'light'
                    ? 'border-hettaf-charcoal/20 text-hettaf-charcoal bg-white hover:bg-gray-100 shadow-sm'
                    : 'border-white/20 text-white bg-white/10 hover:bg-white/20'
                }`}
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Nav Items List */}
          <div className="flex flex-col py-6 space-y-1">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`text-xl sm:text-2xl font-light font-heading py-3.5 border-b flex items-center justify-between transition-colors ${
                  theme === 'dark'
                    ? 'border-white/10 hover:text-hettaf-camel hover:border-hettaf-camel/40'
                    : 'border-black/10 hover:text-hettaf-taupe hover:border-hettaf-taupe/40'
                }`}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>

          {/* Drawer Bottom Bar: VIP Consultation CTA & Licenses */}
          <div className="pt-6 pb-2 space-y-4">
            <button
              onClick={() => {
                closeDrawer();
                setTimeout(onOpenContact, 240);
              }}
              className="w-full bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian py-4 rounded-2xl font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <span>{t.nav.requestConsultation}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <p className="text-center text-[10px] text-gray-400 font-light">
              {t.footer.licenseVal} • {t.footer.licenseWafi}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
