import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Testimonial } from "../types";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-8">
      {/* Testimonials Frame */}
      <div
        className="bg-white rounded-3xl p-8 md:p-12 shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 md:min-h-[380px] flex flex-col justify-between relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Quote watermark */}
        <div className="absolute right-8 top-8 text-brand-gold/10 pointer-events-none">
          <Quote className="w-24 h-24 stroke-[1.5]" />
        </div>

        {/* Card Header & Stars */}
        <div>
          <div className="flex gap-1.5 mb-6 text-brand-gold">
            {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-brand-gold" />
            ))}
          </div>

          {/* Testimonial Voice */}
          <blockquote className="text-gray-700 text-lg md:text-xl font-medium italic leading-relaxed mb-8 relative z-10">
            "{testimonials[activeIndex].text}"
          </blockquote>
        </div>

        {/* Reviewer Details Card Row */}
        <div className="flex items-center gap-4 relative z-10">
          {testimonials[activeIndex].isAnonymous ? (
            <div className="w-12 h-12 rounded-full bg-slate-100 border-2 border-gray-200 flex items-center justify-center text-gray-500 shadow-sm shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          ) : (
            <img
              src={testimonials[activeIndex].avatar}
              alt={testimonials[activeIndex].name}
              className="w-12 h-12 rounded-full object-cover border-2 border-brand-teal/20 shadow-sm shrink-0"
              onError={(e) => {
                // Fallback to silhouette if load fails
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          )}

          <div>
            <cite className="not-italic font-semibold text-gray-900 text-base block">
              {testimonials[activeIndex].name}
            </cite>
            <span className="text-sm font-medium text-brand-teal">
              {testimonials[activeIndex].location}
            </span>
          </div>

          {/* Status Label (If Overseas Sponsor) */}
          <span className="ml-auto text-xs font-semibold py-1 px-3 rounded-full bg-brand-teal/5 text-brand-teal border border-brand-teal/10 uppercase tracking-wider hidden sm:inline-block">
            Verified Family
          </span>
        </div>
      </div>

      {/* Control Buttons Overlay */}
      <div className="flex justify-between items-center mt-6">
        {/* Navigation Dots */}
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "bg-brand-teal w-6"
                  : "bg-gray-300 hover:bg-brand-teal/50"
              }`}
              aria-label={`Go to testimonial slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Arrow Action Group */}
        <div className="flex gap-2.5">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-700 hover:bg-brand-teal hover:text-white hover:border-brand-teal shadow-sm transition-all duration-200 cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-700 hover:bg-brand-teal hover:text-white hover:border-brand-teal shadow-sm transition-all duration-200 cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
