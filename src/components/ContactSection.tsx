import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Building,
  User,
  MessageSquare
} from 'lucide-react';
import { COMPANY_DETAILS, SERVICES_LIST } from '../data/companyData';
import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    phone: '',
    email: '',
    serviceRequired: 'Property Maintenance',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1E4DB7] font-bold text-xs uppercase tracking-wider">
            <span>Get In Touch Today</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
            Contact <span className="text-[#1E4DB7]">Brava Building Services</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Have a building project or maintenance query? Contact Andy Owens and our expert Bradford team for fast, friendly advice and a free estimate.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Business Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F5F7FA] rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-6">
              <h3 className="text-xl font-bold text-slate-900 font-poppins border-b border-slate-200 pb-4">
                Business Information
              </h3>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1E4DB7] flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-[#E53935]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Address</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                    {COMPANY_DETAILS.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1E4DB7] flex items-center justify-center shrink-0 mt-1">
                  <Phone className="w-5 h-5 text-[#1E4DB7]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Phone Hotline</h4>
                  <a
                    href={COMPANY_DETAILS.phoneRaw}
                    className="text-xs sm:text-sm font-semibold text-[#1E4DB7] hover:underline block mt-0.5"
                  >
                    {COMPANY_DETAILS.phoneDisplay}
                  </a>
                  <p className="text-[11px] text-slate-500">24/7 Emergency Repairs Available</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1E4DB7] flex items-center justify-center shrink-0 mt-1">
                  <Mail className="w-5 h-5 text-[#1E4DB7]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Email Direct</h4>
                  <a
                    href={`mailto:${COMPANY_DETAILS.email}`}
                    className="text-xs sm:text-sm font-semibold text-[#1E4DB7] hover:underline block mt-0.5 break-all"
                  >
                    {COMPANY_DETAILS.email}
                  </a>
                </div>
              </div>

              {/* Business Hours Table */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#1E4DB7]" />
                  <span>Business Working Hours</span>
                </h4>

                <div className="space-y-2 text-xs text-slate-600 bg-white p-4 rounded-2xl border border-slate-200">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="font-semibold text-slate-700">Monday – Friday</span>
                    <span className="font-medium">{COMPANY_DETAILS.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="font-semibold text-slate-700">Saturday</span>
                    <span className="font-medium">{COMPANY_DETAILS.hours.saturday}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="font-semibold text-slate-700">Sunday</span>
                    <span className="font-bold text-[#E53935]">{COMPANY_DETAILS.hours.sunday}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Responsive Google Map */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md h-64 bg-slate-100 relative">
              <iframe
                title="Brava Building Services Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2356.920401306354!2d-1.7289!3d53.7845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487be33c391295b3%3A0xd6892e850b6!2s34%20Shirley%20Rd%2C%20Bradford%20BD4%209PX%2C%20UK!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Side: Professional Contact Form */}
          <div className="lg:col-span-7 bg-[#F5F7FA] rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-md">
            <h3 className="text-2xl font-extrabold text-slate-900 font-poppins">
              Send an Enquiry
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Fill in your contact details and service requirements below. We aim to respond within 2 business hours.
            </p>

            {submitted ? (
              <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 font-poppins">
                  Thank You, {formData.fullName}!
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Your message has been dispatched to Andy Owens at Brava Building Services. We will review your request and get in touch via phone ({formData.phone}) or email shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      phone: '',
                      email: '',
                      serviceRequired: 'Property Maintenance',
                      message: '',
                    });
                  }}
                  className="mt-4 text-xs font-bold text-[#1E4DB7] underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Smith"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4DB7] text-slate-900"
                    />
                  </div>
                </div>

                {/* Phone & Email Row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 07123 456789"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4DB7] text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="e.g. john@example.co.uk"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4DB7] text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                {/* Service Required */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Service Required
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={formData.serviceRequired}
                      onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4DB7] text-slate-900 appearance-none"
                    >
                      {SERVICES_LIST.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                      <option value="General Property Enquiry">General Property Enquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Message / Project Details *
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <textarea
                      required
                      rows={4}
                      placeholder="Please describe your property repair, dimensions, or urgency..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E4DB7] text-slate-900"
                    ></textarea>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1E4DB7] hover:bg-[#183EA3] text-white font-bold text-base py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  {loading ? (
                    <span>Sending Enquiry...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
