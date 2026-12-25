import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Building2, ShieldCheck, Wrench } from 'lucide-react';
import { HeroBanner } from '../components/ui/HeroBanner';
import { SectionCard } from '../components/ui/SectionCard';
import { TeamCard } from '../components/team/TeamCard';
import { OfficeDetails } from '../components/contact/OfficeDetails';
import { MapEmbed } from '../components/contact/MapEmbed';
import { SERVICES_SUMMARY, SERVICE_PILLARS, SITE_INFO } from '../data/siteData';
import { VILLA_GALLERY } from '../data/projectsData';

export const HomePage: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Compass,
    Building2,
    ShieldCheck,
    Wrench,
  };

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <HeroBanner
        bgImage="/assets/images/hero_home.jpg"
        title="Al Khobara Al Arab"
        arabicTitle="الخبراء العرب"
        subtitle="Engineering Consultants | للاستشارات الهندسية"
        ctaText="CONTACT"
        ctaLink="/contact-us"
        isHome={true}
      />

      {/* Services & Capabilities Section (Overlapping Card) */}
      <SectionCard maxWidth="6xl">
        <div className="space-y-10">
          {/* Main Bilingual Service Header */}
          <div className="text-center space-y-4 max-w-4xl mx-auto">
            <h2
              dir="rtl"
              className="font-arabic font-bold text-lg sm:text-2xl md:text-3xl lg:text-4xl text-gray-900 leading-snug"
            >
              {SERVICES_SUMMARY.arabicHeading}
            </h2>

            <div className="w-20 h-1 bg-brand-red mx-auto rounded-full" />

            <h3 className="font-serif text-lg sm:text-xl text-gray-800 font-semibold leading-relaxed">
              {SERVICES_SUMMARY.englishHeading}
            </h3>

            <div className="pt-2 text-xs sm:text-sm text-gray-600 space-y-3 leading-relaxed">
              <p dir="rtl" className="font-arabic text-gray-700 bg-gray-50 p-4 rounded-lg border border-gray-100">
                {SERVICES_SUMMARY.arabicDetails}
              </p>
              <p className="text-gray-600">
                {SERVICES_SUMMARY.englishDetails}
              </p>
            </div>
          </div>

          {/* 4 Core Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-gray-100">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = iconMap[pillar.iconName] || Building2;
              return (
                <div
                  key={pillar.id}
                  className="p-5 rounded-lg bg-gray-50/70 border border-gray-200/60 hover:bg-white hover:border-brand-red/50 hover:shadow-md transition-all duration-200 group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-md bg-red-50 text-brand-red flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-brand-red transition-colors">
                      {pillar.titleEn}
                    </h4>
                    <p dir="rtl" className="font-arabic text-xs font-semibold text-gray-500">
                      {pillar.titleAr}
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {pillar.descriptionEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionCard>

      {/* Experience & Credibility Banner */}
      <section className="bg-brand-dark text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <span className="text-xs font-semibold tracking-widest text-brand-red uppercase">
              Decades of Trust in the UAE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold">
              Established in RAK, with big experience more than {SITE_INFO.experienceYears} years.
            </h2>
            <p className="font-arabic text-sm text-gray-400">
              تأسس في رأس الخيمة مع خبرة تمتد لأكثر من 36 عاماً في دبي وأبوظبي ورأس الخيمة.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded bg-white/5 border border-white/10 space-y-1">
              <span className="text-3xl sm:text-4xl font-bold text-brand-red">36+</span>
              <p className="text-xs sm:text-sm text-gray-300">Years Industry Experience</p>
            </div>
            <div className="p-4 rounded bg-white/5 border border-white/10 space-y-1">
              <span className="text-3xl sm:text-4xl font-bold text-brand-red">60+</span>
              <p className="text-xs sm:text-sm text-gray-300">Stories High-Rise Towers</p>
            </div>
            <div className="p-4 rounded bg-white/5 border border-white/10 space-y-1">
              <span className="text-3xl sm:text-4xl font-bold text-brand-red">1,200+</span>
              <p className="text-xs sm:text-sm text-gray-300">Villas & Residential Units</p>
            </div>
            <div className="p-4 rounded bg-white/5 border border-white/10 space-y-1">
              <span className="text-3xl sm:text-4xl font-bold text-brand-red">30+</span>
              <p className="text-xs sm:text-sm text-gray-300">Gov & Public Authority Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Teaser Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                Portfolio Preview
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">
                Signature Engineering & Master Planning
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                From landmark skyscrapers on Sheikh Zayed Road to luxury private residential villas.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-red hover:underline self-start sm:self-auto"
            >
              <span>Explore All Projects & Galleries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VILLA_GALLERY.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="h-48 sm:h-56 bg-gray-900 overflow-hidden relative">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-semibold backdrop-blur-sm">
                    Villa Architecture
                  </div>
                </div>
                <div className="p-4 space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-gray-900 line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
              Leadership
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
              Meet Our Team
            </h2>
            <div className="w-16 h-1 bg-brand-red mx-auto rounded-full" />
          </div>

          <TeamCard showBioSnippet={true} />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
              Direct Communication
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
              Get in Touch
            </h2>
            <div className="w-16 h-1 bg-brand-red mx-auto rounded-full" />
          </div>

          <div className="max-w-3xl mx-auto">
            <OfficeDetails />
          </div>

          {/* Interactive Map */}
          <div>
            <MapEmbed />
          </div>
        </div>
      </section>
    </div>
  );
};
