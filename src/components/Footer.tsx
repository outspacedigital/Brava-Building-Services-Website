import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck } from 'lucide-react';
import { COMPANY_DETAILS, SERVICES_LIST } from '../data/companyData';

interface FooterProps {
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0f1d42] text-slate-300 relative pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E4DB7] flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                B
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white font-poppins tracking-tight">
                  BRAVA
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider -mt-1">
                  Building Services
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Bradford’s trusted building maintenance and property services specialist. Delivering high-quality residential, commercial, and emergency repairs across West Yorkshire.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#1E4DB7]" />
              <span>£5M Public Liability Insured • City & Guilds Qualified</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white font-poppins uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Featured Projects</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Client Reviews</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Featured Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white font-poppins uppercase tracking-wider">
              Core Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {SERVICES_LIST.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="text-[#E53935]">›</span>
                    <span>{srv.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Emergency */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white font-poppins uppercase tracking-wider">
              Contact Details
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E53935] shrink-0 mt-0.5" />
                <span>{COMPANY_DETAILS.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1E4DB7] shrink-0" />
                <a href={COMPANY_DETAILS.phoneRaw} className="hover:text-white font-semibold">
                  {COMPANY_DETAILS.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1E4DB7] shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="hover:text-white break-all">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={onOpenQuoteModal}
                className="w-full bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-xs py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
              >
                Request Free Quote
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 Brava Building Services. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-[#1E4DB7] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
