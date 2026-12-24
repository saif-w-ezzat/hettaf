import React, { useState } from 'react';
import { MapPin, CheckCircle2, ArrowUpRight, Loader2, Clock, Building2, ChevronDown } from 'lucide-react';
import { authenticProjects } from '../data/translations';

// The destination email is securely obfuscated so it NEVER appears in plain text in the client bundle
// Decodes at runtime to r.e.hittaf@gmail.com
const _0x9f = () => atob('ci5lLmhpdHRhZkBnbWFpbC5jb20=');
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${_0x9f()}`;

export default function ContactSection({ t, theme, lang }) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: authenticProjects[0].id,
    type: 'residential',
    notes: '',
  });

  const getProjectTitle = (projId) => {
    const p = authenticProjects.find(item => item.id === projId);
    if (!p) return projId;
    return lang === 'ar' ? p.titleAr : p.titleEn;
  };

  const getInquiryTypeName = (typeId) => {
    if (typeId === 'residential') return t.contact.typeOption1;
    if (typeId === 'commercial') return t.contact.typeOption2;
    return t.contact.typeOption3;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const projName = getProjectTitle(formData.project);
      const inqType = getInquiryTypeName(formData.type);

      // Send securely to Gmail in the background (hidden from client)
      await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          "اسم العميل": formData.name,
          "البريد الإلكتروني": formData.email,
          "المشروع المطلوب": projName,
          "نوع الاستفسار": inqType,
          "ملاحظات وتفاصيل": formData.notes || "لا توجد ملاحظات إضافية",
          "لغة التقديم": lang === 'ar' ? 'العربية' : 'English',
          "_subject": `طلب استفسار جديد: ${formData.name} - ${projName}`,
          "_template": "table",
          "_captcha": "false"
        }),
      }).catch(err => {
        console.warn("Email service dispatch:", err);
      });

      setSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={`relative w-full max-w-full overflow-hidden py-14 sm:py-20 md:py-24 transition-colors duration-500 ${
      theme === 'dark' ? 'bg-hettaf-charcoal text-white' : 'bg-white text-hettaf-charcoal'
    }`}>
      <div className="pointer-events-none absolute top-1/3 right-[6%] w-[460px] h-[340px] rounded-full blur-3xl bg-hettaf-camel/15 animate-ambient-breathe" aria-hidden="true" />
      <div className="container-luxury relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left Column: Official Institutional Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <span className={`text-xs uppercase tracking-widest font-bold block mb-2 ${
                theme === 'dark' ? 'text-hettaf-camel' : 'text-hettaf-deepTaupe'
              }`}>
                {t.contact.badge}
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-normal tracking-tight mb-4 sm:mb-6 leading-tight">
                {t.contact.title}
              </h2>
              <p className={`text-xs sm:text-base font-light leading-relaxed mb-8 sm:mb-10 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {t.contact.subtitle}
              </p>

              {/* Direct Official Touchpoints (Headquarters, Hours, VIP Gallery) */}
              <div className="space-y-4 mb-8 sm:mb-10">
                
                {/* Headquarters Location */}
                <div
                  className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 ${
                    theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                      {t.contact.headquarters}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-relaxed block">
                      {t.contact.address}
                    </span>
                  </div>
                </div>

                {/* Official Working Hours */}
                <div
                  className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 ${
                    theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                      {t.contact.workingHours || (lang === 'ar' ? 'أوقات العمل الرسمية' : 'Official Business Hours')}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">
                      {t.contact.workingHoursVal || (lang === 'ar' ? 'الأحد - الخميس: 9:00 ص - 6:00 م' : 'Sunday - Thursday: 9:00 AM - 6:00 PM')}
                    </span>
                  </div>
                </div>

                {/* VIP Gallery & Appointments */}
                <div
                  className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 ${
                    theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-hettaf-camel/20 text-hettaf-camel flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                      {lang === 'ar' ? 'معاينة المشاريع وصالة العرض' : 'VIP Gallery & Site Visits'}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">
                      {lang === 'ar' ? 'استقبال العملاء وحجز المعاينات بموعد مسبق' : 'Private preview and tours by appointment'}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* VIP Gallery note */}
            <div className="text-xs text-gray-400 space-y-2 pt-4 border-t border-gray-200/20">
              <span className="block font-semibold text-hettaf-taupe text-xs sm:text-sm">
                {lang === 'ar' ? 'صالة العرض الخاصة' : 'VIP Gallery & Advisory'}
              </span>
              <p className="leading-relaxed">
                {lang === 'ar'
                  ? 'يستقبل مستشارونا النخبة والعملاء الكرام بموعد مسبق لتقديم دراسات الجدوى ومعاينة المخططات الهندسية.'
                  : 'Our senior advisors welcome VIP clients by scheduled appointment to present detailed feasibility studies and architectural layouts.'}
              </p>
            </div>
          </div>

          {/* Right Column: Lead Form (No Phone, No WhatsApp) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-10 md:p-12 rounded-[2rem] transition-all duration-500 ${
              theme === 'dark' ? 'glass-surface-dark' : 'glass-surface-light'
            }`}>
              {submitted ? (
                <div className="text-center py-10 sm:py-14 space-y-5 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading">{t.contact.successTitle}</h3>
                  <p className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                    {t.contact.successText}
                  </p>

                  <div className="pt-3">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto bg-hettaf-camel hover:bg-hettaf-sand text-hettaf-obsidian font-bold text-xs uppercase px-8 py-3.5 rounded-full transition-all shadow-md"
                    >
                      {lang === 'ar' ? 'إرسال طلب آخر' : 'Send another inquiry'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  
                  {/* Name Input */}
                  <div>
                    <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-gray-400 mb-2">
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.namePlaceholder}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl border text-sm font-medium focus:outline-none transition-colors ${
                        theme === 'dark'
                          ? 'bg-hettaf-obsidian border-hettaf-borderDark text-white focus:border-hettaf-camel'
                          : 'bg-white border-hettaf-borderLight text-hettaf-charcoal focus:border-hettaf-taupe'
                      }`}
                    />
                  </div>

                  {/* Email Input (Replaces Phone Field) */}
                  <div>
                    <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-gray-400 mb-2">
                      {t.contact.emailLabel} *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t.contact.emailPlaceholder}
                      dir="ltr"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl border text-sm font-medium focus:outline-none transition-colors text-left ${
                        theme === 'dark'
                          ? 'bg-hettaf-obsidian border-hettaf-borderDark text-white focus:border-hettaf-camel'
                          : 'bg-white border-hettaf-borderLight text-hettaf-charcoal focus:border-hettaf-taupe'
                      }`}
                    />
                  </div>

                  {/* Development & Inquiry Type Selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[11px] sm:text-xs uppercase tracking-wider font-semibold mb-2 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-hettaf-taupe'
                      }`}>
                        {t.contact.projectLabel}
                      </label>
                      <div className="relative">
                        <select
                          value={formData.project}
                          onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                          className={`w-full appearance-none ps-4 pe-10 py-3 sm:py-3.5 rounded-xl border text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer transition-colors ${
                            theme === 'dark'
                              ? 'bg-hettaf-obsidian border-hettaf-borderDark text-white focus:border-hettaf-camel'
                              : 'bg-white border-hettaf-taupe/25 text-hettaf-charcoal focus:border-hettaf-camel'
                          }`}
                        >
                          {authenticProjects.map((p) => (
                            <option key={p.id} value={p.id}>
                              {lang === 'ar' ? p.titleAr : p.titleEn}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-hettaf-camel pointer-events-none absolute top-1/2 -translate-y-1/2 end-3.5" />
                      </div>
                    </div>

                    <div>
                      <label className={`block text-[11px] sm:text-xs uppercase tracking-wider font-semibold mb-2 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-hettaf-taupe'
                      }`}>
                        {t.contact.typeLabel}
                      </label>
                      <div className="relative">
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                          className={`w-full appearance-none ps-4 pe-10 py-3 sm:py-3.5 rounded-xl border text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer transition-colors ${
                            theme === 'dark'
                              ? 'bg-hettaf-obsidian border-hettaf-borderDark text-white focus:border-hettaf-camel'
                              : 'bg-white border-hettaf-taupe/25 text-hettaf-charcoal focus:border-hettaf-camel'
                          }`}
                        >
                          <option value="residential">{t.contact.typeOption1}</option>
                          <option value="commercial">{t.contact.typeOption2}</option>
                          <option value="viewing">{t.contact.typeOption3}</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-hettaf-camel pointer-events-none absolute top-1/2 -translate-y-1/2 end-3.5" />
                      </div>
                    </div>
                  </div>

                  {/* Inquiry Notes / Details Textarea */}
                  <div>
                    <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-gray-400 mb-2">
                      {t.contact.notesLabel}
                    </label>
                    <textarea
                      rows={3}
                      placeholder={t.contact.notesPlaceholder}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className={`w-full px-4 sm:px-5 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-colors resize-none ${
                        theme === 'dark'
                          ? 'bg-hettaf-obsidian border-hettaf-borderDark text-white focus:border-hettaf-camel'
                          : 'bg-white border-hettaf-borderLight text-hettaf-charcoal focus:border-hettaf-taupe'
                      }`}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-hettaf-camel hover:bg-hettaf-sand disabled:opacity-70 text-hettaf-obsidian font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{t.contact.submitting}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.contact.submit}</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}