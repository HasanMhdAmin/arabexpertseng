import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../../data/siteData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-gray-300 pt-16 pb-8 border-t-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-700/60">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/images/logo.png"
                alt="AREX Logo"
                className="h-12 w-auto object-contain bg-white/5 p-1 rounded"
              />
              <div>
                <h3 className="font-serif text-white font-bold text-lg leading-tight">
                  Al Khobara Al Arab
                </h3>
                <p className="text-xs text-brand-red font-semibold uppercase tracking-wider">
                  Engineering Consultants
                </p>
              </div>
            </div>
            <p className="text-sm font-arabic text-gray-400 leading-relaxed">
              {SITE_INFO.nameAr} – تأسس في رأس الخيمة مع خبرة هندسية تفوق 36 عاماً في دبي وأبوظبي ومختلف إمارات الدولة.
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Comprehensive architectural design, civil engineering, project management, and authority permitting.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-red pl-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-white transition-colors flex items-center justify-between group py-0.5 text-gray-300"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:text-brand-red transition-all" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/nebras-skouti"
                  className="hover:text-white transition-colors flex items-center justify-between group py-0.5 text-gray-300"
                >
                  <span>Dr. Nebras Skouti (C.V.)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:text-brand-red transition-all" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-red pl-2">
              Core Expertise
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-start gap-1.5">
                <span className="text-brand-red font-bold">•</span>
                <span>Architectural & Interior Design (Villas & Towers)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-brand-red font-bold">•</span>
                <span>Structural Supervision & Project Management</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-brand-red font-bold">•</span>
                <span>Feasibility Studies & Owner Representation</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-brand-red font-bold">•</span>
                <span>Building Renovation, Structural Cracks & Water Ingress</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-brand-red font-bold">•</span>
                <span>Automated Robotic Car Parking Systems</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-brand-red font-bold">•</span>
                <span>Municipal Permitting & Authority Approvals</span>
              </li>
            </ul>
          </div>

          {/* Office Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-red pl-2">
              Office Location
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.address.line1}, {SITE_INFO.address.landmark}, {SITE_INFO.address.city}, {SITE_INFO.address.country}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-red flex-shrink-0" />
                <div className="flex flex-col">
                  <a href={`tel:${SITE_INFO.phones[0].raw}`} className="hover:text-white transition-colors">
                    {SITE_INFO.phones[0].display}
                  </a>
                  <a href={`tel:${SITE_INFO.phones[1].raw}`} className="hover:text-white transition-colors">
                    {SITE_INFO.phones[1].display}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-red flex-shrink-0" />
                <div className="flex flex-col">
                  <a href={`mailto:${SITE_INFO.emails[0]}`} className="hover:text-white transition-colors">
                    {SITE_INFO.emails[0]}
                  </a>
                  <a href={`mailto:${SITE_INFO.emails[1]}`} className="hover:text-white transition-colors">
                    {SITE_INFO.emails[1]}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>{SITE_INFO.website}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            © {currentYear} {SITE_INFO.nameEn}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-arabic text-gray-400">الخبراء العرب للاستشارات الهندسية</span>
            <span>•</span>
            <span className="text-gray-400">Ras Al Khaimah & Dubai, UAE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
