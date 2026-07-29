import React from 'react';
import { PhoneCall, ClipboardCheck, FileText, CheckCircle2, ArrowRight, ChevronDown } from 'lucide-react';
import { PROCESS_STEPS } from '../data/companyData';

interface ProcessSectionProps {
  onOpenQuoteModal: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenQuoteModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'PhoneCall': return <PhoneCall className="w-6 h-6 text-white" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-6 h-6 text-white" />;
      case 'FileText': return <FileText className="w-6 h-6 text-white" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-white" />;
      default: return <CheckCircle2 className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1E4DB7] font-bold text-xs uppercase tracking-wider">
            <span>Simple & Transparent Workflow</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
            How We Work With You
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Our straightforward 4-step process ensures clear communication, accurate estimates, and flawless execution for every property service.
          </p>
        </div>

        {/* Desktop Connected Horizontal Timeline */}
        <div className="mt-16 hidden lg:grid grid-cols-4 gap-6 relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-12 right-12 h-1 bg-gradient-to-r from-blue-200 via-[#1E4DB7] to-blue-200 -translate-y-8 z-0"></div>

          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
              {/* Step Badge Circle */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-[#1E4DB7] group-hover:bg-[#E53935] text-white flex items-center justify-center shadow-lg transition-colors duration-300">
                  {getIcon(step.icon)}
                </div>
                <div className="absolute -top-2 -right-2 bg-slate-900 text-white text-xs font-black w-7 h-7 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  {step.step}
                </div>
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold text-slate-900 font-poppins">
                {step.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Vertical Connected Timeline */}
        <div className="mt-12 lg:hidden space-y-6">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative flex flex-col items-center">
              <div className="w-full bg-[#F5F7FA] rounded-2xl p-6 border border-slate-200/80 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E4DB7] text-white flex items-center justify-center shrink-0 font-bold">
                  {getIcon(step.icon)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#E53935] uppercase tracking-wider">
                      Step {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-poppins mt-0.5">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {idx < PROCESS_STEPS.length - 1 && (
                <div className="my-2 text-[#1E4DB7]">
                  <ChevronDown className="w-6 h-6 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenQuoteModal}
            className="inline-flex items-center gap-2 bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
          >
            <span>Start Step 1: Request Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
