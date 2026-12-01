import React from 'react';
import { ShieldCheck, MapPin } from 'lucide-react';

export default function Footer({ t, theme, lang }) {
  return (
    <footer className={`w-full max-w-full overflow-hidden pt-16 sm:pt-24 pb-10 sm:pb-14 border-t transition-colors duration-500 ${
      theme === 'dark' ? 'bg-hettaf-obsidian border-hettaf-borderDark text-white' : 'bg-hettaf-charcoal border-black/20 text-white'
    }`}>
      <div className="container-luxury">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 pb-12 sm:pb-16 border-b border-white/10">
          
          {/* Logo & Vision */}
          <div className="lg:col-span-5 space-y-4">
            <img
              src="/brand/hettaf_logo_light.png"
              alt="Hettaf Real Estate"
              className="h-9 sm:h-11 w-auto object-contain mb-4"
            />
            <p className="text-xs sm:text-sm font-light text-gray-400 max-w-sm leading-relaxed">
              {t.footer.aboutCompany}
            </p>
            <div className="pt-2 text-xs text-hettaf-camel font-medium space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-hettaf-sand shrink-0" />
                <span>{t.footer.licenseVal}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-hettaf-sand shrink-0" />
                <span>{t.footer.licenseWafi}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <span className="text-xs uppercase tracking-widest text-hettaf-camel font-semibold block mb-4">
              {t.footer.quickLinks}
            </span>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-gray-400 font-light">
              <li><a href="#hero" className="hover:text-white transition-colors">{t.nav.home}</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">{t.nav.about}</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">{t.nav.projects}</a></li>
              <li><a href="#communities" className="hover:text-white transition-colors">{t.nav.communities}</a></li>
              <li><a href="#investors" className="hover:text-white transition-colors">{t.nav.investors}</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-widest text-hettaf-camel font-semibold block mb-4">
              {t.nav.contact}
            </span>
            <div className="space-y-3 text-xs sm:text-sm text-gray-400 font-light">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-hettaf-camel shrink-0 mt-0.5" />
                <span className="leading-relaxed">{t.contact.address}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-gray-500 font-light text-center sm:text-right">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-5 sm:gap-6">
            <a href="#privacy" className="hover:text-gray-300 transition-colors">{t.footer.privacy}</a>
            <a href="#terms" className="hover:text-gray-300 transition-colors">{t.footer.terms}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
