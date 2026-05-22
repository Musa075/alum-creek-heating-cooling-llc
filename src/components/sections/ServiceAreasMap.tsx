'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Compass, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const areas = [
  { name: 'Marengo', zip: '43334', href: '/service-areas/marengo-oh', primary: true },
  { name: 'Delaware', zip: '43015', href: '/service-areas/delaware-oh', primary: true },
  { name: 'Sunbury', zip: '43074', href: '/service-areas/sunbury-oh', primary: true },
  { name: 'Mount Gilead', zip: '43338', href: '/service-areas/mt-gilead-oh', primary: true },
  { name: 'Centerburg', zip: '43011', href: '/service-areas/centerburg-oh', primary: true },
  { name: 'Galena', zip: '43021', href: '/service-areas/galena-oh', primary: true },
  { name: 'Ashley', zip: '43003', href: '/contact', primary: false },
  { name: 'Cardington', zip: '43315', href: '/contact', primary: false },
  { name: 'Johnstown', zip: '43031', href: '/contact', primary: false },
  { name: 'Fulton', zip: '43321', href: '/contact', primary: false },
  { name: 'Chesterville', zip: '43317', href: '/contact', primary: false },
  { name: 'Sparta', zip: '43350', href: '/contact', primary: false }
];

export default function ServiceAreasMap() {
  return (
    <section className="py-20 bg-warm-gradient" id="service-areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="font-sans text-xs font-bold tracking-wider text-amber-gold uppercase mb-3">
              Where We Work
            </h2>
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-forest-charcoal leading-tight mb-6">
              Our Primary Heating & Cooling Service Areas
            </h3>
            <p className="text-sm text-muted-text leading-relaxed mb-6">
              Headquartered in Marengo, Ohio, Alum Creek Heating & Cooling LLC serves homeowners and light commercial properties across a 30-mile service radius. If you live in Morrow, Delaware, or Knox county, we are just a quick drive away.
            </p>
            <div className="bg-white border border-sand-border/50 rounded-2xl p-5 shadow-sm flex items-start gap-4">
              <div className="bg-amber-gold/10 text-amber-gold p-3 rounded-xl shrink-0">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-forest-charcoal mb-1">
                  Need dispatch outside these zones?
                </h4>
                <p className="text-xs text-muted-text">
                  Give our office a call at <strong className="text-forest-deep">(419) 253-9445</strong> to see if we can schedule a custom HVAC technician route to your home.
                </p>
              </div>
            </div>
          </div>

          {/* Right SEO City Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {areas.map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                  className={`bg-white border p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between ${
                    area.primary ? 'border-forest-deep/20 bg-sand-light' : 'border-sand-border/30'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="bg-forest-deep/5 text-forest-deep p-2 rounded-lg group-hover:bg-forest-deep group-hover:text-white transition-all duration-300">
                      <MapPin className="h-4 w-4" />
                    </div>
                    {area.primary && (
                      <span className="text-[8px] font-extrabold uppercase bg-amber-gold/20 text-amber-gold px-1.5 py-0.5 rounded-full tracking-wider border border-amber-gold/10">
                        SEO Page
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-forest-charcoal group-hover:text-forest-deep transition-colors">
                      {area.name}
                    </h4>
                    <p className="text-[10px] text-muted-text mt-0.5">Zip Code {area.zip}</p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-sand-border/20">
                    <Link
                      href={area.href}
                      className="text-[10px] font-bold text-forest-deep group-hover:text-amber-gold transition-colors flex items-center gap-1"
                    >
                      <span>Service Info</span>
                      <span>→</span>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
