import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { ShieldCheck, Heart, UserCheck, Flame, Compass, BadgeCheck, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = constructMetadata({
  title: 'About Alum Creek Heating & Cooling LLC | Established 2002',
  description: 'Learn about Alum Creek Heating & Cooling LLC. Serving Marengo, OH with honest heating and cooling repairs since 2002. Family-owned and A+ BBB rated.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="pt-24 bg-warm-gradient">
      
      {/* Page Header */}
      <section className="bg-forest-gradient py-20 text-sand-light text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
          style={{ backgroundImage: 'url("/images/heroes/general_hero.png")' }}
        />
        <div className="absolute inset-0 bg-amber-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Our Story & Values
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            For over two decades, Alum Creek Heating & Cooling LLC has been central Ohio's premier local comfort partner. Learn about our legacy of honest workmanship.
          </p>
        </div>
      </section>

      {/* History and Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story text */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold text-amber-gold uppercase tracking-wider block mb-2">
                Est. 2002 in Marengo, OH
              </span>
              <h2 className="font-display text-3xl font-extrabold text-forest-charcoal leading-tight mb-6">
                Keeping Our Neighbors Cozy For Over 20 Years
              </h2>
              <p className="text-sm text-muted-text leading-relaxed mb-4">
                Alum Creek Heating & Cooling LLC was founded in 2002 by local HVAC experts who wanted to escape the high-pressure sales strategies of regional HVAC franchises. We believed then—and we still believe now—that homeowners deserve straightforward diagnostic explanations and sensible system repairs.
              </p>
              <p className="text-sm text-muted-text leading-relaxed mb-6">
                Over the past two decades, we have expanded our service routes across Morrow, Delaware, and Knox counties, but we've kept our office size tight to ensure every customer receives custom, small-town care. When you call us, you speak directly with local dispatch coordinates, not an outsourced call center.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-sand-light p-6 rounded-2xl border border-sand-border/40">
                <div className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-xs text-forest-charcoal">Licensed Ohio Contractor</h4>
                    <p className="text-[11px] text-muted-text mt-0.5">Compliant with all local and state safety regulations.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-xs text-forest-charcoal">BBB Accredited A+</h4>
                    <p className="text-[11px] text-muted-text mt-0.5">Recognized for maintaining high standards of client trust.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual block */}
            <div className="lg:col-span-5">
              <div className="bg-forest-gradient rounded-3xl p-8 text-sand-light shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-gold/10 rounded-full blur-2xl" />
                <h3 className="font-display font-extrabold text-xl mb-4 text-gradient-gold">
                  Our Service Philosophy
                </h3>
                <blockquote className="border-l-2 border-amber-gold pl-4 text-xs italic text-sand-light/90 leading-relaxed mb-6">
                  "We promise never to recommend a component or full system installation that you do not actually need. We treat your home comfort systems with the exact same care we would show our own."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="bg-amber-gold p-1.5 rounded-full text-white">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold">Alum Creek Owner Promise</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & Values Grid */}
      <section className="py-20 bg-warm-gradient border-t border-sand-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
              Our Core Principles
            </h2>
            <h3 className="font-display text-3xl font-extrabold text-forest-charcoal leading-tight">
              Values That Drive Us Forward
            </h3>
            <div className="h-1 w-12 bg-amber-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-sand-border/40 p-6 rounded-2xl shadow-sm text-center">
              <div className="bg-forest-deep/5 text-forest-deep p-4 rounded-full w-fit mx-auto mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h4 className="font-display font-bold text-base text-forest-charcoal mb-3">
                Uncompromising Honesty
              </h4>
              <p className="text-xs text-muted-text leading-relaxed">
                If your furnace simply needs a clean flame sensor instead of a new $6,000 heat exchanger, that is exactly what we will tell you. Integrity is the foundation of our local success.
              </p>
            </div>

            <div className="bg-white border border-sand-border/40 p-6 rounded-2xl shadow-sm text-center">
              <div className="bg-forest-deep/5 text-forest-deep p-4 rounded-full w-fit mx-auto mb-6">
                <Heart className="h-6 w-6" />
              </div>
              <h4 className="font-display font-bold text-base text-forest-charcoal mb-3">
                Community Commitment
              </h4>
              <p className="text-xs text-muted-text leading-relaxed">
                We live, work, and shop in Morrow County. Supporting community events and helping neighbors resolve heating issues in freezing weather is part of our local DNA.
              </p>
            </div>

            <div className="bg-white border border-sand-border/40 p-6 rounded-2xl shadow-sm text-center">
              <div className="bg-forest-deep/5 text-forest-deep p-4 rounded-full w-fit mx-auto mb-6">
                <UserCheck className="h-6 w-6" />
              </div>
              <h4 className="font-display font-bold text-base text-forest-charcoal mb-3">
                Technical Mastery
              </h4>
              <p className="text-xs text-muted-text leading-relaxed">
                Our technicians participate in ongoing training to keep up with high-efficiency geothermal systems, smart thermostat integrations, and high-efficiency heat pumps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA banner */}
      <section className="bg-forest-gradient py-12 text-sand-light text-center border-t border-forest-deep/20">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="font-display text-2xl font-extrabold mb-4">
            Need Expert Heating & Cooling Help?
          </h3>
          <p className="text-xs text-sand-light/80 mb-6 max-w-xl mx-auto leading-relaxed">
            Get in touch with us today. Schedule an appointment or request an estimate for replacement units.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/contact"
              className="bg-gold-gradient text-white hover:brightness-110 font-bold text-xs px-6 py-3.5 rounded-xl shadow-md transition-all"
            >
              Request Service
            </Link>
            <a
              href="tel:4192539445"
              className="bg-forest-dark border border-forest-deep/50 hover:bg-forest-deep text-sand-light font-bold text-xs px-6 py-3.5 rounded-xl transition-all"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
