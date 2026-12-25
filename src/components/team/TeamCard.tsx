import React from 'react';
import { Link } from 'react-router-dom';
import { Award, GraduationCap, ArrowRight, Briefcase } from 'lucide-react';
import { FOUNDER_DATA } from '../../data/siteData';

interface TeamCardProps {
  showBioSnippet?: boolean;
}

export const TeamCard: React.FC<TeamCardProps> = ({ showBioSnippet = true }) => {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-gray-200">
      <div className="flex flex-col sm:flex-row items-center sm:items-start p-6 sm:p-8 gap-6 sm:gap-8 text-center sm:text-left">
        {/* Headshot Photo */}
        <div className="relative flex-shrink-0 group">
          <div className="w-36 h-44 sm:w-40 sm:h-48 rounded-lg overflow-hidden shadow-md border-4 border-white bg-gray-100">
            <img
              src={FOUNDER_DATA.image}
              alt={FOUNDER_DATA.name}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-brand-red text-white p-1.5 rounded-full shadow-md">
            <Award className="w-4 h-4" />
          </div>
        </div>

        {/* Info Column */}
        <div className="flex-grow space-y-3">
          <div>
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-gray-900 leading-tight">
              {FOUNDER_DATA.name}
            </h3>
            <p className="font-arabic text-sm text-gray-500 font-semibold mt-0.5">
              {FOUNDER_DATA.nameAr}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-brand-red uppercase tracking-wide">
              {FOUNDER_DATA.roleEn}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-gray-600 font-medium">
              <GraduationCap className="w-4 h-4 text-brand-red" />
              <span>{FOUNDER_DATA.credential}</span>
            </div>
          </div>

          {showBioSnippet && (
            <div className="pt-2 border-t border-gray-100 space-y-2 text-xs text-gray-600 leading-relaxed">
              <p>{FOUNDER_DATA.summaryEn}</p>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-[11px] text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-brand-red" />
                  36+ Yrs Experience
                </span>
                <span>•</span>
                <span>26+ Yrs UAE</span>
                <span>•</span>
                <span>18+ Yrs AREX GM</span>
              </div>
            </div>
          )}

          <div className="pt-3">
            <Link
              to="/nebras-skouti"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-red hover:bg-brand-red-hover text-white text-xs sm:text-sm font-semibold rounded shadow-sm hover:shadow transition-all duration-200 group"
            >
              <span>View Full C.V. & Credentials</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
