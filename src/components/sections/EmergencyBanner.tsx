'use client';

import React from 'react';
import { Phone, AlertTriangle, ShieldCheck } from 'lucide-react';
import { defaultSEO } from '@/lib/seo';
import { motion } from 'framer-motion';

export default function EmergencyBanner() {
  return (
    <section className="relative overflow-hidden bg-forest-gradient py-12 text-sand-light border-y border-forest-deep/30">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-amber-gold/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Text content */}
          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 text-center sm:text-left max-w-2xl">
            <div className="bg-amber-gold/20 text-amber-light p-3 rounded-2xl border border-amber-gold/30 animate-pulse shrink-0">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-gradient-gold">
                HVAC Emergency? Call Now
              </h2>
              <p className="text-xs text-sand-light/85 mt-1 leading-relaxed">
                Is your furnace blowing cold air in winter, or has your air conditioning broken down during a summer heatwave? Get fast, reliable, local HVAC service dispatch.
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto shrink-0">
            <motion.a
              href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2.5 bg-gold-gradient text-white font-black text-sm px-8 py-4 rounded-xl shadow-lg shadow-amber-gold/10 hover:shadow-2xl transition-all duration-300 w-full sm:w-auto text-center"
            >
              <Phone className="h-4.5 w-4.5 animate-bounce" />
              <span>Call (419) 253-9445</span>
            </motion.a>
            <div className="flex items-center gap-1.5 text-xs text-sand-light/80 font-semibold border border-forest-deep/50 bg-forest-dark/40 px-4 py-2.5 rounded-xl">
              <ShieldCheck className="h-4 w-4 text-emerald-trust" />
              <span>24/7 Dispatch Ready</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
