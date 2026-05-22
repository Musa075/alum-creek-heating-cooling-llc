import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import Link from 'next/link';
import { 
  Flame, 
  Sun, 
  Wind, 
  Thermometer, 
  Droplet, 
  Sparkles, 
  ShieldAlert, 
  Compass, 
  HeartHandshake, 
  ArrowRight 
} from 'lucide-react';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Services in Marengo, OH | Alum Creek Heating & Cooling',
  description: 'View our HVAC services. From furnace repair and AC installation to geothermal systems and ductless mini splits, we keep central Ohio comfortable year-round.',
  path: '/services',
});

const serviceList = [
  {
    icon: Flame,
    title: 'Furnace Repair',
    desc: 'Quick diagnostics and cost-effective furnace repair for gas, electric, and oil heating systems.',
    href: '/services/furnace-repair',
    details: ['NATE certified techs', '24/7 emergency dispatch', 'Upfront diagnostic pricing', 'Thermostat configurations']
  },
  {
    icon: Sun,
    title: 'AC Repair',
    desc: 'Expert troubleshooting for refrigerant leaks, compressor failures, and electrical faults.',
    href: '/services/ac-repair',
    details: ['Refrigerant leak detection', 'Fan motor replacements', 'Capacitor swaps', 'System tune-ups']
  },
  {
    icon: Thermometer,
    title: 'AC Installation',
    desc: 'High-efficiency cooling systems designed for quiet, reliable, and energy-saving operations.',
    href: '/services/ac-installation',
    details: ['Free load calculations', 'Energy Star rated systems', 'Hassle-free permit management', '10-year parts warranty']
  },
  {
    icon: Wind,
    title: 'Furnace Installation',
    desc: 'Premium furnace replacements configured to optimize airflow and lower energy consumption.',
    href: '/services/furnace-installation',
    details: ['Gas line layout check', 'High-efficiency units', 'Custom duct integrations', '1-year labor guarantee']
  },
  {
    icon: Compass,
    title: 'Geothermal HVAC',
    desc: 'Utilize the stable ground temperatures of Ohio to heat and cool your home with geothermal heat pumps.',
    href: '/services/geothermal',
    details: ['Loop design and installation', 'Unmatched operational efficiency', 'Federal tax credit eligible', 'Low carbon footprint']
  },
  {
    icon: Droplet,
    title: 'Ductless Mini Splits',
    desc: 'Provide energy-efficient cooling and heating to individual rooms without the need for ductwork.',
    href: '/services/ductless',
    details: ['Multi-zone system layouts', 'Whisper-quiet operations', 'Ideal for historical home retrofits', 'Spot cooling and heating']
  },
  {
    icon: Sparkles,
    title: 'Indoor Air Quality',
    desc: 'Filter viruses, pollen, and dust using state-of-the-art filtration, scrubbers, and humidification.',
    href: '/services/indoor-air-quality',
    details: ['HEPA filtration systems', 'UV air sanitizers', 'Whole-house humidifiers', 'Air testing services']
  },
  {
    icon: ShieldAlert,
    title: 'Emergency HVAC Service',
    desc: '24/7 on-call dispatcher ready to deploy technicians to restore your home safety during extreme weather.',
    href: '/services/emergency-repair',
    details: ['Cold winter night dispatch', 'Mid-summer emergency cooling', 'Prompt arrival window', 'Clear pricing guidelines']
  }
];

export default function ServicesPage() {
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
            Our HVAC Services
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            Professional heating, air conditioning, air purification, and geothermal solutions. Tailored for residential comfort and light commercial applications.
          </p>
        </div>
      </section>

      {/* Services Grid with detailed lists */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceList.map((svc, index) => {
              const Icon = svc.icon;
              return (
                <div 
                  key={index}
                  className="bg-sand-light border border-sand-border/40 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-forest-deep/5 text-forest-deep p-3.5 rounded-xl border border-sand-border/30">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="font-display font-extrabold text-xl text-forest-charcoal">
                        {svc.title}
                      </h2>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-muted-text leading-relaxed mb-6">
                      {svc.desc}
                    </p>

                    {/* Features list */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                      {svc.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-[11px] text-muted-text font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-gold" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-sand-border/20 flex items-center justify-between mt-auto">
                    <Link
                      href={svc.href}
                      className="flex items-center gap-1 text-xs font-bold text-forest-deep hover:text-amber-gold transition-colors"
                    >
                      <span>Detailed Page Info</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="text-xs font-bold text-amber-gold hover:underline"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Maintenance membership teaser */}
      <section className="py-20 bg-warm-gradient border-t border-sand-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-forest-gradient rounded-3xl p-8 sm:p-12 text-sand-light shadow-lg max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-gold/5 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <div className="text-left max-w-lg">
                <span className="bg-amber-gold/20 text-amber-light text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-amber-gold/10 inline-flex items-center gap-1.5 mb-4">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  <span>Preventative Care Member Program</span>
                </span>
                <h3 className="font-display text-2xl font-bold mb-3 text-gradient-gold">
                  Protect Your Systems & Lower Utility Bills
                </h3>
                <p className="text-xs text-sand-light/80 leading-relaxed">
                  Join our maintenance club. Members receive priority diagnostic scheduling, seasonal heating and cooling checkups, parts discounts, and prolonged system lifespans.
                </p>
              </div>
              <Link
                href="/maintenance"
                className="bg-gold-gradient text-white hover:brightness-110 font-bold text-xs px-6 py-3.5 rounded-xl shadow-md transition-all shrink-0 w-full md:w-auto text-center"
              >
                View Maintenance Program
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
