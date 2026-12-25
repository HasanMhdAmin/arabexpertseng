import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_INFO } from '../../data/siteData';

export const OfficeDetails: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-serif font-bold text-xl sm:text-2xl text-gray-900 mb-2">
          Find us at the office
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          Headquartered in Ras Al Khaimah, serving clients across Dubai, Abu Dhabi, and all seven Emirates.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Address Card */}
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200/80 space-y-2">
          <div className="flex items-center gap-2 text-brand-red font-semibold text-xs uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>Office Address</span>
          </div>
          <p className="text-sm font-medium text-gray-900 leading-snug">
            {SITE_INFO.address.line1}
          </p>
          <p className="text-xs text-gray-600">
            {SITE_INFO.address.landmark}
          </p>
          <p className="text-xs text-gray-500 font-arabic">
            رأس الخيمة – بالقرب من مركز المعارض وغرفة التجارة
          </p>
        </div>

        {/* Working Hours */}
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200/80 space-y-2">
          <div className="flex items-center gap-2 text-brand-red font-semibold text-xs uppercase tracking-wider">
            <Clock className="w-4 h-4" />
            <span>Working Hours</span>
          </div>
          <p className="text-sm font-medium text-gray-900">
            Sunday – Thursday: 8:00 AM – 5:00 PM
          </p>
          <p className="text-xs text-gray-600">
            Saturday: By Appointment
          </p>
          <p className="text-xs text-gray-500">
            Friday: Closed
          </p>
        </div>
      </div>

      {/* Direct Contact Links */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Direct Inquiries
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SITE_INFO.phones.map((phone, idx) => (
            <a
              key={idx}
              href={`tel:${phone.raw}`}
              className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-red hover:shadow-sm transition-all group"
            >
              <div className="p-2 bg-red-50 text-brand-red rounded-md group-hover:bg-brand-red group-hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">{phone.label}</p>
                <p className="text-sm font-semibold text-gray-900 group-hover:text-brand-red transition-colors">
                  {phone.display}
                </p>
              </div>
            </a>
          ))}

          {SITE_INFO.emails.map((email, idx) => (
            <a
              key={idx}
              href={`mailto:${email}`}
              className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-red hover:shadow-sm transition-all group"
            >
              <div className="p-2 bg-red-50 text-brand-red rounded-md group-hover:bg-brand-red group-hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Official Correspondence</p>
                <p className="text-sm font-semibold text-gray-900 group-hover:text-brand-red transition-colors">
                  {email}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
