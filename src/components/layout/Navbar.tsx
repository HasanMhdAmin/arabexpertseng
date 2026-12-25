import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../../data/siteData';

interface NavbarProps {
  transparentOnTop?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ transparentOnTop = true }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isTransparent = transparentOnTop && !isScrolled;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300">
      {/* Top micro bar for quick contacts */}
      <div
        className={`hidden md:block transition-all duration-300 border-b text-xs ${
          isTransparent
            ? 'bg-black/30 border-white/10 text-white/90 backdrop-blur-sm py-1.5'
            : 'bg-[#2b2d30] border-black/10 text-gray-300 py-1'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="font-arabic">الخبراء العرب للاستشارات الهندسية – رأس الخيمة – دبي</span>
            <span className="text-white/40">|</span>
            <span className="tracking-wide">Over 36 Years of Engineering Excellence</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${SITE_INFO.phones[0].raw}`}
              className="flex items-center gap-1.5 hover:text-brand-red transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-red" />
              <span>{SITE_INFO.phones[0].display}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.emails[0]}`}
              className="flex items-center gap-1.5 hover:text-brand-red transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-red" />
              <span>{SITE_INFO.emails[0]}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav
        className={`transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-black/70 via-black/40 to-transparent py-4'
            : 'bg-white shadow-md py-3 text-gray-800'
        }`}
        aria-label="Main Navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-md p-1 min-w-0"
          >
            <img
              src="/assets/images/logo.png"
              alt="Al Khobara Al Arab Logo"
              className="h-8 sm:h-11 w-auto object-contain flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col min-w-0">
              <span
                className={`font-serif font-bold text-xs sm:text-base leading-tight tracking-tight truncate transition-colors ${
                  isTransparent ? 'text-white' : 'text-gray-900 group-hover:text-brand-red'
                }`}
              >
                Al Khobara Al Arab
              </span>
              <span
                className={`text-[9px] sm:text-xs tracking-wider uppercase font-medium truncate ${
                  isTransparent ? 'text-gray-300' : 'text-brand-red font-semibold'
                }`}
              >
                Engineering Consultants
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 text-xs lg:text-sm font-semibold tracking-wider transition-all duration-200 rounded-md relative ${
                    isTransparent
                      ? isActive
                        ? 'text-brand-red font-bold'
                        : 'text-white hover:text-brand-red'
                      : isActive
                      ? 'text-brand-red font-bold'
                      : 'text-gray-700 hover:text-brand-red hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-brand-red rounded-full animate-fade-in" />
                  )}
                </Link>
              );
            })}

            <Link
              to="/contact-us"
              className="ml-4 px-4 py-2 bg-brand-red text-white text-xs lg:text-sm font-semibold rounded hover:bg-brand-red-hover transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-brand-red ${
              isTransparent ? 'text-white hover:bg-white/10' : 'text-gray-800 hover:bg-gray-100'
            }`}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white text-gray-900 border-t border-gray-100 shadow-xl px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
            <div className="space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-3 py-2.5 rounded-md text-sm font-semibold tracking-wide transition-colors ${
                      isActive
                        ? 'bg-red-50 text-brand-red font-bold border-l-4 border-brand-red'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-brand-red'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="text-xs text-gray-500 font-arabic">
                {SITE_INFO.nameAr}
              </div>
              <div className="flex flex-col gap-2 text-xs text-gray-600">
                <a href={`tel:${SITE_INFO.phones[0].raw}`} className="flex items-center gap-2 text-gray-800 font-medium">
                  <Phone className="w-4 h-4 text-brand-red" />
                  <span>{SITE_INFO.phones[0].display}</span>
                </a>
                <a href={`mailto:${SITE_INFO.emails[0]}`} className="flex items-center gap-2 text-gray-800 font-medium">
                  <Mail className="w-4 h-4 text-brand-red" />
                  <span>{SITE_INFO.emails[0]}</span>
                </a>
              </div>
              <Link
                to="/contact-us"
                className="block text-center w-full py-2.5 px-4 bg-brand-red text-white text-sm font-semibold rounded hover:bg-brand-red-hover transition-colors shadow-sm"
              >
                CONTACT US
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
