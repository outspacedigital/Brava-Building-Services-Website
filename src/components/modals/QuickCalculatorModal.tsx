import React, { useState } from 'react';
import { X, Calculator, ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { SERVICES_LIST, COMPANY_DETAILS } from '../../data/companyData';

interface QuickCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuoteModal: (serviceTitle?: string) => void;
}

export const QuickCalculatorModal: React.FC<QuickCalculatorModalProps> = ({
  isOpen,
  onClose,
  onOpenQuoteModal,
}) => {
  const [selectedService, setSelectedService] = useState(SERVICES_LIST[0].title);
  const [propertyScale, setPropertyScale] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [urgency, setUrgency] = useState<'Standard' | 'Urgent'>('Standard');

  if (!isOpen) return null;

  // Estimate calculation logic
  const calculateEstimate = () => {
    let base = 180;
    if (selectedService.includes('Roofing')) base = 350;
    if (selectedService.includes('Refurbishment')) base = 1200;
    if (selectedService.includes('Emergency')) base = 220;
    if (selectedService.includes('Commercial')) base = 450;
    if (selectedService.includes('Painting')) base = 250;

    const scaleMult = propertyScale === 'Small' ? 0.7 : propertyScale === 'Medium' ? 1.0 : 1.6;
    const urgencyMult = urgency === 'Urgent' ? 1.25 : 1.0;

    const min = Math.round((base * scaleMult * urgencyMult) / 10) * 10;
    const max = Math.round((min * 1.35) / 10) * 10;

    return { min, max };
  };

  const est = calculateEstimate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#112456] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors cursor-pointer"
            aria-label="Close estimator"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E53935] mb-1">
            <Calculator className="w-4 h-4 text-[#E53935]" />
            <span>30-Second Quick Estimator</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-poppins">
            Estimate Property Service Costs
          </h3>
          <p className="text-xs text-blue-200">
            Get an instant ballpark range for your project in Bradford
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Service Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              1. Select Required Service
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4DB7] text-slate-900 font-semibold"
            >
              {SERVICES_LIST.map((srv) => (
                <option key={srv.id} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
          </div>

          {/* Property Scale */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              2. Job Scale / Property Size
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Small', 'Medium', 'Large'] as const).map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => setPropertyScale(scale)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    propertyScale === scale
                      ? 'bg-[#1E4DB7] text-white border-[#1E4DB7] shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {scale} Scope
                </button>
              ))}
            </div>
          </div>

          {/* Urgency */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              3. Desired Completion SLA
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setUrgency('Standard')}
                className={`py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  urgency === 'Standard'
                    ? 'bg-[#1E4DB7] text-white border-[#1E4DB7]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Flexible / Standard
              </button>
              <button
                type="button"
                onClick={() => setUrgency('Urgent')}
                className={`py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  urgency === 'Urgent'
                    ? 'bg-[#E53935] text-white border-[#E53935]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                Urgent / Priority
              </button>
            </div>
          </div>

          {/* Estimated Calculation Result Box */}
          <div className="bg-gradient-to-br from-blue-50 to-slate-100 rounded-2xl p-5 border border-blue-200 text-center space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Estimated Price Range
            </span>
            <div className="text-3xl font-black text-[#1E4DB7] font-poppins">
              £{est.min} – £{est.max} <span className="text-xs font-semibold text-slate-500">+ VAT</span>
            </div>
            <p className="text-xs text-slate-600">
              *Preliminary estimate for {selectedService} ({propertyScale} scale). Includes labor & standard materials.
            </p>
          </div>

          {/* Action */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenQuoteModal(selectedService);
              }}
              className="w-full bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Confirm & Lock In Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={COMPANY_DETAILS.phoneRaw}
              className="w-full text-center text-xs font-bold text-slate-600 hover:text-[#1E4DB7] py-2"
            >
              Or call Andy Owens direct on +44 1274 68890
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
