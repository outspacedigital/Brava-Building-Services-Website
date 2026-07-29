import React from 'react';
import { CheckCircle2, Shield, Award, MapPin, Users, HeartHandshake } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

interface AboutSectionProps {
  onOpenQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Floating Stats Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 group">
              <img
                src={COMPANY_DETAILS.images.about}
                alt="Brava Building Services Team of Professional Tradespeople"
                className="w-full h-[400px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

              {/* Caption Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E53935] bg-white/90 px-2.5 py-1 rounded-md mb-2 inline-block">
                  Bradford Specialists
                </span>
                <h4 className="text-lg font-bold font-poppins">
                  Experienced Tradespeople You Can Count On
                </h4>
                <p className="text-xs text-slate-200 mt-1">
                  Operating out of 34 Shirley Rd, Bradford BD4 9PX
                </p>
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white rounded-2xl p-4 sm:p-5 shadow-2xl border border-slate-100 flex items-center gap-4 max-w-[240px]">
              <div className="w-12 h-12 rounded-xl bg-[#1E4DB7] text-white flex items-center justify-center text-xl font-black shrink-0 font-poppins">
                18+
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900 leading-tight">
                  Years Experience
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Building & Property Maintenance
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: About Narrative & Values */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1E4DB7] font-bold text-xs uppercase tracking-wider">
              <Shield className="w-4 h-4 text-[#1E4DB7]" />
              <span>Trusted Local Builders</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-poppins">
              About <span className="text-[#1E4DB7]">Brava Building Services</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Brava Building Services is a trusted building maintenance and property services company based in Bradford, West Yorkshire. We deliver high-quality residential and commercial building repairs, refurbishments, and structural property upgrades with an unyielding commitment to reliability and customer satisfaction.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether you are a local homeowner needing urgent roof repairs or plastering, a landlord managing rental portfolios, or a commercial director requiring ongoing facility upkeep, our qualified team of joiners, plasterers, builders, and repair technicians complete every project safely, cleanly, and on budget.
            </p>

            {/* Bullet Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Residential & Commercial</h4>
                  <p className="text-xs text-slate-500">Tailored solutions for homes and business premises.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Fully Insured (£5M)</h4>
                  <p className="text-xs text-slate-500">Comprehensive public liability protection.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Honest & Fixed Quotes</h4>
                  <p className="text-xs text-slate-500">No hidden fees or unexpected end-of-project costs.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#E53935] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Tidy & Respectful</h4>
                  <p className="text-xs text-slate-500">We treat your premises with utmost care and clean up daily.</p>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-slate-100">
              <button
                onClick={onOpenQuoteModal}
                className="bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all duration-200 cursor-pointer"
              >
                Discuss Your Project
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <MapPin className="w-4 h-4 text-[#E53935]" />
                <span>34 Shirley Rd, Bradford BD4 9PX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
