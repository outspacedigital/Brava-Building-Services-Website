import React, { useState } from 'react';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight, MessageSquarePlus } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data/companyData';
import { TestimonialItem } from '../types';

interface TestimonialsSectionProps {
  onOpenLeaveReviewModal: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenLeaveReviewModal,
}) => {
  const [reviews, setReviews] = useState<TestimonialItem[]>(TESTIMONIALS_LIST);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-700 font-bold text-xs uppercase tracking-wider border border-amber-200">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>4.9 / 5.0 Rated Across West Yorkshire</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-poppins">
            What Our <span className="text-[#1E4DB7]">Clients Say</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Read real feedback from homeowners, landlords, and commercial client managers across Bradford who trust Brava Building Services.
          </p>
        </div>

        {/* Carousel / Featured Review Spotlight */}
        <div className="mt-12 max-w-4xl mx-auto bg-[#F5F7FA] rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl relative">
          <Quote className="w-16 h-16 text-blue-200/60 absolute top-6 right-8 pointer-events-none" />

          {/* Current Review */}
          <div className="relative z-10 space-y-6">
            {/* Stars */}
            <div className="flex items-center gap-1">
              {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Quote Comment */}
            <p className="text-slate-800 text-lg sm:text-xl md:text-2xl font-medium italic leading-relaxed font-poppins">
              "{reviews[currentIndex].comment}"
            </p>

            {/* Author Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <div>
                <h4 className="text-base font-bold text-slate-900 font-poppins flex items-center gap-2">
                  <span>{reviews[currentIndex].name}</span>
                  {reviews[currentIndex].verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E4DB7] bg-blue-100/70 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified Client
                    </span>
                  )}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {reviews[currentIndex].role} • {reviews[currentIndex].location}
                </p>
              </div>

              <div className="text-xs font-semibold text-slate-500">
                Service: <span className="text-slate-800 font-bold">{reviews[currentIndex].serviceUsed}</span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-8 flex items-center justify-between pt-4 border-t border-slate-200/60">
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'bg-[#1E4DB7] w-6' : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#1E4DB7] hover:border-[#1E4DB7] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#1E4DB7] hover:border-[#1E4DB7] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Submit Review CTA */}
        <div className="mt-10 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenLeaveReviewModal}
            className="inline-flex items-center gap-2 bg-white border-2 border-[#1E4DB7] text-[#1E4DB7] hover:bg-blue-50 font-bold text-sm px-6 py-3 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#1E4DB7]" />
            <span>Leave a Client Review</span>
          </button>
        </div>
      </div>
    </section>
  );
};
