import React from 'react';
import { HeroBanner } from '../components/ui/HeroBanner';
import { SectionCard } from '../components/ui/SectionCard';
import { TeamCard } from '../components/team/TeamCard';
import { Award, CheckCircle2, Shield } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const departments = [
    {
      title: 'Architectural & Conceptual Design',
      titleAr: 'التصميم المعماري والتخطيط',
      desc: 'Creating sustainable, modern villa and tower concepts aligned with municipal master regulations.',
    },
    {
      title: 'Civil & Structural Engineering',
      titleAr: 'الهندسة المدنية والإنشائية',
      desc: 'Rigorous finite-element analysis, foundation design, and structural safety certifications.',
    },
    {
      title: 'Site Supervision & Quality Assurance',
      titleAr: 'الإشراف الهندسي وضمان الجودة',
      desc: 'Continuous on-site inspection, material testing validation, and contractor compliance audits.',
    },
    {
      title: 'Statutory Permitting & Municipal Licensing',
      titleAr: 'التراخيص البلدية والجهات الحكومية',
      desc: 'Expedited processing through RAK Municipality, Dubai Municipality, Civil Defense, and utilities.',
    },
  ];

  return (
    <div className="space-y-0">
      {/* Hero Banner */}
      <HeroBanner
        bgImage="/assets/images/hero_team.jpg"
        title="Team"
        subtitle="Leadership & Certified Engineering Experts Dedicated to Your Vision"
      />

      {/* Main Container */}
      <SectionCard maxWidth="5xl">
        <div className="space-y-16">
          {/* Main Heading */}
          <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
              Meet Our Team
            </h2>
            <div className="w-16 h-1 bg-brand-red mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto pt-1 font-arabic">
              فريق هندسي استشاري متكامل بقيادة كفاءات هندسية رائدة في دولة الإمارات العربية المتحدة
            </p>
          </div>

          {/* Primary Founder Card */}
          <TeamCard showBioSnippet={true} />

          {/* Department Disciplines */}
          <div className="space-y-6 pt-10 border-t border-gray-100">
            <div className="text-center space-y-1">
              <h3 className="font-serif font-bold text-xl text-gray-900">
                Our Engineering Disciplines
              </h3>
              <p className="text-xs text-gray-500">
                Integrated consultancy teams managing every stage from blueprint to turnkey delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {departments.map((dept, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-lg bg-gray-50 border border-gray-200/70 hover:border-brand-red/40 hover:bg-white hover:shadow-sm transition-all"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-semibold text-sm text-gray-900">{dept.title}</h4>
                      <p dir="rtl" className="font-arabic text-xs font-semibold text-gray-500">
                        {dept.titleAr}
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed pt-1">
                        {dept.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Standards & Philosophy */}
          <div className="bg-brand-dark text-white p-6 sm:p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-semibold text-brand-red uppercase tracking-wider">
                Engineering Integrity
              </span>
              <h4 className="text-lg sm:text-xl font-bold font-serif">
                36+ Years of Proven Technical Mastery
              </h4>
              <p className="text-xs text-gray-300 max-w-xl">
                Every project benefits from direct executive oversight, ensuring zero compromise on structural safety, value engineering, and architectural elegance.
              </p>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <div className="p-3 bg-white/10 rounded-lg text-center">
                <Shield className="w-6 h-6 text-brand-red mx-auto" />
                <span className="text-[10px] font-semibold tracking-wide uppercase mt-1 block">Safety First</span>
              </div>
              <div className="p-3 bg-white/10 rounded-lg text-center">
                <Award className="w-6 h-6 text-brand-red mx-auto" />
                <span className="text-[10px] font-semibold tracking-wide uppercase mt-1 block">Certified UAE</span>
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
