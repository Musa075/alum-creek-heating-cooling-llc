import React from 'react';
import Link from 'next/link';
import { Hammer, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
import { defaultSEO } from '@/lib/seo';

const footerNavs = {
  company: [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Financing Options', href: '/financing' },
    { name: 'Maintenance Plans', href: '/maintenance' },
    { name: 'Contact Us', href: '/contact' },
  ],
  services: [
    { name: 'AC Repair', href: '/services/ac-repair' },
    { name: 'AC Installation', href: '/services/ac-installation' },
    { name: 'Furnace Repair', href: '/services/furnace-repair' },
    { name: 'Furnace Installation', href: '/services/furnace-installation' },
    { name: 'Heat Pumps', href: '/services/heat-pump' },
    { name: 'Ductless Mini Splits', href: '/services/ductless' },
    { name: 'Geothermal HVAC', href: '/services/geothermal' },
    { name: 'Indoor Air Quality', href: '/services/indoor-air-quality' },
    { name: 'Emergency HVAC Service', href: '/services/emergency-repair' },
  ],
  areas: [
    { name: 'Marengo, OH', href: '/service-areas/marengo-oh' },
    { name: 'Delaware, OH', href: '/service-areas/delaware-oh' },
    { name: 'Sunbury, OH', href: '/service-areas/sunbury-oh' },
    { name: 'Mount Gilead, OH', href: '/service-areas/mt-gilead-oh' },
    { name: 'Centerburg, OH', href: '/service-areas/centerburg-oh' },
    { name: 'Galena, OH', href: '/service-areas/galena-oh' },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-charcoal text-sand-light border-t border-forest-deep/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & About summary */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-amber-gold p-2 rounded-lg text-white">
                <Hammer className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg tracking-tight leading-none text-sand-light">
                  Alum Creek
                </span>
                <span className="font-sans text-[11px] tracking-wider text-amber-gold font-semibold uppercase leading-none mt-1">
                  Heating & Cooling
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-text/90 leading-relaxed mt-2">
              Honest service, reliable pricing, and long-term customer relationships. Serving Marengo, OH and surrounding areas with premium residential and commercial heating and cooling solutions since 2002.
            </p>
            <div className="flex items-center gap-2 bg-forest-deep/30 border border-forest-deep/50 p-3 rounded-xl mt-2 w-fit">
              <div className="flex text-amber-light">
                {'★'.repeat(5)}
              </div>
              <span className="text-xs font-semibold text-sand-light">
                4.2 Rating (48+ Reviews)
              </span>
            </div>
          </div>

          {/* Core Services Links */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-amber-light mb-4">
              HVAC Services
            </h3>
            <ul className="grid grid-cols-1 gap-2.5">
              {footerNavs.services.slice(0, 7).map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-text hover:text-sand-light transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Service Areas */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-amber-light mb-4">
              Service Areas
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 mb-6">
              {footerNavs.areas.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-text hover:text-sand-light transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-amber-light mb-3">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {footerNavs.company.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-xs text-muted-text hover:text-sand-light transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-sm font-bold tracking-wider uppercase text-amber-light mb-1">
              Contact Info
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
                className="flex items-start gap-3 text-sm text-muted-text hover:text-sand-light transition-colors duration-250"
              >
                <Phone className="h-5 w-5 text-amber-gold mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-sand-light">Call Main Line</p>
                  <p>{defaultSEO.phone}</p>
                </div>
              </a>
              <div className="flex items-start gap-3 text-sm text-muted-text">
                <MapPin className="h-5 w-5 text-amber-gold mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-sand-light">Office Location</p>
                  <p>{defaultSEO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-text">
                <Mail className="h-5 w-5 text-amber-gold mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-sand-light">General Email</p>
                  <p>office@alumcreekheating.com</p>
                </div>
              </div>
            </div>
            <div className="border-t border-forest-deep/20 pt-4 mt-2">
              <p className="text-[11px] text-muted-text leading-relaxed">
                Licensed & Insured Ohio HVAC Contractor | BBB Accredited A+ Rated | Established 2002
              </p>
            </div>
          </div>
        </div>

        {/* Local SEO Snippet and Copyright */}
        <div className="border-t border-forest-deep/20 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 max-w-2xl text-center md:text-left">
            <p className="text-[11px] text-muted-text/80 leading-relaxed">
              <strong>Local HVAC Coverage</strong>: Alum Creek Heating & Cooling LLC provides comprehensive residential furnace repair, emergency air conditioning repair, geothermal HVAC installation, ductless mini split systems, indoor air quality services, and maintenance contracts in Marengo (43334), Delaware (43015), Sunbury (43074), Mount Gilead (43338), Centerburg (43011), Galena (43021), Ashley (43003), Cardington (43315), and surrounding Morrow, Delaware, and Knox County Ohio communities.
            </p>
          </div>
          <div className="text-xs text-muted-text shrink-0 text-center md:text-right">
            <p>© {currentYear} Alum Creek Heating & Cooling LLC. All rights reserved.</p>
            <p className="text-[10px] text-muted-text/60 mt-1">Website designed with premium modern comfort systems.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
