import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import Link from 'next/link';
import { MapPin, Phone, ShieldCheck, HelpCircle, Compass, ArrowRight } from 'lucide-react';
import ServiceAreasMap from '@/components/sections/ServiceAreasMap';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Service Areas | Marengo, Delaware, Sunbury, OH',
  description: 'Alum Creek Heating & Cooling LLC provides premier HVAC repair, maintenance, and installations across Marengo, Delaware, Sunbury, Mt. Gilead, OH, and beyond.',
  path: '/service-areas',
});

const primaryCities = [
  {
    name: 'Marengo, OH',
    zip: '43334',
    desc: 'Our headquarters. We offer swift, local HVAC diagnostics and installation routes for Marengo homes.',
    href: '/service-areas/marengo-oh',
  },
  {
    name: 'Delaware, OH',
    zip: '43015',
    desc: 'Professional AC repairs, furnace checkups, and geothermal installation services throughout Delaware.',
    href: '/service-areas/delaware-oh',
  },
  {
    name: 'Sunbury, OH',
    zip: '43074',
    desc: 'Reliable heating and cooling solutions, mini-split additions, and emergency repair dispatch in Sunbury.',
    href: '/service-areas/sunbury-oh',
  },
  {
    name: 'Mount Gilead, OH',
    zip: '43338',
    desc: 'Prompt residential furnace repair, heat pump maintenance, and indoor air quality upgrades.',
    href: '/service-areas/mt-gilead-oh',
  },
  {
    name: 'Centerburg, OH',
    zip: '43011',
    desc: 'Honest HVAC repair, ductless system retrofits, and preventative system inspections in Centerburg.',
    href: '/service-areas/centerburg-oh',
  },
  {
    name: 'Galena, OH',
    zip: '43021',
    desc: 'Expert central air conditioning installation, ductwork inspection, and furnace repairs in Galena.',
    href: '/service-areas/galena-oh',
  },
];

const secondaryLocations = [
  'Ashley', 'Cardington', 'Johnstown', 'Fulton', 'Chesterville', 'Sparta', 
  'Morrow County', 'Delaware County', 'Knox County'
];

export default function ServiceAreasPage() {
  return (
    <div className="pt-24 bg-warm-gradient">
      
      {/* Page Header Banner */}
      <section className="bg-forest-gradient py-16 text-sand-light text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
          style={{ backgroundImage: 'url("/images/heroes/service_areas_hero.png")' }}
        />
        <div className="absolute inset-0 bg-amber-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Our Central Ohio Service Areas
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            Headquartered in Marengo, Ohio, Alum Creek Heating & Cooling LLC provides honest, high-efficiency HVAC repair and installations across a 30-mile service radius.
          </p>
        </div>
      </section>

      {/* Main Service Area Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Introduction */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[10px] bg-amber-gold/20 text-amber-gold font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-amber-gold/10 inline-flex items-center gap-1.5 mb-3">
              <Compass className="h-3 w-3 animate-spin-slow" />
              Ohio Coverage Radius
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-forest-charcoal mb-4">
              Where We Provide HVAC Repair & Installation
            </h2>
            <p className="text-sm text-muted-text leading-relaxed">
              Since 2002, our local, family-owned business has been keeping homeowners in Morrow, Delaware, and Knox counties comfortable. Look below to find detailed HVAC service options and specific guides for your local community.
            </p>
          </div>

          {/* Primary Cities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {primaryCities.map((city, idx) => (
              <div 
                key={idx}
                className="bg-sand-light border border-sand-border/40 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-forest-deep text-white p-2.5 rounded-xl">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-forest-charcoal">
                        {city.name}
                      </h3>
                      <p className="text-[10px] text-muted-text">Zip Code {city.zip}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-text leading-relaxed mb-6">
                    {city.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-sand-border/20 flex items-center justify-between">
                  <Link
                    href={city.href}
                    className="text-xs font-bold text-forest-deep hover:text-amber-gold flex items-center gap-1 group"
                  >
                    <span>Local Guides</span>
                    <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-semibold text-muted-text hover:text-forest-deep"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Map Section Callout */}
          <div className="border border-sand-border/40 bg-sand-light rounded-3xl p-8 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 mb-16">
            <div className="max-w-xl">
              <h3 className="font-display font-bold text-lg text-forest-charcoal mb-2">
                Don't See Your Location Listed?
              </h3>
              <p className="text-xs text-muted-text leading-relaxed">
                Our primary response routes cover Marengo and the surrounding 30-mile radius, but we frequently dispatch service technicians to adjacent rural properties and towns across central Ohio. Contact our office to check availability.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
              <a
                href="tel:4192539445"
                className="bg-gold-gradient text-white hover:brightness-110 font-bold text-xs py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Phone className="h-4 w-4" />
                <span>Call (419) 253-9445</span>
              </a>
              <Link
                href="/contact"
                className="bg-white hover:bg-sand-warm text-forest-deep border border-sand-border font-bold text-xs py-3.5 px-6 rounded-xl shadow-sm transition-all text-center w-full sm:w-auto"
              >
                Send Request
              </Link>
            </div>
          </div>

          {/* Secondary coverage text list */}
          <div className="text-center bg-forest-gradient text-sand-light rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <h3 className="font-display font-bold text-lg text-gradient-gold mb-6 relative z-10">
              Also Proudly Serving Homes Across:
            </h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto relative z-10">
              {secondaryLocations.map((loc, idx) => (
                <span 
                  key={idx}
                  className="bg-white/10 border border-white/5 text-sand-light text-xs font-semibold px-4 py-2 rounded-full"
                >
                  {loc}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* General Service Areas Map Section Component */}
      <ServiceAreasMap />

    </div>
  );
}
