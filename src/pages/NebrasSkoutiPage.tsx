import React from 'react';
import { Link } from 'react-router-dom';
import { HeroBanner } from '../components/ui/HeroBanner';
import { SectionCard } from '../components/ui/SectionCard';
import { GraduationCap, Briefcase, Globe2, Building, CheckCircle2, ArrowRight } from 'lucide-react';
import { FOUNDER_DATA } from '../data/siteData';
import { MAJOR_PROJECTS } from '../data/projectsData';

export const NebrasSkoutiPage: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* Hero Banner */}
      <HeroBanner
        bgImage="/assets/images/hero_projects.jpg"
        title="DR. NEBRAS SKOUTI"
        arabicTitle="د. نبراس السقوطي"
        subtitle="Chairman & General Manager | Ph.D. Civil Eng."
      />

      {/* Main Content Card */}
      <SectionCard maxWidth="5xl">
        <div className="space-y-12">
          {/* Header Profile Summary */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 pb-10 border-b border-gray-200">
            <div className="w-40 h-52 sm:w-48 sm:h-60 rounded-xl overflow-hidden shadow-lg border-4 border-white bg-gray-100 flex-shrink-0">
              <img
                src={FOUNDER_DATA.image}
                alt={FOUNDER_DATA.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="space-y-4 text-center md:text-left flex-grow">
              <div>
                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-gray-900 leading-tight">
                  DR. NEBRAS SKOUTI (Ph.D. Civil Eng.)
                </h2>
                <p className="font-arabic font-bold text-lg text-brand-red mt-1">
                  {FOUNDER_DATA.nameAr}
                </p>
              </div>

              <div className="space-y-1 text-sm text-gray-700">
                <p className="font-semibold text-gray-900">
                  <span className="text-brand-red">Chairman & General Manager</span> of:
                </p>
                <p className="font-medium text-gray-800">
                  Al Khobara Al Arab Engineering Consultants – Ras Al Khaimah, UAE
                </p>
                <p dir="rtl" className="font-arabic text-gray-600 font-medium">
                  الخبراء العرب للاستشارات الهندسية – رأس الخيمة – الإمارات العربية المتحدة
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-xs sm:text-sm text-gray-700 leading-relaxed space-y-1">
                <p className="font-medium text-gray-900">
                  Established in RAK, with big experience more than 36 years.
                </p>
                <p>
                  26 years of them in Dubai & Abu Dhabi – United Arab Emirates, and more than 18 years of them leading AREX as General Manager mainly in Dubai.
                </p>
                <p dir="rtl" className="font-arabic text-gray-600 pt-1 text-xs">
                  خبرة هندسية واسعة في إدارة وتصميم والإشراف على الأبراج والمجمعات السكنية والصناعية ومشاريع البنية التحتية.
                </p>
              </div>
            </div>
          </div>

          {/* Educational Background */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-gray-900 border-b border-gray-100 pb-3">
              <GraduationCap className="w-6 h-6 text-brand-red" />
              <h3 className="font-serif font-bold text-xl sm:text-2xl">
                Educational Background
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FOUNDER_DATA.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-gray-50 rounded-lg border border-gray-200/80 space-y-1.5"
                >
                  <span className="inline-block px-2.5 py-0.5 bg-red-100 text-brand-red text-xs font-bold rounded">
                    Year {edu.year}
                  </span>
                  <h4 className="font-semibold text-sm sm:text-base text-gray-900">
                    {edu.degree}
                  </h4>
                  <p className="text-xs text-gray-600">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Service Record */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-gray-900 border-b border-gray-100 pb-3">
              <Briefcase className="w-6 h-6 text-brand-red" />
              <h3 className="font-serif font-bold text-xl sm:text-2xl">
                Service Record & Professional Experience
              </h3>
            </div>

            <div className="space-y-4">
              {FOUNDER_DATA.serviceRecord.map((record, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-white rounded-lg border border-gray-200/90 shadow-sm hover:border-brand-red/50 transition-colors space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-xs font-bold text-brand-red bg-red-50 px-2.5 py-1 rounded inline-block self-start">
                      {record.period}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      {record.role}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-base text-gray-900">
                    {record.company}
                  </h4>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {record.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-gray-900 border-b border-gray-100 pb-3">
              <Globe2 className="w-6 h-6 text-brand-red" />
              <h3 className="font-serif font-bold text-xl sm:text-2xl">
                Languages
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {FOUNDER_DATA.languages.map((lang, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center space-y-1"
                >
                  <p className="font-bold text-base text-gray-900">{lang.name}</p>
                  <p className="text-xs text-gray-600">{lang.proficiency}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Representative Projects Managed */}
          <div className="space-y-6 pt-6 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-gray-900">
                <Building className="w-6 h-6 text-brand-red" />
                <h3 className="font-serif font-bold text-xl sm:text-2xl">
                  Representative Projects
                </h3>
              </div>
              <Link
                to="/projects"
                className="text-xs sm:text-sm font-semibold text-brand-red hover:underline flex items-center gap-1"
              >
                <span>View Full Galleries & Slides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <p className="text-xs sm:text-sm text-gray-600">
              The following projects represent key milestones planned, designed, and supervised under Dr. Nebras Skouti's direct leadership:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {MAJOR_PROJECTS.map((project, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-gray-50/80 rounded-md border border-gray-200 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-semibold text-xs sm:text-sm text-gray-900">
                      {project.title}
                    </p>
                    <p className="text-[11px] text-gray-500">
                      {project.specs ? `${project.specs} • ` : ''}{project.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
