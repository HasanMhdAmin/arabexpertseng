import React from 'react';
import { HeroBanner } from '../components/ui/HeroBanner';
import { SectionCard } from '../components/ui/SectionCard';
import { OfficeDetails } from '../components/contact/OfficeDetails';
import { MapEmbed } from '../components/contact/MapEmbed';

export const ContactPage: React.FC = () => {
  return (
    <div className="space-y-0">
      {/* Hero Banner */}
      <HeroBanner
        bgImage="/assets/images/hero_contact.jpg"
        title="Contact Us"
        subtitle="Connect with Our Senior Engineering Consultants in Ras Al Khaimah & Dubai"
      />

      {/* Main Content Card */}
      <SectionCard maxWidth="6xl">
        <div className="space-y-12">
          {/* Header Introduction */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
              Headquarters
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
              Get In Touch With AREX
            </h2>
            <div className="w-16 h-1 bg-brand-red mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-gray-500 font-arabic pt-1">
              تفضل بالتواصل معنا لأي استفسارات هندسية، دراسات جدوى، أو طلب عروض أسعار واستشارات للمشاريع.
            </p>
          </div>

          {/* Office Details */}
          <div className="max-w-3xl mx-auto">
            <OfficeDetails />
          </div>

          {/* Location Map */}
          <div className="pt-6 border-t border-gray-100">
            <h3 className="font-serif font-bold text-xl text-gray-900 mb-4 text-center">
              Our Location in Ras Al Khaimah
            </h3>
            <MapEmbed />
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
