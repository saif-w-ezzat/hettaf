import React, { useState } from 'react';
import { MapPin, Building, Calendar, ArrowLeft, Eye, CheckCircle, Sparkles, Filter } from 'lucide-react';
import { companyData } from '../data/mockData';

export default function ProjectsExplorer({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'كافة المشاريع' },
    { id: 'residential', label: 'شقق ومجتمعات' },
    { id: 'villas', label: 'فلل وقصور فاخرة' },
    { id: 'commercial', label: 'أبراج ومكاتب أعمال' },
    { id: 'ready', label: 'جاهز للتسليم الفوري' },
  ];

  const filteredProjects = companyData.projects.filter(p => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ready') return p.status === 'ready';
    return p.category === activeFilter;
  });

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <div className="inline-block text-hettaf-taupe text-xs uppercase font-extrabold tracking-widest px-3 py-1 bg-hettaf-alabaster rounded-full mb-3 border border-hettaf-sand/30">
              محفظة المشاريع
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-hettaf-charcoal tracking-tight mb-3">
              مشاريع استثنائية تنبض بالحياة
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              اخترنا بعناية أحدث المواقع وأكثرها طلباً، لنبني صروحاً معمارية متكاملة تحقق أعلى معايير الرفاهية والعائد الاستثماري.
            </p>
          </div>

          {/* Direct CTA */}
          <div className="mt-6 md:mt-0">
            <span className="text-xs font-bold text-gray-500 block mb-1">مرخصة تحت إشراف:</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold border border-green-200">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>رخصة فال العقارية • مشروع معتمد من وافي</span>
            </span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                activeFilter === tab.id
                  ? 'bg-hettaf-charcoal text-white shadow-md'
                  : 'bg-hettaf-alabaster text-hettaf-taupe hover:bg-hettaf-sand/20 border border-hettaf-sand/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-luxury hover:shadow-2xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => onSelectProject(project)}
            >
              {/* Project Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Status Badges */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md shadow-sm ${
                    project.status === 'ready'
                      ? 'bg-emerald-600/90 text-white'
                      : 'bg-hettaf-charcoal/80 text-hettaf-camel border border-hettaf-camel/40'
                  }`}>
                    {project.statusLabel}
                  </span>
                </div>

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-hettaf-charcoal backdrop-blur-md">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Quick Info on Image */}
                <div className="absolute bottom-4 right-4 left-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-hettaf-sand mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="text-xl font-black text-white group-hover:text-hettaf-camel transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Project Details Body */}
              <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                
                <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed mb-6 font-light">
                  {project.description}
                </p>

                {/* Key Spec Grid */}
                <div className="grid grid-cols-2 gap-3 py-4 border-y border-gray-100 mb-6 bg-hettaf-alabaster/50 rounded-2xl p-3">
                  <div>
                    <span className="block text-[11px] text-gray-500 font-semibold">المساحات</span>
                    <span className="text-xs font-bold text-hettaf-charcoal">{project.areaRange}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-gray-500 font-semibold">عدد الوحدات</span>
                    <span className="text-xs font-bold text-hettaf-charcoal">{project.unitsCount}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-gray-500 font-semibold">تاريخ التسليم</span>
                    <span className="text-xs font-bold text-hettaf-charcoal">{project.deliveryYear}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-gray-500 font-semibold">الأسعار تبدأ من</span>
                    <span className="text-xs font-bold text-hettaf-taupe">{project.startingPrice} ريال</span>
                  </div>
                </div>

                {/* Completion Progress Bar */}
                {project.status !== 'ready' && (
                  <div className="mb-6">
                    <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                      <span className="text-gray-600">نسبة الإنجاز الإنشائي:</span>
                      <span className="text-hettaf-taupe">{project.completionRate}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-hettaf-taupe to-hettaf-camel rounded-full transition-all duration-500"
                        style={{ width: `${project.completionRate}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Card CTA */}
                <button
                  onClick={() => onSelectProject(project)}
                  className="w-full bg-hettaf-alabaster hover:bg-hettaf-charcoal text-hettaf-charcoal hover:text-white font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-sm border border-hettaf-sand/40 group-hover:border-hettaf-charcoal"
                >
                  <Eye className="w-4 h-4 text-hettaf-camel" />
                  <span>عرض المخططات والمواصفات الكاملة</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </button>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
