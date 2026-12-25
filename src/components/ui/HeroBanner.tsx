import React from 'react';
import { Link } from 'react-router-dom';

interface HeroBannerProps {
  bgImage: string;
  title: string;
  arabicTitle?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  isHome?: boolean;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  bgImage,
  title,
  arabicTitle,
  subtitle,
  ctaText,
  ctaLink,
  isHome = false,
}) => {
  return (
    <section
      className={`relative w-full flex items-center justify-center text-center bg-cover bg-center bg-no-repeat transition-all ${
        isHome
          ? 'min-h-[75vh] md:min-h-[85vh] pt-32 pb-24'
          : 'min-h-[45vh] md:min-h-[52vh] pt-36 pb-20'
      }`}
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/80" />

      {/* Atmospheric lighting tint */}
      <div className="absolute inset-0 bg-blue-950/20 mix-blend-multiply" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white space-y-4 md:space-y-6">
        {/* Main English Title */}
        <h1
          className={`font-serif font-bold tracking-tight text-white drop-shadow-md break-words ${
            isHome
              ? 'text-2xl sm:text-4xl md:text-5xl lg:text-7xl leading-tight'
              : 'text-2xl sm:text-3xl md:text-5xl'
          }`}
        >
          {title}
        </h1>

        {/* Arabic Title */}
        {arabicTitle && (
          <h2
            dir="rtl"
            className="font-arabic font-bold text-lg sm:text-2xl md:text-4xl lg:text-5xl text-white/95 drop-shadow-md py-1 leading-normal"
          >
            {arabicTitle}
          </h2>
        )}

        {/* Subtitle */}
        {subtitle && (
          <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto font-light tracking-wide leading-relaxed drop-shadow">
            {subtitle}
          </p>
        )}

        {/* CTA Button */}
        {ctaText && ctaLink && (
          <div className="pt-2 sm:pt-4">
            <Link
              to={ctaLink}
              className="inline-flex items-center justify-center px-8 py-3.5 bg-brand-red hover:bg-brand-red-hover text-white font-semibold text-sm uppercase tracking-wider rounded transition-all duration-200 shadow-btn hover:shadow-btn-hover transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2 focus:ring-offset-black"
            >
              {ctaText}
            </Link>
          </div>
        )}
      </div>

      {/* Subtle bottom edge vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </section>
  );
};
