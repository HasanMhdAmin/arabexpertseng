import React from 'react';
import { Link } from 'react-router-dom';
import { HeroBanner } from '../components/ui/HeroBanner';
import { SectionCard } from '../components/ui/SectionCard';
import { ProjectGallery } from '../components/projects/ProjectGallery';
import { ProjectList } from '../components/projects/ProjectList';
import { VILLA_GALLERY, MASTER_PLANNING_GALLERY } from '../data/projectsData';

export const ProjectsPage: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* Hero Banner */}
      <HeroBanner
        bgImage="/assets/images/hero_projects.jpg"
        title="Projects"
        subtitle="Iconic Skyscrapers, Master Planned Communities & Engineering Consultations"
      />

      {/* Main Container */}
      <SectionCard maxWidth="7xl">
        <div className="space-y-16">
          {/* Introductory Note */}
          <div className="bg-gray-50 border-l-4 border-brand-red p-5 sm:p-6 rounded-r-lg space-y-2">
            <p className="text-sm sm:text-base text-gray-800 leading-relaxed">
              The following projects (not limited to) done by{' '}
              <span className="font-semibold text-gray-900">AREX (Dubai)</span>{' '}
              <span className="font-arabic font-bold text-gray-900">
                الخبراء العرب للاستشارات الهندسية_دبي
              </span>{' '}
              under management, supervision, control and advice of{' '}
              <Link
                to="/nebras-skouti"
                className="text-brand-red font-bold hover:underline inline-flex items-center gap-1"
              >
                Dr. Nebras Skouti
              </Link>{' '}
              when He was The Manager Of Arex.
            </p>
            <p className="text-xs text-gray-500 font-arabic">
              تشمل المشاريع أبراجاً شاهقة على شارع الشيخ زايد، مجمعات فلل سكنية في دبي لاند والفجيرة، منشآت صناعية ومستودعات، ومشاريع حكومية لوزارة الأشغال العامة والإسكان.
            </p>
          </div>

          {/* Gallery 1: Villa Architecture & Elevations */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-8 bg-brand-red rounded-full" />
              <div>
                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-gray-900">
                  Villa Architecture & Floor Plans
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 font-arabic">
                  مخططات وتصاميم الفلل السكنية ثلاثية الأبعاد والمناظير المعمارية
                </p>
              </div>
            </div>

            <ProjectGallery
              title="Architectural Floor Plans & 3D Elevations"
              subtitle="Detailed functional room distribution, luxury majlis layouts, and modern facade visualizations."
              items={VILLA_GALLERY}
            />
          </div>

          {/* Gallery 2: Master Planning & Developments */}
          <div className="space-y-4 pt-6 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-8 bg-brand-red rounded-full" />
              <div>
                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-gray-900">
                  Master Planning & Urban Infrastructure
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 font-arabic">
                  المخططات الحضرية العامة والمشاريع الكبرى في دبي والإمارات
                </p>
              </div>
            </div>

            <ProjectGallery
              title="Master Planning & High-Rise Towers Slideshow"
              subtitle="Full master plan schemes for Falcon City of Wonders, Business Bay towers, and urban zoning."
              items={MASTER_PLANNING_GALLERY}
            />
          </div>

          {/* Categorized Major Projects Portfolio */}
          <div className="space-y-6 pt-10 border-t border-gray-200">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                Exhaustive Record
              </span>
              <h2 className="font-serif text-3xl font-bold text-gray-900">
                Major Projects Portfolio
              </h2>
              <p className="text-xs sm:text-sm text-gray-600">
                Browse our completed and managed developments by sector or search by project name and location.
              </p>
              <div className="w-16 h-1 bg-brand-red mx-auto rounded-full mt-2" />
            </div>

            <ProjectList />
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
