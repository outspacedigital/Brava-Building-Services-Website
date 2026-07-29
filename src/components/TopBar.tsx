import React from 'react';
import { Phone, Mail, MapPin, Clock, AlertCircle } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-[#112456] text-white text-xs md:text-sm py-2 px-4 border-b border-blue-900/40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        {/* Left: Contact Info */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-200">
          <a
            href={COMPANY_DETAILS.phoneRaw}
            className="flex items-center gap-1.5 hover:text-white transition-colors group font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#E53935] group-hover:scale-110 transition-transform" />
            <span>{COMPANY_DETAILS.phoneDisplay}</span>
          </a>
          <span className="hidden sm:inline text-slate-500">•</span>
          <a
            href={`mailto:${COMPANY_DETAILS.email}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors text-slate-300"
          >
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">{COMPANY_DETAILS.email}</span>
          </a>
          <span className="hidden lg:inline text-slate-500">•</span>
          <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-[#E53935]" />
            <span>{COMPANY_DETAILS.city}, West Yorkshire</span>
          </div>
        </div>

        {/* Right: Working Hours & Emergency Dispatch */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>Mon–Fri: 8am–5pm</span>
          </div>
          <a
            href={COMPANY_DETAILS.phoneRaw}
            className="inline-flex items-center gap-1.5 bg-[#E53935] hover:bg-[#d32f2f] text-white font-semibold text-xs px-2.5 py-1 rounded-full shadow-sm transition-all animate-pulse"
          >
            <AlertCircle className="w-3 h-3" />
            <span>24/7 Emergency Repairs</span>
          </a>
        </div>
      </div>
    </div>
  );
};
