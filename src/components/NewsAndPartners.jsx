import React from 'react';
import { Newspaper, Calendar, ArrowLeft, ShieldCheck, Award } from 'lucide-react';
import { companyData } from '../data/mockData';

export default function NewsAndPartners({ onOpenVipModal }) {
  const partners = [
    { name: "البنك الأهلي السعودي (SNB)", tag: "شريك تمويلي" },
    { name: "مصرف الراجحي", tag: "شريك تمويلي" },
    { name: "بنك الرياض", tag: "شريك استثماري" },
    { name: "بنك البلاد", tag: "شريك تمويلي" },
    { name: "الهيئة العامة للعقار (فال)", tag: "جهة الترخيص" },
    { name: "برنامج وافي", tag: "اعتماد البيع على الخارطة" },
  ];

  return (
    <section id="news" className="py-24 bg-hettaf-alabaster relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <div className="inline-block text-hettaf-taupe text-xs uppercase font-extrabold tracking-widest px-3 py-1 bg-hettaf-sand/30 rounded-full mb-3">
              المركز الإعلامي والمستجدات
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-hettaf-charcoal tracking-tight mb-3">
              آخر أخبار وإنجازات "هتاف"
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              نشارككم أحدث الصفقات العقارية، إطلاق الصناديق الاستثمارية، وتطورات الإنجاز في مشاريعنا النوعية.
            </p>
          </div>
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {companyData.news.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl p-8 border border-hettaf-sand/30 shadow-luxury hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="px-3 py-1 rounded-full bg-hettaf-charcoal text-hettaf-camel font-bold">
                    {item.tag}
                  </span>
                  <span className="text-gray-400 font-medium flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h3 className="text-lg font-black text-hettaf-charcoal mb-3 group-hover:text-hettaf-taupe transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed font-light line-clamp-3">
                  {item.summary}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-hettaf-taupe group-hover:text-hettaf-charcoal">
                <span>قراءة التفاصيل الكاملة</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Strategic Partners & Accreditation Bar */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-hettaf-sand/40 shadow-sm text-center">
          <span className="text-xs uppercase font-extrabold text-gray-400 tracking-widest block mb-2">
            شراكات الثقة والاعتمادات الرسمية
          </span>
          <h3 className="text-2xl font-black text-hettaf-charcoal mb-8">
            نتعاون مع كبرى المؤسسات المصرفية والجهات التنظيمية في المملكة
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="bg-hettaf-alabaster/70 border border-hettaf-sand/30 hover:border-hettaf-camel rounded-2xl p-4 text-center transition-all duration-200"
              >
                <Award className="w-6 h-6 text-hettaf-taupe mx-auto mb-2" />
                <span className="block text-xs font-bold text-hettaf-charcoal leading-tight">{partner.name}</span>
                <span className="block text-[10px] text-gray-500 mt-1">{partner.tag}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
