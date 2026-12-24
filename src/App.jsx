import React, { useState, useEffect, useCallback, useRef } from 'react';
import { translations, authenticProjects } from './data/translations';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import BankPartners from './components/BankPartners';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import InvestmentCalculator from './components/InvestmentCalculator';
import CommunitiesSection from './components/CommunitiesSection';
import InvestorsSection from './components/InvestorsSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('hettaf_lang') || 'ar');
  const [theme, setTheme] = useState(() => localStorage.getItem('hettaf_theme') || 'dark');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLangSwitching, setIsLangSwitching] = useState(false);
  const [isThemeGliding, setIsThemeGliding] = useState(false);
  const langTimerRef = useRef(null);
  const themeTimerRef = useRef(null);

  const t = translations[lang] || translations.ar;

  const toggleTheme = useCallback(() => {
    if (themeTimerRef.current) clearTimeout(themeTimerRef.current);
    setIsThemeGliding(true);
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    themeTimerRef.current = setTimeout(() => {
      setIsThemeGliding(false);
    }, 480);
  }, []);

  const toggleLang = useCallback((nextLang) => {
    const target = nextLang || (lang === 'ar' ? 'en' : 'ar');
    if (target === lang) return;

    if (langTimerRef.current) clearTimeout(langTimerRef.current);
    setIsLangSwitching(true);

    setTimeout(() => {
      setLang(target);
    }, 150);

    langTimerRef.current = setTimeout(() => {
      setIsLangSwitching(false);
    }, 260);
  }, [lang]);

  useEffect(() => {
    // Persist language and update HTML dir and lang attributes
    localStorage.setItem('hettaf_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    // Persist theme and update dark class on root element
    localStorage.setItem('hettaf_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`relative min-h-screen selection:bg-hettaf-camel selection:text-hettaf-obsidian ${
      isThemeGliding ? 'theme-smooth-transition' : 'transition-colors duration-500'
    } ${
      theme === 'dark' ? 'bg-[#0e0d0b] text-white' : 'bg-[#EFEAE0] text-hettaf-charcoal'
    }`}>
      
      {/* Fixed Warm Liquid-Glass Aurora Backdrop (shines through all frosted glass cards) */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-500 ${
          theme === 'dark' ? 'glass-aurora-dark' : 'glass-aurora-light'
        }`}
      />

      {/* Silky Scroll Progress Line */}
      <ScrollProgress />

      {/* Header & Sticky Navigation */}
      <Navbar
        lang={lang}
        setLang={toggleLang}
        theme={theme}
        setTheme={toggleTheme}
        t={t}
        onOpenContact={scrollToContact}
      />

      <main className={`relative z-10 ${isLangSwitching ? 'lang-switching-content' : 'lang-normal-content'}`}>
        {/* Full-Bleed Grand Architectural Hero with Brand Film Modal */}
        <Hero
          t={t}
          lang={lang}
          onOpenContact={scrollToContact}
        />

        {/* Grand Corporate Statistics */}
        <StatsSection
          t={t}
          theme={theme}
        />

        {/* Accredited Saudi Bank Partners & 10-Year Warranties Ecosystem */}
        <BankPartners
          t={t}
          theme={theme}
          lang={lang}
        />

        {/* About Hettaf, Mission & Vision (Al Ramz Style) */}
        <AboutSection
          t={t}
          theme={theme}
          lang={lang}
          onOpenContact={scrollToContact}
        />

        {/* Architectural Projects Showcase */}
        <ProjectsSection
          t={t}
          theme={theme}
          lang={lang}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />

        {/* Interactive Smart Mortgage & Investment Yield Calculator */}
        <InvestmentCalculator
          t={t}
          theme={theme}
          lang={lang}
          onOpenContact={scrollToContact}
        />

        {/* Master Communities & Lifestyle */}
        <CommunitiesSection
          t={t}
          theme={theme}
        />

        {/* Institutional Investors & Strategic Funds */}
        <InvestorsSection
          t={t}
          theme={theme}
          onOpenContact={scrollToContact}
        />

        {/* VIP Inquiry & Direct Contact */}
        <ContactSection
          t={t}
          theme={theme}
          lang={lang}
        />
      </main>

      {/* Monochromatic Luxury Footer */}
      <Footer
        t={t}
        theme={theme}
        lang={lang}
      />

      {/* Editorial Project Modal with 3D Renders & 2D Floor Plans */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          t={t}
          theme={theme}
          lang={lang}
          onOpenContact={scrollToContact}
        />
      )}

    </div>
  );
}