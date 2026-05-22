'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, Phone, Calendar, Star, CheckCircle, ThermometerSnowflake } from 'lucide-react';
import { motion } from 'framer-motion';
import { defaultSEO } from '@/lib/seo';

export default function Hero() {
  return (
    <section className="relative bg-forest-gradient pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden text-sand-light">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
        style={{ backgroundImage: 'url("/images/heroes/general_hero.png")' }}
      />
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-gold/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-forest-deep/30 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#091e17_1px,transparent_1px),linear-gradient(to_bottom,#091e17_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* BBB & Reviews Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <div className="flex items-center gap-1.5 bg-forest-dark/85 border border-forest-deep/60 px-3 py-1 rounded-full text-xs font-semibold">
                <Star className="h-3.5 w-3.5 text-amber-gold fill-amber-gold" />
                <span>4.2 Rating (48+ Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-forest-dark/85 border border-forest-deep/60 px-3 py-1 rounded-full text-xs font-semibold text-amber-light">
                <Shield className="h-3.5 w-3.5" />
                <span>BBB Accredited A+</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6"
            >
              Trusted Heating & <span className="text-gradient-gold">Cooling Experts</span> in Marengo, OH
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-sand-light/85 max-w-xl mb-8 leading-relaxed"
            >
              Keeping central Ohio comfortable since 2002. Family-owned and community-focused, we deliver emergency repairs, honest pricing, and professional HVAC service you can depend on.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8"
            >
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 bg-gold-gradient text-white hover:shadow-2xl shadow-amber-gold/20 font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <Calendar className="h-5 w-5" />
                <span>Request Service</span>
              </Link>
              <a
                href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
                className="flex items-center justify-center gap-2 bg-forest-dark border border-forest-deep/60 hover:bg-forest-deep text-sand-light font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <Phone className="h-5 w-5 text-amber-gold animate-bounce" />
                <span>Call (419) 253-9445</span>
              </a>
            </motion.div>

            {/* Quick checkmarks */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-x-6 gap-y-2 max-w-md"
            >
              <div className="flex items-center gap-2 text-sm text-sand-light/90">
                <CheckCircle className="h-4 w-4 text-amber-gold shrink-0" />
                <span>Emergency Support</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-sand-light/90">
                <CheckCircle className="h-4 w-4 text-amber-gold shrink-0" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-sand-light/90">
                <CheckCircle className="h-4 w-4 text-amber-gold shrink-0" />
                <span>20+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-sand-light/90">
                <CheckCircle className="h-4 w-4 text-amber-gold shrink-0" />
                <span>Local Marengo Office</span>
              </div>
            </motion.div>

          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              {/* Thermostat Graphic Wrapper */}
              <div className="relative glass-card-dark rounded-3xl p-8 shadow-2xl border border-forest-deep/40 max-w-sm mx-auto">
                <div className="flex items-center justify-between border-b border-forest-deep/20 pb-4 mb-6">
                  <span className="text-xs uppercase tracking-wider text-muted-text font-bold">Smart Thermostat Mode</span>
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-light opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-gold"></span>
                  </span>
                </div>

                {/* Circular Temperature display */}
                <div className="flex flex-col items-center justify-center py-6">
                  <div className="relative flex items-center justify-center w-48 h-48 rounded-full border-4 border-dashed border-forest-deep/30 bg-forest-charcoal shadow-inner">
                    <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-forest-deep to-forest-dark flex flex-col items-center justify-center">
                      <ThermometerSnowflake className="h-8 w-8 text-amber-light mb-1" />
                      <span className="font-display text-5xl font-black text-white leading-none">72°</span>
                      <span className="text-[10px] uppercase font-bold text-muted-text tracking-wider mt-1">Indoor Temp</span>
                    </div>
                  </div>
                </div>

                {/* Controller Settings */}
                <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                  <div className="bg-forest-deep/30 border border-forest-deep/30 rounded-xl p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-text font-bold">Outdoor Temp</p>
                    <p className="text-lg font-bold text-sand-light mt-1">82°F</p>
                  </div>
                  <div className="bg-forest-deep/30 border border-forest-deep/30 rounded-xl p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-text font-bold">System Status</p>
                    <p className="text-lg font-bold text-amber-light mt-1">Optimized</p>
                  </div>
                </div>

                {/* Info Tip */}
                <div className="mt-6 flex items-start gap-2.5 text-xs text-muted-text leading-relaxed bg-forest-deep/10 border border-forest-deep/20 rounded-xl p-3">
                  <Shield className="h-4 w-4 text-amber-gold mt-0.5 shrink-0" />
                  <span>Your central heating & cooling system is running under Alum Creek maintenance guidelines.</span>
                </div>
              </div>

              {/* Float Badge 1 */}
              <div className="absolute -top-6 -left-6 bg-amber-gold text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5 animate-bounce" style={{ animationDuration: '4s' }}>
                <span className="text-lg font-black">20+</span>
                <span>Years of Quality</span>
              </div>

              {/* Float Badge 2 */}
              <div className="absolute -bottom-6 -right-6 bg-forest-deep border border-forest-deep/50 text-sand-light px-4 py-2 rounded-xl text-xs font-semibold shadow-lg flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-trust animate-pulse" />
                <span>Fast Emergency Service</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
