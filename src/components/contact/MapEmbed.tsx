import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { SITE_INFO } from '../../data/siteData';

export const MapEmbed: React.FC = () => {
  return (
    <div className="w-full rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100">
      <div className="bg-gray-900 text-white px-4 py-2.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-brand-red" />
          <span className="font-medium">Union Tower, Ras Al Khaimah, UAE</span>
        </div>
        <a
          href="https://maps.google.com/?q=Union+Tower+Ras+Al+Khaimah"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors underline"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Open in Google Maps</span>
        </a>
      </div>

      <div className="relative w-full h-[320px] sm:h-[400px]">
        <iframe
          title="Al Khobara Al Arab Office Location"
          src={`https://maps.google.com/maps?q=${SITE_INFO.coordinates.lat},${SITE_INFO.coordinates.lng}&hl=en&z=15&output=embed`}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};
