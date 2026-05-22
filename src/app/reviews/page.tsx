import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { Star, MessageSquare, PlusCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = constructMetadata({
  title: 'Customer Reviews & Testimonials | Alum Creek Heating & Cooling',
  description: 'Read customer reviews for Alum Creek Heating & Cooling LLC. See why central Ohio homeowners rate us 5 stars for furnace repair and air conditioning service.',
  path: '/reviews',
});

const allReviews = [
  {
    name: 'Robert M.',
    location: 'Marengo, OH',
    date: 'February 12, 2026',
    rating: 5,
    title: 'Extremely Honest & Fair',
    text: 'Alum Creek is the only HVAC company I trust. They came out on a cold winter night, diagnosed a simple furnace issue quickly, and only charged me for the basic service call. Other places would have tried to upsell a whole unit.',
  },
  {
    name: 'Sarah K.',
    location: 'Delaware, OH',
    date: 'May 3, 2026',
    rating: 5,
    title: 'Professional and Fast AC Service',
    text: 'Our air conditioner went out during a heatwave. Alum Creek responded within two hours of my call. The technician was friendly, wore shoe covers, explained the issue clearly, and had the system cool again in no time.',
  },
  {
    name: 'David L.',
    location: 'Sunbury, OH',
    date: 'November 18, 2025',
    rating: 5,
    title: 'Quality Geothermal Install',
    text: 'They installed a geothermal system for us last year. The planning was meticulous and the pricing was much more competitive than the franchises. The system works flawlessly and our utility bills are at an all-time low.',
  },
  {
    name: 'Melissa P.',
    location: 'Mount Gilead, OH',
    date: 'April 22, 2026',
    rating: 5,
    title: 'Highly Recommended Maintenance Program',
    text: 'We signed up for their seasonal maintenance program. It is very affordable and gives us complete peace of mind. The technician is always prompt and thorough. Very glad we chose Alum Creek.',
  },
  {
    name: 'Gary T.',
    location: 'Centerburg, OH',
    date: 'January 8, 2026',
    rating: 5,
    title: 'Reliable Emergency Heat Fix',
    text: 'Our furnace pressure switch failed during sub-zero temperatures. Alum Creek had the replacement part in their service van and fixed it in 30 minutes. Incredible service, reasonable price.',
  },
  {
    name: 'Amanda B.',
    location: 'Galena, OH',
    date: 'September 14, 2025',
    rating: 5,
    title: 'Polite and Respectful Staff',
    text: 'From the office lady who took my call to the technician who cleaned our AC unit, everyone was so pleasant and helpful. Great family-owned service.',
  }
];

export default function ReviewsPage() {
  return (
    <div className="pt-24 bg-warm-gradient">
      
      {/* Header */}
      <section className="bg-forest-gradient py-16 text-sand-light text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
          style={{ backgroundImage: 'url("/images/heroes/general_hero.png")' }}
        />
        <div className="absolute inset-0 bg-amber-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Customer Testimonials
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            See what your neighbors in Morrow, Delaware, and Knox counties are saying about our heating and cooling services.
          </p>
        </div>
      </section>

      {/* Ratings summary block */}
      <section className="py-12 bg-white border-b border-sand-border/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-sand-light border border-sand-border/40 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-center sm:text-left">
              <span className="text-xs uppercase tracking-wider text-muted-text font-bold">Aggregate Score</span>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-2">
                <span className="font-display text-5xl font-black text-forest-charcoal">4.2</span>
                <div className="flex flex-col items-start">
                  <div className="flex text-amber-gold text-lg">
                    {'★'.repeat(4)}{'☆'}
                  </div>
                  <span className="text-xs text-muted-text mt-0.5">Based on 48+ local reviews</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                className="bg-forest-deep hover:bg-forest-dark text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-all shadow-md text-center"
              >
                Schedule Service
              </Link>
              <a
                href="https://g.page/r/alum-creek-heating-cooling/review"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-sand-border hover:bg-sand-warm text-forest-charcoal font-bold text-xs px-6 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <PlusCircle className="h-4.5 w-4.5 text-amber-gold" />
                <span>Leave a Review</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews list grid */}
      <section className="py-20 bg-warm-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allReviews.map((rev, idx) => (
              <div
                key={idx}
                className="bg-white border border-sand-border/40 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-amber-gold fill-amber-gold" />
                      ))}
                    </div>
                    <span className="text-[10px] text-muted-text/70 font-semibold">{rev.date}</span>
                  </div>

                  <h3 className="font-display font-bold text-base text-forest-charcoal mb-2">
                    "{rev.title}"
                  </h3>
                  
                  <p className="text-xs text-muted-text leading-relaxed font-medium italic">
                    "{rev.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-sand-border/20 flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold text-xs text-forest-charcoal">
                      {rev.name}
                    </h4>
                    <p className="text-[10px] text-muted-text">{rev.location}</p>
                  </div>
                  <span className="flex items-center gap-1 text-[9px] font-bold text-forest-deep bg-forest-deep/5 px-2 py-0.5 rounded-full border border-forest-deep/10">
                    <CheckCircle className="h-3 w-3 text-emerald-trust" />
                    <span>Verified Customer</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
