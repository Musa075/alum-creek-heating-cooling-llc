'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, X, Phone, Calendar, Hammer, ChevronDown,
  Flame, Sun, Thermometer, Wind, Compass, Droplet, Sparkles, ShieldAlert, Snowflake
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { defaultSEO } from '@/lib/seo';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Financing', href: '/financing' },
  { name: 'Maintenance', href: '/maintenance' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Contact', href: '/contact' },
];

const serviceCategories = [
  {
    title: 'Heating Services',
    items: [
      { name: 'Furnace Repair', href: '/services/furnace-repair', icon: Flame, desc: 'Quick diagnostics & heating restoration' },
      { name: 'Furnace Installation', href: '/services/furnace-installation', icon: Wind, desc: 'High-efficiency furnace setups' },
      { name: 'Heat Pump Services', href: '/services/heat-pump', icon: Snowflake, desc: 'Year-round energy-saving electric HVAC' }
    ]
  },
  {
    title: 'Cooling Services',
    items: [
      { name: 'AC Repair', href: '/services/ac-repair', icon: Sun, desc: 'Troubleshooting leaks & compressor faults' },
      { name: 'AC Installation', href: '/services/ac-installation', icon: Thermometer, desc: 'Quiet, premium cooling installations' },
      { name: 'Ductless Mini Splits', href: '/services/ductless', icon: Droplet, desc: 'Zoned heating & cooling without ducts' }
    ]
  },
  {
    title: 'Specialty & Safety',
    items: [
      { name: 'Geothermal HVAC', href: '/services/geothermal', icon: Compass, desc: 'Eco-friendly ground-source heat pumps' },
      { name: 'Indoor Air Quality', href: '/services/indoor-air-quality', icon: Sparkles, desc: 'Advanced filtration, UV & air scrubbers' },
      { name: 'Emergency Service', href: '/services/emergency-repair', icon: ShieldAlert, desc: '24/7 urgent HVAC dispatcher' }
    ]
  }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-all duration-300',
          scrolled
            ? 'glass-card shadow-md py-3'
            : 'bg-forest-charcoal/90 border-b border-forest-deep/20 py-5 text-sand-light'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-amber-gold p-2 rounded-lg text-white group-hover:rotate-12 transition-transform duration-300">
                <Hammer className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span
                  className={cn(
                    'font-display font-bold text-lg tracking-tight leading-none transition-colors duration-300',
                    scrolled ? 'text-forest-deep' : 'text-sand-light'
                  )}
                >
                  Alum Creek
                </span>
                <span className="font-sans text-[11px] tracking-wider text-amber-gold font-semibold uppercase leading-none mt-1">
                  Heating & Cooling
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                if (item.name === 'Services') {
                  return (
                    <div
                      key={item.name}
                      className="relative py-2"
                      onMouseEnter={() => setIsDropdownOpen(true)}
                      onMouseLeave={() => setIsDropdownOpen(false)}
                    >
                      <button
                        className={cn(
                          'text-sm font-medium transition-colors flex items-center gap-1 cursor-pointer focus:outline-none py-1',
                          scrolled
                            ? isActive || isDropdownOpen
                              ? 'text-forest-deep font-semibold'
                              : 'text-muted-text hover:text-forest-deep'
                            : isActive || isDropdownOpen
                            ? 'text-amber-light font-semibold'
                            : 'text-sand-light/80 hover:text-sand-light'
                        )}
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", isDropdownOpen && "rotate-180")} />
                      </button>

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.98 }}
                            transition={{ duration: 0.15, ease: 'easeOut' }}
                            className={cn(
                              'absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[760px] rounded-3xl p-6 shadow-xl border z-50 grid grid-cols-3 gap-6',
                              scrolled
                                ? 'glass-card text-forest-charcoal border-sand-border/40'
                                : 'glass-card-dark text-sand-light border-forest-deep/30'
                            )}
                          >
                            {serviceCategories.map((category) => (
                              <div key={category.title} className="flex flex-col gap-3">
                                <h3 className={cn(
                                  "font-display font-extrabold text-[10px] uppercase tracking-wider mb-1",
                                  scrolled ? "text-forest-deep" : "text-amber-light"
                                )}>
                                  {category.title}
                                </h3>
                                <div className="flex flex-col gap-2">
                                  {category.items.map((svc) => {
                                    const SvcIcon = svc.icon;
                                    const isSvcActive = pathname === svc.href;
                                    return (
                                      <Link
                                        key={svc.name}
                                        href={svc.href}
                                        onClick={() => setIsDropdownOpen(false)}
                                        className={cn(
                                          "flex gap-3 items-start p-2 rounded-xl transition-all duration-200 hover:-translate-y-0.5",
                                          scrolled
                                            ? isSvcActive
                                              ? "bg-forest-deep/5 text-forest-deep font-semibold"
                                              : "hover:bg-sand-warm text-muted-text hover:text-forest-deep"
                                            : isSvcActive
                                            ? "bg-forest-deep/40 text-amber-gold font-semibold"
                                            : "hover:bg-forest-deep/20 text-sand-light/80 hover:text-white"
                                        )}
                                      >
                                        <div className={cn(
                                          "p-2 rounded-lg shrink-0 border",
                                          scrolled
                                            ? "bg-forest-deep/5 border-sand-border/30 text-forest-deep"
                                            : "bg-forest-charcoal/50 border-forest-deep/30 text-amber-gold"
                                        )}>
                                          <SvcIcon className="h-4 w-4" />
                                        </div>
                                        <div className="flex flex-col text-left leading-tight">
                                          <span className="text-xs font-bold">{svc.name}</span>
                                          <span className={cn(
                                            "text-[10px] leading-normal font-medium mt-0.5",
                                            scrolled ? "text-muted-text/80" : "text-sand-light/60"
                                          )}>
                                            {svc.desc}
                                          </span>
                                        </div>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                            {/* bottom banner */}
                            <div className={cn(
                              "col-span-3 pt-4 border-t flex justify-between items-center",
                              scrolled ? "border-sand-border/30" : "border-forest-deep/20"
                            )}>
                              <p className={cn(
                                "text-[10px] font-medium",
                                scrolled ? "text-muted-text" : "text-sand-light/60"
                              )}>
                                Need help choosing? View our service overview.
                              </p>
                              <Link
                                href="/services"
                                onClick={() => setIsDropdownOpen(false)}
                                className={cn(
                                  "text-xs font-bold flex items-center gap-1 hover:underline",
                                  scrolled ? "text-forest-deep animate-pulse" : "text-amber-light animate-pulse"
                                )}
                              >
                                View All Services &rarr;
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'text-sm font-medium transition-colors relative py-2',
                      scrolled
                        ? isActive
                          ? 'text-forest-deep font-semibold'
                          : 'text-muted-text hover:text-forest-deep'
                        : isActive
                        ? 'text-amber-light font-semibold'
                        : 'text-sand-light/80 hover:text-sand-light'
                    )}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className={cn(
                          'absolute bottom-0 left-0 w-full h-0.5 rounded-full',
                          scrolled ? 'bg-forest-deep' : 'bg-amber-light'
                        )}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
                className={cn(
                  'flex items-center gap-2 text-sm font-semibold transition-colors duration-300 px-4 py-2 rounded-full border',
                  scrolled
                    ? 'border-forest-deep/20 text-forest-deep hover:bg-forest-deep hover:text-white'
                    : 'border-sand-light/20 text-sand-light hover:bg-sand-light hover:text-forest-charcoal'
                )}
              >
                <Phone className="h-4 w-4 text-amber-gold animate-pulse" />
                <span>{defaultSEO.phone}</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center gap-2 bg-gold-gradient text-white hover:shadow-lg font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5"
              >
                <Calendar className="h-4 w-4" />
                <span>Request Service</span>
              </Link>
            </div>

            {/* Mobile hamburger trigger */}
            <div className="md:hidden flex items-center gap-3">
              <a
                href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
                className={cn(
                  'p-2 rounded-full border transition-colors',
                  scrolled
                    ? 'border-forest-deep/20 text-forest-deep hover:bg-forest-deep hover:text-white'
                    : 'border-sand-light/20 text-sand-light hover:bg-sand-light/10'
                )}
                aria-label="Call Alum Creek Heating"
              >
                <Phone className="h-4 w-4 text-amber-gold" />
              </a>
              <button
                onClick={() => {
                  setIsOpen(!isOpen);
                  if (isOpen) {
                    setMobileServicesOpen(false);
                  }
                }}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  scrolled
                    ? 'text-forest-deep hover:bg-sand-warm/55'
                    : 'text-sand-light hover:bg-sand-light/10'
                )}
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[60px] z-40 bg-forest-charcoal text-sand-light flex flex-col md:hidden p-6 gap-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-4 mt-4">
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                if (item.name === 'Services') {
                  const isSvcActive = pathname.startsWith('/services');
                  return (
                    <div key={item.name} className="flex flex-col">
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className={cn(
                          'text-lg font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-between w-full text-left cursor-pointer',
                          isSvcActive
                            ? 'bg-forest-deep/50 text-amber-gold font-bold'
                            : 'hover:bg-forest-deep/50 hover:text-white'
                        )}
                      >
                        <span>{item.name}</span>
                        <ChevronDown className={cn("h-5 w-5 transition-transform duration-200 text-sand-light/60", mobileServicesOpen && "rotate-180 text-amber-gold")} />
                      </button>
                      
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-6 pr-2 flex flex-col gap-2.5 mt-2 border-l-2 border-forest-deep ml-4"
                          >
                            <Link
                              href="/services"
                              onClick={() => {
                                setIsOpen(false);
                                setMobileServicesOpen(false);
                              }}
                              className={cn(
                                "text-sm font-semibold py-1.5 px-3 rounded-lg transition-colors flex items-center gap-2",
                                pathname === '/services'
                                  ? "bg-forest-deep text-amber-gold font-bold"
                                  : "text-sand-light/60 hover:text-white hover:bg-forest-deep/30"
                              )}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-gold animate-pulse" />
                              <span>All Services Overview</span>
                            </Link>

                            {serviceCategories.map((category) => (
                              <div key={category.title} className="flex flex-col gap-1.5 mt-1.5">
                                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-light/70 px-3">
                                  {category.title}
                                </span>
                                {category.items.map((svc) => {
                                  const SvcIcon = svc.icon;
                                  const isSubActive = pathname === svc.href;
                                  return (
                                    <Link
                                      key={svc.name}
                                      href={svc.href}
                                      onClick={() => {
                                        setIsOpen(false);
                                        setMobileServicesOpen(false);
                                      }}
                                      className={cn(
                                        "text-xs font-medium py-1.5 px-3 rounded-lg transition-colors flex items-center gap-2.5",
                                        isSubActive
                                          ? "bg-forest-deep text-amber-gold font-bold"
                                          : "text-sand-light/80 hover:text-white hover:bg-forest-deep/20"
                                      )}
                                    >
                                      <SvcIcon className="h-4 w-4 text-amber-gold" />
                                      <span>{svc.name}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false);
                      setMobileServicesOpen(false);
                    }}
                    className={cn(
                      'text-lg font-medium py-2 px-4 rounded-lg transition-colors',
                      isActive
                        ? 'bg-forest-deep text-amber-gold font-bold'
                        : 'hover:bg-forest-deep/50 hover:text-white'
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-forest-deep/30 pt-6 flex flex-col gap-4 mt-auto">
              <a
                href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
                className="flex items-center justify-center gap-3 bg-forest-deep/50 hover:bg-forest-deep text-sand-light border border-forest-deep font-bold py-3.5 rounded-xl transition-all"
              >
                <Phone className="h-5 w-5 text-amber-gold" />
                <span>Call {defaultSEO.phone}</span>
              </a>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-3 bg-gold-gradient text-white font-bold py-3.5 rounded-xl shadow-lg transition-all hover:brightness-110"
              >
                <Calendar className="h-5 w-5" />
                <span>Request Service</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
