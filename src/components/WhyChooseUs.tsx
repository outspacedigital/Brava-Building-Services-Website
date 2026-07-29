import React, { useState, useEffect } from 'react';
import { Users, Award, Shield, Clock, ShieldCheck, Zap, Check } from 'lucide-react';
import { WHY_CHOOSE_US_ITEMS, COMPANY_DETAILS } from '../data/companyData';

interface WhyChooseUsProps {
  onOpenQuoteModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenQuoteModal }) => {
  const [counts, setCounts] = useState({
    projects: 0,
    clients: 0,
    years: 0,
    emergency: 0,
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        projects: Math.min(Math.floor(COMPANY_DETAILS.stats.projectsCompleted * progress), COMPANY_DETAILS.stats.projectsCompleted),
        clients: Math.min(Math.floor(COMPANY_DETAILS.stats.satisfiedClients * progress), COMPANY_DETAILS.stats.satisfiedClients),
        years: Math.min(Math.floor(COMPANY_DETAILS.stats.yearsExperience * progress), COMPANY_DETAILS.stats.yearsExperience),
        emergency: Math.min(Math.floor(350 * progress), 350),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-6 h-6 text-[#1E4DB7]" />;
      case 'Award': return <Award className="w-6 h-6 text-[#1E4DB7]" />;
      case 'ShieldDollar': return <Shield className="w-6 h-6 text-[#1E4DB7]" />;
      case 'Clock': return <Clock className="w-6 h-6 text-[#1E4DB7]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#1E4DB7]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#E53935]" />;
      default: return <Check className="w-6 h-6 text-[#1E4DB7]" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-[#E53935] font-bold text-xs uppercase tracking-wider">
            <span>Why Brava Building Services</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
            Built on Trust, Craftsmanship & <span className="text-[#1E4DB7]">Reliability</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            We take immense pride in being Bradford’s top-rated property maintenance company, serving West Yorkshire with honest advice, certified trades, and lasting quality.
          </p>
        </div>

        {/* Counter Stats Band */}
        <div className="mt-12 bg-gradient-to-r from-[#112456] via-[#1E4DB7] to-[#112456] rounded-3xl p-8 shadow-2xl text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-blue-800/60">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black font-poppins text-white">
                {counts.projects}+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-blue-200 mt-1 uppercase tracking-wider">
                Projects Completed
              </div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black font-poppins text-white">
                {counts.clients}+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-blue-200 mt-1 uppercase tracking-wider">
                Satisfied Clients
              </div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black font-poppins text-white">
                {counts.years}+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-blue-200 mt-1 uppercase tracking-wider">
                Years Experience
              </div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black font-poppins text-[#E53935] drop-shadow-sm">
                {counts.emergency}+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-blue-200 mt-1 uppercase tracking-wider">
                Emergency Callouts
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US_ITEMS.map((item, index) => (
            <div
              key={index}
              className="bg-[#F5F7FA] rounded-2xl p-6 border border-slate-200/80 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {getIcon(item.icon)}
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-poppins flex items-center gap-2">
                <span>{item.title}</span>
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenQuoteModal}
            className="bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-base px-8 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
          >
            Get Your Free No-Obligation Quotation
          </button>
        </div>
      </div>
    </section>
  );
};
