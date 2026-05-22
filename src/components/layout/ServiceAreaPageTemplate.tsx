'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  MapPin, ShieldCheck, Phone, Check, ChevronDown, 
  HelpCircle, Send, CheckCircle2, ShieldAlert,
  Flame, Wind, Snowflake, Thermometer, ArrowRight
} from 'lucide-react';
import { defaultSEO } from '@/lib/seo';
import { getFAQSchema } from '@/lib/schema';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQ {
  question: string;
  answer: string;
}

interface ServiceAreaTemplateProps {
  cityName: string;
  stateCode: string;
  zipCodes: string[];
  overview: string;
  faqs: FAQ[];
}

const localServices = [
  {
    title: 'Heating Services',
    icon: Flame,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    description: 'Keep your home cozy all winter with professional furnace diagnostic checkups, heating repairs, and energy-efficient installations.',
    links: [
      { name: 'Furnace Repair', href: '/services/furnace-repair' },
      { name: 'Furnace Installation', href: '/services/furnace-installation' },
    ]
  },
  {
    title: 'Cooling Services',
    icon: Snowflake,
    color: 'text-sky-600',
    bg: 'bg-sky-50',
    description: 'Stay refreshingly cool during hot Ohio summers. We offer immediate AC repair diagnostics, premium replacements, and tuneups.',
    links: [
      { name: 'AC Repair', href: '/services/ac-repair' },
      { name: 'AC Installation', href: '/services/ac-installation' },
    ]
  },
  {
    title: 'Modern HVAC Systems',
    icon: Thermometer,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    description: 'Save on monthly energy bills with modern heat pumps, ductless mini-splits, and high-efficiency geothermal systems.',
    links: [
      { name: 'Heat Pump Services', href: '/services/heat-pump' },
      { name: 'Ductless Mini Splits', href: '/services/ductless' },
      { name: 'Geothermal HVAC', href: '/services/geothermal' },
    ]
  },
  {
    title: 'Air Quality & Safety',
    icon: Wind,
    color: 'text-teal-600',
    bg: 'bg-teal-50',
    description: 'Ensure a healthy environment for your family with humidifiers, advanced air filtration, and indoor air purification systems.',
    links: [
      { name: 'Indoor Air Quality', href: '/services/indoor-air-quality' },
      { name: 'Emergency HVAC Repair', href: '/services/emergency-repair' },
    ]
  }
];

export default function ServiceAreaPageTemplate({
  cityName,
  stateCode = 'OH',
  zipCodes,
  overview,
  faqs,
}: ServiceAreaTemplateProps) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) return setError('Full Name is required');
    if (!formData.phone.trim()) return setError('Phone Number is required');
    if (!formData.email.trim()) return setError('Email Address is required');

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 1200);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqSchema = getFAQSchema(faqs);

  return (
    <div className="pt-24 bg-warm-gradient">
      
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-forest-gradient py-20 text-sand-light text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
          style={{ backgroundImage: 'url("/images/heroes/service_areas_hero.png")' }}
        />
        <div className="absolute inset-0 bg-amber-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] bg-amber-gold/20 text-amber-light font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-amber-gold/10 inline-flex items-center gap-1.5 mb-4">
            <MapPin className="h-3 w-3" />
            Central Ohio Local Service Area
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Heating & Cooling Services in {cityName}, {stateCode}
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            Professional HVAC repair, maintenance, and system installation. Serving zip code{zipCodes.length > 1 ? 's' : ''} {zipCodes.join(', ')} with honest local service since 2002.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* City Overview */}
              <div>
                <h2 className="font-display text-2xl font-extrabold text-forest-charcoal mb-4">
                  Trusted HVAC Contractor Serving {cityName} Homeowners
                </h2>
                <p className="text-sm text-muted-text leading-relaxed mb-6 whitespace-pre-line">
                  {overview}
                </p>
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-[10px] text-muted-text font-bold uppercase tracking-wider">Target Zip Codes:</span>
                  {zipCodes.map((zip, idx) => (
                    <span key={idx} className="bg-sand-warm text-forest-charcoal text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-sand-border/30">
                      {zip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Local Services Offered */}
              <div>
                <h3 className="font-display text-xl font-extrabold text-forest-charcoal mb-6">
                  Complete HVAC Services We Provide in {cityName}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {localServices.map((service, idx) => {
                    const IconComponent = service.icon;
                    return (
                      <div key={idx} className="border border-sand-border/40 bg-sand-light p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                        <div className={`p-3 rounded-2xl inline-block ${service.bg} ${service.color} mb-4`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <h4 className="font-display font-bold text-base text-forest-charcoal mb-2">
                          {service.title}
                        </h4>
                        <p className="text-xs text-muted-text leading-relaxed mb-4">
                          {service.description}
                        </p>
                        <div className="flex flex-col gap-2 border-t border-sand-border/20 pt-3">
                          {service.links.map((link, lidx) => (
                            <Link 
                              key={lidx} 
                              href={link.href} 
                              className="text-xs font-bold text-forest-deep hover:text-amber-gold flex items-center justify-between group"
                            >
                              <span>{link.name}</span>
                              <ArrowRight className="h-3 w-3 transform group-hover:translate-x-1 transition-transform" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Local Guarantee Card */}
              <div className="bg-forest-gradient text-sand-light p-8 rounded-3xl shadow-md relative overflow-hidden">
                <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-amber-gold/5 rounded-full pointer-events-none" />
                <div className="relative z-10">
                  <h3 className="font-display text-lg font-bold text-gradient-gold mb-3">
                    The Alum Creek Standard for {cityName} Residents
                  </h3>
                  <p className="text-xs text-sand-light/90 leading-relaxed mb-6">
                    Our team is based just down the road in Marengo. Because we live and work in the same neighborhoods we serve, we are dedicated to providing the highest standards of service, transparent upfront diagnostics, and long-term warranties. We treat our neighbors like family.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Check className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                      <span className="text-xs font-semibold">24-Hour Emergency Dispatch</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                      <span className="text-xs font-semibold">A+ BBB Rated Team</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                      <span className="text-xs font-semibold">100% Honest Assessments</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div>
                <h3 className="font-display text-xl font-extrabold text-forest-charcoal mb-6">
                  Frequently Asked Questions (FAQs) for {cityName} Residents
                </h3>
                <div className="space-y-4">
                  {faqs.map((faq, idx) => {
                    const isFaqOpen = openFaq === idx;
                    return (
                      <div 
                        key={idx} 
                        className="bg-white border border-sand-border/50 rounded-2xl overflow-hidden shadow-sm transition-all"
                      >
                        <button
                          onClick={() => toggleFaq(idx)}
                          className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm text-forest-charcoal hover:bg-sand-light transition-colors"
                        >
                          <span className="flex items-center gap-2">
                            <HelpCircle className="h-4.5 w-4.5 text-amber-gold shrink-0" />
                            <span>{faq.question}</span>
                          </span>
                          <ChevronDown className={`h-4.5 w-4.5 text-muted-text transition-transform duration-300 ${isFaqOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence initial={false}>
                          {isFaqOpen && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 pt-1 text-xs text-muted-text leading-relaxed border-t border-sand-border/20">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Sidebar Booking Form */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              
              {/* Trust Badge Grid */}
              <div className="bg-forest-gradient text-sand-light rounded-3xl p-6 shadow-md border border-forest-deep/20">
                <h4 className="font-display font-bold text-sm text-gradient-gold mb-3">
                  Local Service Credentials
                </h4>
                <ul className="space-y-3.5 text-xs text-sand-light/95 font-medium">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>NATE-Certified HVAC Technicians</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>BBB Accredited A+ Business Rating</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>Serving Central Ohio Since 2002</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>Fully Licensed & Insured in Ohio</span>
                  </li>
                </ul>
              </div>

              {/* Sidebar Form */}
              <div className="bg-sand-light border border-sand-border/50 rounded-3xl p-6 shadow-sm">
                <h4 className="font-display font-bold text-sm text-forest-charcoal mb-1">
                  Schedule service in {cityName}
                </h4>
                <p className="text-[10px] text-muted-text mb-4">Request a free estimate or system checkup today.</p>
                
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-forest-deep/5 border border-forest-deep/20 rounded-2xl p-6 text-center flex flex-col items-center justify-center"
                  >
                    <CheckCircle2 className="h-10 w-10 text-emerald-trust mb-3" />
                    <p className="font-display font-bold text-xs text-forest-charcoal">Request Sent!</p>
                    <p className="text-[10px] text-muted-text mt-1">We will call you shortly to confirm your booking.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-[10px] font-bold text-forest-deep hover:underline"
                    >
                      New Request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-3.5">
                    {error && (
                      <div className="bg-red-50 text-red-700 text-[10px] p-2 rounded-lg border border-red-100 flex items-center gap-2 font-semibold">
                        <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}
                    <div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="Full Name"
                        className="w-full text-xs p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        placeholder="Phone Number"
                        className="w-full text-xs p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="Email Address"
                        className="w-full text-xs p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep"
                      />
                    </div>
                    <div>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleFormChange}
                        placeholder={`Explain your heating or cooling request for ${cityName}...`}
                        className="w-full text-xs p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gold-gradient text-white hover:brightness-110 font-bold py-3 px-4 rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      {loading ? (
                        <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          <span>Request Estimate</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
                
                <div className="border-t border-sand-border/20 pt-4 mt-4 text-center">
                  <p className="text-[10px] text-muted-text">Need immediate emergency support?</p>
                  <a
                    href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
                    className="text-xs font-bold text-forest-deep hover:text-amber-gold mt-1 block flex items-center justify-center gap-1"
                  >
                    <Phone className="h-3.5 w-3.5 text-amber-gold shrink-0 animate-bounce" />
                    <span>Call {defaultSEO.phone}</span>
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
