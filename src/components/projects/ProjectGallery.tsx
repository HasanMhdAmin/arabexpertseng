import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GalleryItem } from '../../data/projectsData';
import { Lightbox } from '../ui/Lightbox';

interface ProjectGalleryProps {
  title: string;
  subtitle?: string;
  items: GalleryItem[];
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  title,
  subtitle,
  items,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  const activeItem = items[activeIndex] || items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  // Scroll active thumbnail into view
  useEffect(() => {
    if (thumbnailsRef.current) {
      const activeThumb = thumbnailsRef.current.children[activeIndex] as HTMLElement;
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [activeIndex]);

  return (
    <div className="space-y-4">
      {/* Gallery Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-gray-100 pb-3 gap-2">
        <div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        <div className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full self-start sm:self-auto">
          {activeIndex + 1} of {items.length} Images
        </div>
      </div>

      {/* Main Feature Display Card */}
      <div className="relative group bg-gray-900 rounded-lg overflow-hidden shadow-md flex items-center justify-center min-h-[300px] sm:min-h-[440px] md:min-h-[500px]">
        <img
          src={activeItem.src}
          alt={activeItem.title}
          className="w-full h-[320px] sm:h-[450px] md:h-[520px] object-contain p-2 transition-transform duration-300"
        />

        {/* Overlay with details */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white flex items-center justify-between gap-4">
          <div className="max-w-xl">
            <h4 className="text-sm sm:text-base font-semibold leading-tight drop-shadow">
              {activeItem.title}
            </h4>
            {activeItem.description && (
              <p className="text-xs text-gray-300 mt-0.5 line-clamp-1 drop-shadow">
                {activeItem.description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-brand-red text-white text-xs font-medium rounded transition-colors backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-brand-red flex-shrink-0"
            title="Expand Fullscreen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/40 hover:bg-brand-red text-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-red"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/40 hover:bg-brand-red text-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-red"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Thumbnail Filmstrip */}
      <div
        ref={thumbnailsRef}
        className="flex items-center gap-2 overflow-x-auto py-2 px-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"
        style={{ scrollbarWidth: 'thin' }}
        tabIndex={0}
        aria-label="Thumbnail list"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative flex-shrink-0 w-20 h-16 sm:w-24 sm:h-18 md:w-28 md:h-20 rounded overflow-hidden border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-red ${
                isActive
                  ? 'border-brand-red scale-105 shadow-md ring-1 ring-brand-red'
                  : 'border-transparent opacity-65 hover:opacity-100 hover:border-gray-300'
              }`}
              aria-label={`Go to slide ${idx + 1}: ${item.title}`}
            >
              <img
                src={item.thumb}
                alt={item.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {isActive && (
                <div className="absolute inset-0 bg-brand-red/10 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={items}
        currentIndex={isLightboxOpen ? activeIndex : null}
        onClose={() => setIsLightboxOpen(false)}
        onNavigate={(newIdx) => setActiveIndex(newIdx)}
      />
    </div>
  );
};
