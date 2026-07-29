import React from 'react';
import { Phone, ArrowRight, ShieldCheck, Star, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

interface HeroProps {
  onOpenQuoteModal: () => void;
  onOpenQuickCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal, onOpenQuickCalculator }) => {
  return (
    <section id="home" className="relative bg-gradient-to-b from-slate-50 via-white to-blue-50/30 overflow-hidden py-12 lg:py-20">
      {/* Subtle floating background shapes */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-400/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-slate-200/40 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Location & Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white/90 border border-slate-200 shadow-sm px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#E53935] animate-ping" />
              <MapPin className="w-4 h-4 text-[#1E4DB7]" />
              <span>Based in Bradford BD4 • Serving West Yorkshire</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.12] tracking-tight font-poppins">
              Reliable Building & <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E4DB7] via-blue-700 to-[#113180]">
                Property Maintenance
              </span>{' '}
              Services
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Professional building repairs, maintenance, refurbishments and commercial property services across Bradford and West Yorkshire.
            </p>

            {/* Feature Highlights Badges */}
            <div className="grid sm:grid-cols-3 gap-3 pt-2 text-slate-700 text-xs sm:text-sm font-medium">
              <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/80 p-2.5 rounded-xl border border-slate-100 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#1E4DB7] shrink-0" />
                <span>Fully Insured (£5M)</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/80 p-2.5 rounded-xl border border-slate-100 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#1E4DB7] shrink-0" />
                <span>Free On-Site Quotes</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/80 p-2.5 rounded-xl border border-slate-100 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#1E4DB7] shrink-0" />
                <span>24/7 Emergency Repairs</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all duration-200 flex items-center justify-center gap-2 group active:scale-95 cursor-pointer"
              >
                <span>Get Free Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={COMPANY_DETAILS.phoneRaw}
                className="w-full sm:w-auto bg-white border-2 border-[#1E4DB7] hover:bg-blue-50 text-[#1E4DB7] font-bold text-base px-7 py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Phone className="w-5 h-5 text-[#E53935]" />
                <span>Call Now: +44 1274 68890</span>
              </a>
            </div>

            {/* Instant Estimator Shortcut */}
            <div className="pt-2">
              <button
                onClick={onOpenQuickCalculator}
                className="text-xs sm:text-sm text-[#1E4DB7] hover:text-[#183EA3] font-semibold underline underline-offset-4 flex items-center justify-center lg:justify-start gap-1 mx-auto lg:mx-0 group cursor-pointer"
              >
                <span>Try our 30-Second Quick Quote Estimator</span>
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </button>
            </div>

            {/* Social Trust Rating */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-800">4.9 / 5.0</span>
              </div>
              <span className="text-xs text-slate-500">•</span>
              <span className="text-xs font-medium text-slate-600">
                Over <strong className="text-slate-900 font-bold">580+</strong> Bradford Projects Handled
              </span>
            </div>
          </div>

          {/* Right Visual Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Soft Gradient Underlay */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#1E4DB7] to-[#E53935] rounded-3xl opacity-20 blur-xl group-hover:opacity-30 transition duration-500"></div>

              {/* Main Hero Card Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 bg-white group">
                <img
                  src={COMPANY_DETAILS.images.hero}
                  alt="Brava Building Services Fleet and Property Maintenance"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-100 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#1E4DB7] text-white flex items-center justify-center font-bold">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Brava Guarantee
                      </div>
                      <div className="text-xs text-slate-600">
                        Workmanship Quality Guaranteed
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#E53935] text-white">
                      Fast SLA
                    </span>
                    <div className="text-xs font-bold text-slate-800 mt-0.5">
                      Bradford Local
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge Top Left */}
              <div className="absolute -top-4 -left-4 bg-white shadow-xl rounded-xl p-3 border border-slate-100 flex items-center gap-3 animate-float hidden sm:flex">
                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-[#1E4DB7]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">45-Min Emergency</p>
                  <p className="text-[10px] text-slate-500">Rapid Callout In BD Postcodes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
