import React, { useState, useEffect } from 'react';
import { translations, authenticProjects } from './data/translations';
import Navbar from './components/Navbar';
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

  const t = translations[lang] || translations.ar;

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
    <div className={`min-h-screen transition-colors duration-500 selection:bg-hettaf-camel selection:text-hettaf-obsidian ${
      theme === 'dark' ? 'bg-hettaf-obsidian text-white' : 'bg-hettaf-alabaster text-hettaf-charcoal'
    }`}>
      
      {/* Header & Sticky Navigation */}
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        t={t}
        onOpenContact={scrollToContact}
      />

      <main>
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