import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { EmergencyBanner } from './components/EmergencyBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

import { QuoteModal } from './components/modals/QuoteModal';
import { QuickCalculatorModal } from './components/modals/QuickCalculatorModal';
import { ServiceDetailModal } from './components/modals/ServiceDetailModal';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { LeaveReviewModal } from './components/modals/LeaveReviewModal';

import { ServiceItem, ProjectItem } from './types';

export default function App() {
  // Modal States
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);

  const [calcModalOpen, setCalcModalOpen] = useState(false);

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const handleOpenQuote = (serviceTitle?: string) => {
    setPrefilledService(serviceTitle);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col font-sans">
      {/* Top Contact Bar */}
      <TopBar />

      {/* Main Sticky Header */}
      <Navbar onOpenQuoteModal={() => handleOpenQuote()} />

      {/* Main Page Flow */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          onOpenQuoteModal={() => handleOpenQuote()}
          onOpenQuickCalculator={() => setCalcModalOpen(true)}
        />

        {/* About Section */}
        <AboutSection onOpenQuoteModal={() => handleOpenQuote()} />

        {/* Services Section */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onOpenQuoteModal={(title) => handleOpenQuote(title)}
        />

        {/* Why Choose Us & Animated Counters */}
        <WhyChooseUs onOpenQuoteModal={() => handleOpenQuote()} />

        {/* Process Timeline Section */}
        <ProcessSection onOpenQuoteModal={() => handleOpenQuote()} />

        {/* Featured Projects Portfolio */}
        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenQuoteModal={(title) => handleOpenQuote(title)}
        />

        {/* Testimonials */}
        <TestimonialsSection
          onOpenLeaveReviewModal={() => setReviewModalOpen(true)}
        />

        {/* Call to Action Banner */}
        <EmergencyBanner onOpenQuoteModal={() => handleOpenQuote()} />

        {/* Contact Section & Google Map */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenQuoteModal={() => handleOpenQuote()} />

      {/* Interactive Modals */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        prefilledService={prefilledService}
      />

      <QuickCalculatorModal
        isOpen={calcModalOpen}
        onClose={() => setCalcModalOpen(false)}
        onOpenQuoteModal={(title) => handleOpenQuote(title)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenQuoteModal={(title) => handleOpenQuote(title)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenQuoteModal={(title) => handleOpenQuote(title)}
      />

      <LeaveReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
      />
    </div>
  );
}
