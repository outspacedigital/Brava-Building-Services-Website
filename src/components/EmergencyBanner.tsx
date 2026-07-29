import React from 'react';
import { PhoneCall, ShieldCheck, ArrowRight, Clock } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

interface EmergencyBannerProps {
  onOpenQuoteModal: () => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="py-14 bg-gradient-to-r from-[#112456] via-[#1E4DB7] to-[#113180] text-white relative overflow-hidden shadow-2xl">
      {/* Decorative Light Rays */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          {/* Text Content */}
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-blue-200 border border-white/20">
              <Clock className="w-3.5 h-3.5 text-[#E53935]" />
              <span>Fast Response Across Bradford & BD Postcodes</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-poppins tracking-tight">
              Need Reliable Building Services?
            </h2>

            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Contact Brava Building Services today for your free quotation. From small repairs to full commercial maintenance, we're here to help.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto bg-[#E53935] hover:bg-[#d32f2f] text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-red-900/30 hover:shadow-red-900/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Request Free Quote</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href={COMPANY_DETAILS.phoneRaw}
              className="w-full sm:w-auto bg-white text-[#112456] hover:bg-slate-100 font-bold text-base px-7 py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 text-[#E53935]" />
              <span>+44 1274 68890</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
