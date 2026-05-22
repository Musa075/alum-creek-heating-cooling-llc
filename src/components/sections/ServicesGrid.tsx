'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Flame, 
  Wind, 
  Thermometer, 
  Droplet, 
  Sparkles, 
  HeartHandshake, 
  ShieldAlert, 
  Compass, 
  ArrowRight,
  Sun
} from 'lucide-react';

const services = [
  {
    icon: Flame,
    title: 'Furnace Repair',
    desc: 'Affordable, prompt heating repair to keep your home safe and warm during freezing winter months.',
    href: '/services/furnace-repair',
    badge: 'Fast Response'
  },
  {
    icon: Sun,
    title: 'AC Repair',
    desc: 'Expert troubleshooting and air conditioning repairs for central systems and heat pumps.',
    href: '/services/ac-repair',
    badge: 'Emergency Services'
  },
  {
    icon: Thermometer,
    title: 'AC Installation',
    desc: 'Energy-efficient air conditioning replacement to reduce utility costs and improve home cooling.',
    href: '/services/ac-installation',
  },
  {
    icon: Wind,
    title: 'Furnace Installation',
    desc: 'High-performance gas, electric, and oil heating system installations tailored to your floor plan.',
    href: '/services/furnace-installation',
  },
  {
    icon: Compass,
    title: 'Geothermal HVAC',
    desc: 'Eco-friendly and sustainable geothermal heating and cooling systems for long-term savings.',
    href: '/services/geothermal',
    badge: 'Tax Credits'
  },
  {
    icon: Droplet,
    title: 'Ductless Mini Splits',
    desc: 'Targeted single or multi-zone ductless systems perfect for additions, garages, or older houses.',
    href: '/services/ductless',
  },
  {
    icon: Sparkles,
    title: 'Indoor Air Quality',
    desc: 'Advanced air scrubbers, UV purifiers, and humidifiers to filter dust, mold spores, and allergens.',
    href: '/services/indoor-air-quality',
  },
  {
    icon: HeartHandshake,
    title: 'HVAC Maintenance',
    desc: 'Preventative tune-ups, filter swaps, and inspections to prevent system breakdowns.',
    href: '/maintenance',
    badge: 'Popular'
  },
  {
    icon: ShieldAlert,
    title: 'Emergency HVAC Repair',
    desc: '24/7 on-call emergency dispatch for cooling and heating system failures.',
    href: '/services/emergency-repair',
    badge: '24/7 Support'
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-warm-gradient" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
            What We Do
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-forest-charcoal leading-tight">
            Comprehensive Heating & Cooling Solutions
          </p>
          <div className="h-1 w-12 bg-amber-gold mx-auto mt-4 rounded-full" />
          <p className="text-sm text-muted-text mt-4 leading-relaxed">
            From basic preventative upkeep to complete comfort system replacements, our licensed technicians handle all residential and light commercial HVAC demands.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, index) => {
            const IconComp = svc.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-white border border-sand-border/40 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Badge */}
                  {svc.badge && (
                    <span className="absolute top-4 right-4 bg-forest-deep/5 text-forest-deep text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border border-forest-deep/10">
                      {svc.badge}
                    </span>
                  )}

                  {/* Icon */}
                  <div className="bg-forest-deep/5 text-forest-deep p-4 rounded-xl w-fit group-hover:bg-forest-deep group-hover:text-white transition-colors duration-300 mb-6">
                    <IconComp className="h-6 w-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-lg text-forest-charcoal mb-3 group-hover:text-forest-deep transition-colors duration-300">
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-muted-text leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                {/* Learn More Button */}
                <Link
                  href={svc.href}
                  className="flex items-center gap-1.5 text-xs font-bold text-forest-deep hover:text-amber-gold transition-colors group-hover:translate-x-1 duration-200 mt-auto w-fit"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
