'use client';

import React, { useState } from 'react';
import { ShieldCheck, Calendar, Phone, Check, ChevronDown, HelpCircle, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { defaultSEO } from '@/lib/seo';
import { getFAQSchema } from '@/lib/schema';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQ {
  question: string;
  answer: string;
}

interface ServiceTemplateProps {
  title: string;
  subtitle: string;
  keywords: string[];
  overview: string;
  benefitsTitle: string;
  benefits: string[];
  checklistTitle: string;
  checklist: string[];
  faqs: FAQ[];
}

export default function ServicePageTemplate({
  title,
  subtitle,
  keywords,
  overview,
  benefitsTitle,
  benefits,
  checklistTitle,
  checklist,
  faqs,
}: ServiceTemplateProps) {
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

  const getHeroImage = () => {
    const t = title.toLowerCase();
    if (
      t.includes('cooling') || 
      t.includes('ac ') || 
      t.includes('air conditioning') || 
      t.includes('ductless') || 
      t.includes('split') || 
      t.includes('heat pump')
    ) {
      return '/images/heroes/cooling_hero.png';
    }
    if (
      t.includes('heating') || 
      t.includes('furnace') || 
      t.includes('boiler') || 
      t.includes('heat')
    ) {
      return '/images/heroes/heating_hero.png';
    }
    if (
      t.includes('air quality') || 
      t.includes('geothermal') || 
      t.includes('emergency') || 
      t.includes('ventilation') || 
      t.includes('filter')
    ) {
      return '/images/heroes/specialty_hero.png';
    }
    return '/images/heroes/general_hero.png';
  };

  return (
    <div className="pt-24 bg-warm-gradient">
      
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Service Header Banner */}
      <section className="bg-forest-gradient py-16 text-sand-light text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
          style={{ backgroundImage: `url("${getHeroImage()}")` }}
        />
        <div className="absolute inset-0 bg-amber-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] bg-amber-gold/20 text-amber-light font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-amber-gold/10 inline-flex mb-4">
            Alum Creek Professional Services
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Layout Content Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Detailed Service Overview */}
              <div>
                <h2 className="font-display text-2xl font-extrabold text-forest-charcoal mb-4">
                  Professional Local HVAC Solutions
                </h2>
                <p className="text-sm text-muted-text leading-relaxed mb-6 whitespace-pre-line">
                  {overview}
                </p>
                
                {/* Keywords SEO tags */}
                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <span className="text-[10px] text-muted-text font-bold uppercase tracking-wider">Keywords:</span>
                  {keywords.map((kw, i) => (
                    <span key={i} className="bg-sand-warm text-forest-charcoal text-[9px] font-semibold px-2 py-0.5 rounded-full border border-sand-border/30">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Service Benefits Grid */}
              <div className="bg-sand-light border border-sand-border/40 p-6 sm:p-8 rounded-3xl shadow-sm">
                <h3 className="font-display text-lg font-bold text-forest-charcoal mb-6">
                  {benefitsTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <div className="bg-forest-deep text-white p-1 rounded-full shrink-0 mt-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                      <span className="text-xs text-muted-text font-medium leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inspection/Procedure Checklist */}
              <div>
                <h3 className="font-display text-lg font-bold text-forest-charcoal mb-6">
                  {checklistTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {checklist.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-sand-light p-4 rounded-xl border border-sand-border/30">
                      <span className="h-2 w-2 rounded-full bg-amber-gold shrink-0" />
                      <span className="text-xs text-forest-charcoal font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accordion FAQs */}
              <div>
                <h3 className="font-display text-lg font-bold text-forest-charcoal mb-6">
                  Frequently Asked Questions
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

            {/* Right Sticky Sidebar Form */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              
              {/* Trust Badge Grid */}
              <div className="bg-forest-gradient text-sand-light rounded-3xl p-6 shadow-md border border-forest-deep/20">
                <h4 className="font-display font-bold text-sm text-gradient-gold mb-3">
                  Local Crew Credentials
                </h4>
                <ul className="space-y-3.5 text-xs text-sand-light/95 font-medium">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>NATE-Certified HVAC Techs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>BBB Accredited A+ Business</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>20+ Years Local HVAC Experience</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-amber-gold shrink-0" />
                    <span>Licensed & Insured in Ohio</span>
                  </li>
                </ul>
              </div>

              {/* Sidebar Contact Booking Form */}
              <div className="bg-sand-light border border-sand-border/50 rounded-3xl p-6 shadow-sm">
                <h4 className="font-display font-bold text-sm text-forest-charcoal mb-1">
                  Schedule Free Estimate
                </h4>
                <p className="text-[10px] text-muted-text mb-4">Fill out the quick request form to schedule diagnostic route visit.</p>
                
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
                        placeholder="Details..."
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
