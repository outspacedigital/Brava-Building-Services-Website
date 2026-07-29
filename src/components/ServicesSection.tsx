import React, { useState } from 'react';
import {
  Wrench,
  Building2,
  Briefcase,
  Home,
  Sparkles,
  Layers,
  ShieldCheck,
  Hammer,
  Paintbrush,
  Grid,
  Ruler,
  Droplets,
  Zap,
  PhoneCall,
  ArrowRight,
  Search,
  CheckCircle2
} from 'lucide-react';
import { SERVICES_LIST } from '../data/companyData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenQuoteModal: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onOpenQuoteModal,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Icon Resolver
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      case 'Building2': return <Building2 className="w-6 h-6" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6" />;
      case 'Home': return <Home className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Hammer': return <Hammer className="w-6 h-6" />;
      case 'Paintbrush': return <Paintbrush className="w-6 h-6" />;
      case 'Grid': return <Grid className="w-6 h-6" />;
      case 'Ruler': return <Ruler className="w-6 h-6" />;
      case 'Droplets': return <Droplets className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'PhoneCall': return <PhoneCall className="w-6 h-6" />;
      default: return <Wrench className="w-6 h-6" />;
    }
  };

  const categories = [
    { id: 'all', label: 'All Services (14)' },
    { id: 'maintenance', label: 'Property & Maintenance' },
    { id: 'building', label: 'Building & Structure' },
    { id: 'interiors', label: 'Interiors & Finishes' },
    { id: 'exteriors', label: 'Exteriors & Roofing' },
    { id: 'emergency', label: '24/7 Emergency' },
  ];

  const filteredServices = SERVICES_LIST.filter((item) => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="services" className="py-20 bg-[#F5F7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 text-[#1E4DB7] font-bold text-xs uppercase tracking-wider">
            <span>Comprehensive Property Solutions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
            Our Building & <span className="text-[#1E4DB7]">Maintenance Services</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            From single residential repairs to large-scale commercial property maintenance in Bradford and West Yorkshire, our skilled tradespeople deliver quality results.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-[#1E4DB7] text-white shadow-md shadow-blue-900/10'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Filter Search */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4DB7] text-slate-800 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const isEmergency = service.category === 'emergency';
            return (
              <div
                key={service.id}
                className={`group bg-white rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between relative overflow-hidden ${
                  isEmergency
                    ? 'border-[#E53935]/40 shadow-md hover:shadow-red-500/10'
                    : 'border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-200'
                }`}
              >
                {/* Emergency Tag */}
                {isEmergency && (
                  <div className="absolute top-0 right-0 bg-[#E53935] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
                    24/7 Priority
                  </div>
                )}

                <div>
                  {/* Card Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 mb-5 ${
                      isEmergency
                        ? 'bg-red-50 text-[#E53935]'
                        : 'bg-blue-50 text-[#1E4DB7] group-hover:bg-[#1E4DB7] group-hover:text-white'
                    }`}
                  >
                    {getIcon(service.iconName)}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1E4DB7] transition-colors font-poppins">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>

                  {/* Key Highlights */}
                  <ul className="mt-4 space-y-1.5">
                    {service.keyBenefits.slice(0, 2).map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-1.5 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4DB7] shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectService(service)}
                    className="text-xs font-bold text-[#1E4DB7] hover:text-[#183EA3] flex items-center gap-1 group-hover:underline cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal(service.title)}
                    className="text-[11px] font-semibold bg-slate-100 hover:bg-[#1E4DB7] hover:text-white text-slate-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Book
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 mt-6">
            <p className="text-slate-600 text-sm">No services matched your search term.</p>
            <button
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-bold text-[#1E4DB7] underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
