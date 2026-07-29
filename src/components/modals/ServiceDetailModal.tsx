import React from 'react';
import { X, CheckCircle2, Clock, ShieldCheck, ArrowRight, PhoneCall, Building } from 'lucide-react';
import { ServiceItem } from '../../types';
import { COMPANY_DETAILS } from '../../data/companyData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenQuoteModal: (serviceTitle?: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onOpenQuoteModal,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#112456] via-[#1E4DB7] to-[#113180] text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors cursor-pointer"
            aria-label="Close service details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-block bg-white/20 backdrop-blur-md text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-md mb-2">
            Brava Service Overview
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins">
            {service.title}
          </h3>
          <p className="text-xs sm:text-sm text-blue-100 mt-1">
            Professional Bradford & West Yorkshire Execution
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Full Description */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              Service Overview
            </h4>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Key Benefits */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Included Standards & Key Benefits
            </h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {service.keyBenefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#1E4DB7] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Service Specs */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#1E4DB7] shrink-0" />
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-500 block">Typical Turnaround</span>
                <span className="text-xs font-bold text-slate-900">{service.typicalTurnaround}</span>
              </div>
            </div>

            <div className="bg-red-50/70 p-4 rounded-2xl border border-red-100 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#E53935] shrink-0" />
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-500 block">Pricing Guide</span>
                <span className="text-xs font-bold text-slate-900">{service.startingPriceHint}</span>
              </div>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onOpenQuoteModal(service.title);
              }}
              className="w-full sm:w-auto flex-1 bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book {service.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={COMPANY_DETAILS.phoneRaw}
              className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#E53935]" />
              <span>Call +44 1274 68890</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
