'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Robert M.',
    location: 'Marengo, OH',
    rating: 5,
    title: 'Extremely Honest & Fair',
    text: 'Alum Creek is the only HVAC company I trust. They came out on a cold winter night, diagnosed a simple furnace issue quickly, and only charged me for the basic service call. Other places would have tried to upsell a whole unit.',
  },
  {
    name: 'Sarah K.',
    location: 'Delaware, OH',
    rating: 5,
    title: 'Professional and Fast AC Service',
    text: 'Our air conditioner went out during a heatwave. Alum Creek responded within two hours of my call. The technician was friendly, wore shoe covers, explained the issue clearly, and had the system cool again in no time.',
  },
  {
    name: 'David L.',
    location: 'Sunbury, OH',
    rating: 5,
    title: 'Quality Geothermal Install',
    text: 'They installed a geothermal system for us last year. The planning was meticulous and the pricing was much more competitive than the franchises. The system works flawlessly and our utility bills are at an all-time low.',
  },
  {
    name: 'Melissa P.',
    location: 'Mount Gilead, OH',
    rating: 5,
    title: 'Highly Recommended Maintenance Program',
    text: 'We signed up for their seasonal maintenance program. It is very affordable and gives us complete peace of mind. The technician is always prompt and thorough. Very glad we chose Alum Creek.',
  }
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
            Customer Reviews
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-forest-charcoal leading-tight">
            Hear From Our Satified Customers
          </h3>
          <div className="h-1 w-12 bg-amber-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonial slider body */}
        <div className="max-w-4xl mx-auto relative px-4">
          <div className="relative overflow-hidden bg-sand-light border border-sand-border/40 rounded-3xl p-8 sm:p-12 shadow-md">
            
            {/* Quote watermark */}
            <Quote className="absolute top-6 right-8 h-20 w-20 text-forest-deep/5 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-start gap-4"
              >
                {/* Rating stars */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-gold fill-amber-gold" />
                  ))}
                </div>

                {/* Review title */}
                <h4 className="font-display text-lg sm:text-xl font-bold text-forest-charcoal mt-2">
                  "{testimonials[current].title}"
                </h4>

                {/* Review text */}
                <p className="text-sm text-muted-text leading-relaxed font-medium italic">
                  "{testimonials[current].text}"
                </p>

                {/* Author info */}
                <div className="mt-4 border-t border-sand-border/50 pt-4 w-full flex items-center justify-between">
                  <div>
                    <h5 className="font-display font-bold text-sm text-forest-charcoal">
                      {testimonials[current].name}
                    </h5>
                    <p className="text-xs text-muted-text/80">{testimonials[current].location}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-forest-deep bg-forest-deep/5 px-3 py-1 rounded-full border border-forest-deep/10">
                    <MessageSquare className="h-3 w-3" />
                    <span>Verified Customer</span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white border border-sand-border hover:bg-forest-deep hover:text-white text-forest-deep transition-all shadow-sm active:scale-90"
              aria-label="Previous Review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-xs font-bold text-muted-text">
              {current + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white border border-sand-border hover:bg-forest-deep hover:text-white text-forest-deep transition-all shadow-sm active:scale-90"
              aria-label="Next Review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
