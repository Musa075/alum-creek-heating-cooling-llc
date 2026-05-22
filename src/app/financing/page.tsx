import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { Landmark, ShieldCheck, Clock, CreditCard, ChevronRight, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Financing Plans | Alum Creek Heating & Cooling',
  description: 'Flexible financing solutions for your heating and cooling installations in Marengo, OH. Learn how to pay over time with our convenient HVAC credit plans.',
  path: '/financing',
});

export default function FinancingPage() {
  return (
    <div className="pt-24 bg-warm-gradient">
      
      {/* Header */}
      <section className="bg-forest-gradient py-20 text-sand-light text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
          style={{ backgroundImage: 'url("/images/heroes/general_hero.png")' }}
        />
        <div className="absolute inset-0 bg-amber-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            HVAC Financing Options
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            Comfort Now, Pay Over Time. Don't let an unexpected heating or cooling emergency strain your budget. Explore flexible repayment options.
          </p>
        </div>
      </section>

      {/* Main Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left text */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold text-amber-gold uppercase tracking-wider block mb-2">
                Flexible Payment Programs
              </span>
              <h2 className="font-display text-3xl font-extrabold text-forest-charcoal leading-tight mb-6">
                Invest in Your Home Comfort Without Stress
              </h2>
              <p className="text-sm text-muted-text leading-relaxed mb-6">
                Purchasing a new high-efficiency heat pump, furnace, or central AC system is a major investment that pays off in lowered energy bills and comfort. To make these upgrades accessible, Alum Creek Heating & Cooling LLC partners with reputable home improvement lenders to offer competitive financing programs.
              </p>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="bg-sand-warm text-forest-deep p-3 rounded-xl border border-sand-border/30 shrink-0">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-forest-charcoal">Pre-Qualification in Minutes</h4>
                    <p className="text-xs text-muted-text mt-1">Submit your request online or through our office and receive instant decisions from our lending partners.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-sand-warm text-forest-deep p-3 rounded-xl border border-sand-border/30 shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-forest-charcoal">Flexible Repayment Terms</h4>
                    <p className="text-xs text-muted-text mt-1">Choose from various loan structures, from short-term interest-free plans to low monthly payment terms.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-sand-warm text-forest-deep p-3 rounded-xl border border-sand-border/30 shrink-0">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-forest-charcoal">No Prepayment Penalties</h4>
                    <p className="text-xs text-muted-text mt-1">Pay off your loan balance at any point during your terms without facing administrative fines or fees.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right promo card */}
            <div className="lg:col-span-5">
              <div className="bg-sand-light border border-sand-border/50 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
                <div className="bg-forest-deep/5 p-4 rounded-full text-forest-deep w-fit mb-6">
                  <Landmark className="h-6 w-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-forest-charcoal mb-3">
                  How the Process Works
                </h3>
                
                <ol className="space-y-4 text-xs text-muted-text mb-8">
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest-deep text-white text-[10px] font-bold shrink-0">1</span>
                    <div>
                      <strong className="text-forest-charcoal block">Request Estimate</strong>
                      Our techs provide a clear system design proposal.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest-deep text-white text-[10px] font-bold shrink-0">2</span>
                    <div>
                      <strong className="text-forest-charcoal block">Lending Application</strong>
                      Complete a simple application form in under 5 minutes.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest-deep text-white text-[10px] font-bold shrink-0">3</span>
                    <div>
                      <strong className="text-forest-charcoal block">Approval & Install</strong>
                      Lender funds the project and we complete the installation route.
                    </div>
                  </li>
                </ol>

                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center gap-2 bg-gold-gradient text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md text-center text-xs"
                >
                  <span>Request Pre-Qualification Info</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ block */}
      <section className="py-20 bg-warm-gradient border-t border-sand-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
              Financing FAQ
            </h2>
            <h3 className="font-display text-3xl font-extrabold text-forest-charcoal leading-tight">
              Frequently Asked Questions
            </h3>
            <div className="h-1 w-12 bg-amber-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white border border-sand-border/40 p-6 rounded-2xl shadow-sm">
              <h4 className="font-display font-bold text-sm text-forest-charcoal mb-2 flex items-center gap-2">
                <HelpCircle className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                <span>What HVAC projects qualify for financing?</span>
              </h4>
              <p className="text-xs text-muted-text leading-relaxed">
                Most major installations qualify, including central air conditioners, high-efficiency gas furnaces, geothermal systems, ductless mini split systems, and major emergency heat exchanger or compressor repairs exceeding $1,000.
              </p>
            </div>

            <div className="bg-white border border-sand-border/40 p-6 rounded-2xl shadow-sm">
              <h4 className="font-display font-bold text-sm text-forest-charcoal mb-2 flex items-center gap-2">
                <HelpCircle className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                <span>Are there interest-free financing options?</span>
              </h4>
              <p className="text-xs text-muted-text leading-relaxed">
                Yes, our partners frequently offer promotional terms, such as 6-month or 12-month "same-as-cash" options where interest is waived if the principal is paid in full within the promo term.
              </p>
            </div>

            <div className="bg-white border border-sand-border/40 p-6 rounded-2xl shadow-sm">
              <h4 className="font-display font-bold text-sm text-forest-charcoal mb-2 flex items-center gap-2">
                <HelpCircle className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                <span>Can I pay off my HVAC loan early?</span>
              </h4>
              <p className="text-xs text-muted-text leading-relaxed">
                Absolutely. None of our lending partners charge prepayment fees, enabling you to settle your account ahead of schedule to minimize interest charges.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
