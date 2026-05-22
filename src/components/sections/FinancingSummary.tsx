'use client';

import React from 'react';
import Link from 'next/link';
import { Landmark, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FinancingSummary() {
  return (
    <section className="py-16 bg-white border-t border-sand-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-warm-gradient border border-sand-border/50 rounded-3xl p-8 sm:p-12 shadow-md relative overflow-hidden">
          
          {/* Background shapes */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-gold/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Content column */}
            <div className="lg:col-span-8 flex flex-col items-start text-left">
              <span className="flex items-center gap-2 bg-amber-gold/15 text-amber-gold text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-6 border border-amber-gold/10">
                <Landmark className="h-3.5 w-3.5 animate-pulse" />
                <span>Flexible Payments Available</span>
              </span>
              
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-forest-charcoal leading-tight mb-4">
                Comfort Now, Pay Over Time
              </h2>
              
              <p className="text-sm text-muted-text max-w-xl mb-6 leading-relaxed">
                A sudden HVAC breakdown shouldn't drain your savings. We offer flexible financing plans for complete system installations and major emergency repairs. Keep your family comfortable today and pay over time.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-forest-charcoal">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-forest-deep" />
                  <span>Quick Pre-Qualification</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HeartHandshake className="h-4 w-4 text-forest-deep" />
                  <span>No Prepayment Penalties</span>
                </div>
              </div>
            </div>

            {/* Right Action column */}
            <div className="lg:col-span-4 flex flex-col items-stretch sm:items-center lg:items-end justify-center w-full">
              <Link
                href="/financing"
                className="flex items-center justify-center gap-2.5 bg-forest-deep hover:bg-forest-dark text-white font-bold text-sm px-8 py-4 rounded-xl transition-all duration-300 shadow-md w-full sm:w-auto text-center"
              >
                <span>Explore Financing Plans</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-[10px] text-muted-text/80 mt-3 text-center sm:text-left lg:text-right">
                *Subject to credit approval. Programs vary by system type.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
