import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { HeartHandshake, CheckCircle2, ShieldCheck, Flame, Sun, Calendar, Sparkles } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Maintenance Membership Plans | Alum Creek Heating & Cooling',
  description: 'Join the Alum Creek seasonal HVAC maintenance program. Prevent cooling and heating breakdowns with annual tune-ups, cleaning, and parts discounts.',
  path: '/maintenance',
});

const heatingChecks = [
  'Heat exchanger structural analysis',
  'Clean & adjust furnace burner assembly',
  'Measure gas manifold pressures',
  'Flame sensor inspection & cleaning',
  'Test safety limit controls',
  'Inspect flue pipe ventilation ducting',
  'Carbon monoxide testing'
];

const coolingChecks = [
  'Measure refrigerant charge levels',
  'Inspect capacitor operations & specs',
  'Clean condenser coil outer cabinet',
  'Clear condensate drain ports',
  'Inspect contactor contacts for wear',
  'Measure fan motor amp draw',
  'Check blower belt structural integrity'
];

export default function MaintenancePage() {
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
            HVAC Maintenance Plans
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            Protect your system, extend equipment lifespan, and save money on utilities. Discover our local preventative care program.
          </p>
        </div>
      </section>

      {/* Intro section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold text-amber-gold uppercase tracking-wider block mb-2">
                Preventative Upkeep Club
              </span>
              <h2 className="font-display text-3xl font-extrabold text-forest-charcoal leading-tight mb-6">
                Prevent Expensive Failures Before They Happen
              </h2>
              <p className="text-sm text-muted-text leading-relaxed mb-6">
                Just like your car, your home heating and cooling system needs periodic tune-ups to operate efficiently. Dust, dirt, and minor electrical wear can cause your system to work harder, leading to higher electric bills and premature component breakdown.
              </p>
              <p className="text-sm text-muted-text leading-relaxed mb-8">
                Our preventative care program includes two comprehensive tune-ups per year—a heating check in early fall and a cooling tune-up in spring. We catch minor issues before they turn into midnight emergency repair calls.
              </p>

              {/* Perks Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-xs text-forest-charcoal">Priority Dispatch Scheduling</h4>
                    <p className="text-[11px] text-muted-text mt-0.5">Jump to the front of the queue during peak summer heatwaves or winter freezes.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-xs text-forest-charcoal">15% Discount on Repairs</h4>
                    <p className="text-[11px] text-muted-text mt-0.5">Should your system need any parts replacement, members receive a 15% discount.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-xs text-forest-charcoal">Extended Lifespan</h4>
                    <p className="text-[11px] text-muted-text mt-0.5">Well-maintained systems last an average of 3-5 years longer than neglected systems.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-xs text-forest-charcoal">Utility Cost Reductions</h4>
                    <p className="text-[11px] text-muted-text mt-0.5">Clean systems consume up to 20% less energy to maintain target indoor temperatures.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Plan Card */}
            <div className="lg:col-span-5">
              <div className="bg-forest-gradient text-sand-light rounded-3xl p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-gold/10 rounded-full blur-2xl pointer-events-none" />
                
                <span className="bg-amber-gold/20 text-amber-light text-[9px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-amber-gold/10 inline-flex items-center gap-1.5 mb-6">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Annual Membership</span>
                </span>
                
                <h3 className="font-display text-2xl font-black mb-1">
                  Complete Care Plan
                </h3>
                <p className="text-xs text-sand-light/75 mb-6">The best protection for residential HVAC systems.</p>
                
                <div className="flex items-baseline gap-1.5 border-b border-forest-deep/30 pb-6 mb-6">
                  <span className="text-4xl font-extrabold text-gradient-gold">$169</span>
                  <span className="text-xs text-sand-light/60 font-semibold">/ Per Year</span>
                </div>

                <ul className="space-y-3.5 text-xs text-sand-light/90 mb-8">
                  <li className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                    <span>2 Seasonal Inspections Included</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                    <span>15% Parts & Labor Discounts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                    <span>No Overtime Diagnostic Charges</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                    <span>Transferrable to New Homeowner</span>
                  </li>
                </ul>

                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center gap-2.5 bg-gold-gradient text-white font-bold py-3.5 rounded-xl transition-all shadow-md text-center text-xs"
                >
                  <Calendar className="h-4.5 w-4.5" />
                  <span>Request Membership Sign-up</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Checklist section */}
      <section className="py-20 bg-warm-gradient border-t border-sand-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
              Our Inspection Checklist
            </h2>
            <h3 className="font-display text-3xl font-extrabold text-forest-charcoal leading-tight">
              What We Check During Your Tune-Up
            </h3>
            <div className="h-1 w-12 bg-amber-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Heating inspection checklist */}
            <div className="bg-white border border-sand-border/40 p-6 sm:p-8 rounded-3xl shadow-sm">
              <div className="flex items-center gap-3.5 mb-6 text-orange-600">
                <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-100">
                  <Flame className="h-6 w-6" />
                </div>
                <h4 className="font-display font-bold text-base text-forest-charcoal">
                  Fall Heating Inspection
                </h4>
              </div>
              <ul className="space-y-3.5 text-xs text-muted-text font-medium">
                {heatingChecks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-gold mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cooling inspection checklist */}
            <div className="bg-white border border-sand-border/40 p-6 sm:p-8 rounded-3xl shadow-sm">
              <div className="flex items-center gap-3.5 mb-6 text-sky-600">
                <div className="bg-sky-50 p-2.5 rounded-xl border border-sky-100">
                  <Sun className="h-6 w-6" />
                </div>
                <h4 className="font-display font-bold text-base text-forest-charcoal">
                  Spring Cooling Inspection
                </h4>
              </div>
              <ul className="space-y-3.5 text-xs text-muted-text font-medium">
                {coolingChecks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-gold mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
