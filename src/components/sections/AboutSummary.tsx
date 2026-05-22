'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Heart, UserCheck, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutSummary() {
  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Graphic/Info block */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-forest-gradient rounded-3xl p-8 text-sand-light shadow-2xl relative overflow-hidden"
            >
              {/* Graphic background ambient spots */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-gold/10 rounded-full blur-2xl" />
              
              <h3 className="font-display font-extrabold text-2xl mb-4 text-gradient-gold">
                Serving Morrow & Delaware Counties Since 2002
              </h3>
              
              <p className="text-xs text-sand-light/80 leading-relaxed mb-6">
                For over two decades, Alum Creek Heating & Cooling LLC has kept central Ohio households safe, warm, and comfortable. We are proud of our local reputation for integrity, technical excellence, and fair pricing.
              </p>

              {/* Mini Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-forest-dark/70 border border-forest-deep/50 rounded-2xl p-4">
                  <p className="font-display text-3xl font-black text-amber-gold">2002</p>
                  <p className="text-[10px] text-sand-light/70 uppercase font-semibold tracking-wider mt-1">Established</p>
                </div>
                <div className="bg-forest-dark/70 border border-forest-deep/50 rounded-2xl p-4">
                  <p className="font-display text-3xl font-black text-amber-gold">100%</p>
                  <p className="text-[10px] text-sand-light/70 uppercase font-semibold tracking-wider mt-1">Local & Licensed</p>
                </div>
              </div>

              {/* Quality Seal */}
              <div className="mt-6 pt-6 border-t border-forest-deep/30 flex items-center gap-3">
                <div className="bg-amber-gold/25 p-2 rounded-lg text-amber-gold">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold">A+ Rated BBB Accredited Contractor</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Text & Core Values */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
              About Our Business
            </h2>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-forest-charcoal leading-tight mb-6">
              A Family-Owned HVAC Company Dedicated to Honest Service
            </h3>
            <p className="text-sm text-muted-text leading-relaxed mb-8">
              At Alum Creek Heating & Cooling LLC, we know that inviting an HVAC technician into your home requires trust. That's why we focus on high-quality craft and straightforward billing. Our clients aren't ticket numbers to us—they are neighbors, friends, and family.
            </p>

            {/* Core differentiators list */}
            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="bg-sand-warm text-forest-deep p-3 rounded-xl shrink-0 border border-sand-border/30">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-forest-charcoal">
                    Qualified Local Technicians
                  </h4>
                  <p className="text-xs text-muted-text mt-1">
                    Our staff undergoes training and certifications to handle both residential systems and light commercial units safely.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-sand-warm text-forest-deep p-3 rounded-xl shrink-0 border border-sand-border/30">
                  <Heart className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-forest-charcoal">
                    No High-Pressure Sales
                  </h4>
                  <p className="text-xs text-muted-text mt-1">
                    We repair whenever possible and guide you towards cost-efficient energy-saving upgrades only when necessary.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="bg-forest-deep hover:bg-forest-dark text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-all shadow-md"
              >
                Read Our Story
              </Link>
              <Link
                href="/contact"
                className="border border-forest-deep/20 text-forest-deep hover:bg-sand-warm font-bold text-xs px-6 py-3.5 rounded-xl transition-all"
              >
                Get In Touch
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
