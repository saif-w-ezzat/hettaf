import React, { useState, useEffect } from 'react';
import { Globe, Moon, Sun, ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar({ lang, setLang, theme, setTheme, t, onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
    <header className={`fixed top-0 left-0 right-0 z-50 w-full max-w-full transition-all duration-300 ${
      scrolled 
        ? theme === 'dark' 
          ? 'bg-hettaf-obsidian/95 backdrop-blur-md border-b border-hettaf-borderDark py-3 sm:py-4 shadow-xl'
          : 'bg-white/95 backdrop-blur-md border-b border-hettaf-borderLight py-3 sm:py-4 shadow-md'
        : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 sm:py-6'
    }`}>
      <div className="container-luxury">
        <div className="flex items-center justify-between">
          
          {/* Logo with perfect responsive sizing */}
          <a href="#hero" className="flex items-center gap-3 shrink-0 focus:outline-none">
            <img 
              src={scrolled && theme === 'light' ? '/brand/hettaf_logo_dark.png' : '/brand/hettaf_logo_light.png'} 
              alt="Hettaf Real Estate" 
              className="h-9 sm:h-11 md:h-12 w-auto object-contain transition-all duration-300"
            />
          </a>

          {/* Desktop Nav Links with clean typography and spacing */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`text-[13px] xl:text-sm font-medium transition-colors hover:text-hettaf-camel relative py-1 focus:outline-none ${
                  scrolled 
                    ? theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-hettaf-charcoal hover:text-hettaf-taupe'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Controls: Lang + Theme + VIP Button */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all border ${
                scrolled && theme === 'light'
                  ? 'border-hettaf-charcoal/20 text-hettaf-charcoal bg-hettaf-alabaster hover:bg-hettaf-sand/30 shadow-sm'
                  : scrolled && theme === 'dark'
                    ? 'border-hettaf-borderDark text-gray-200 hover:border-hettaf-camel hover:text-white bg-hettaf-surfaceDark/80'
                    : 'border-white/30 text-white hover:border-white bg-black/40'
              }`}
              title="تغيير اللغة / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-hettaf-camel" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-full transition-all border ${
                scrolled
                  ? theme === 'dark'
                    ? 'border-hettaf-borderDark text-hettaf-camel hover:bg-white/5 bg-hettaf-surfaceDark/50'
                    : 'border-hettaf-borderLight text-hettaf-taupe hover:bg-black/5 bg-white'
                  : 'border-white/20 text-hettaf-camel hover:bg-white/10 bg-black/20'
              }`}
              title={theme === 'dark' ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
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
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-colors border ${
                scrolled && theme === 'light'
                  ? 'border-hettaf-charcoal/30 text-hettaf-charcoal bg-hettaf-alabaster shadow-sm'
                  : 'border-white/30 text-white bg-black/40'
              }`}
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-1.5 rounded-full transition-colors ${
                scrolled && theme === 'light' ? 'text-hettaf-taupe hover:bg-black/5' : 'text-hettaf-camel hover:bg-white/10'
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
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
              onClick={() => setMobileOpen(!mobileOpen)}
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
        <div className={`fixed inset-0 z-50 h-[100dvh] w-full flex flex-col justify-between p-6 sm:p-8 overflow-y-auto animate-fade-in ${
          theme === 'dark' 
            ? 'bg-[#141412] text-white' 
            : 'bg-[#FAF8F5] text-hettaf-charcoal'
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
              {/* Language Switch */}
              <button
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors border ${
                  theme === 'light'
                    ? 'border-hettaf-charcoal/20 text-hettaf-charcoal bg-white shadow-sm'
                    : 'border-white/20 text-white bg-white/10'
                }`}
              >
                {lang === 'ar' ? 'EN' : 'عربي'}
              </button>

              {/* Theme Switch */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`p-2 rounded-full border transition-colors ${
                  theme === 'light'
                    ? 'border-hettaf-charcoal/20 text-hettaf-charcoal bg-white shadow-sm'
                    : 'border-white/20 text-hettaf-camel bg-white/10'
                }`}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Close Button */}
              <button
                onClick={() => setMobileOpen(false)}
                className={`p-2 rounded-full border transition-all ${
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
                setMobileOpen(false);
                onOpenContact();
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
