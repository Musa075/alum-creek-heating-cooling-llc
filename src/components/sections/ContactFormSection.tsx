'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { defaultSEO } from '@/lib/seo';
import { motion } from 'framer-motion';

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'repair',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!formData.name.trim()) return setError('Full Name is required');
    if (!formData.phone.trim()) return setError('Phone Number is required');
    if (!formData.email.trim()) return setError('Email Address is required');

    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'repair',
        message: '',
      });
    }, 1500);
  };

  return (
    <section className="py-20 bg-white" id="contact-form">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column - Contact Form */}
          <div className="lg:col-span-7 bg-sand-light border border-sand-border/50 p-8 rounded-3xl shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-forest-charcoal mb-2">
                Schedule HVAC Service
              </h3>
              <p className="text-xs text-muted-text mb-6">
                Fill out the request form below, and our office staff will reach out to confirm your appointment window.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-forest-deep/5 border border-forest-deep/20 rounded-2xl p-8 text-center flex flex-col items-center justify-center my-6"
                >
                  <CheckCircle2 className="h-12 w-12 text-emerald-trust mb-4 animate-bounce" />
                  <h4 className="font-display font-bold text-lg text-forest-charcoal">
                    Request Received Successfully!
                  </h4>
                  <p className="text-xs text-muted-text max-w-sm mt-2 leading-relaxed">
                    Thank you for contacting Alum Creek. One of our dispatch coordinates will call you shortly to confirm your service date.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs font-bold text-forest-deep hover:underline"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-50 text-red-700 text-xs font-semibold p-3 rounded-lg border border-red-100 flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-[11px] font-bold text-forest-charcoal uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full text-sm p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep focus:ring-1 focus:ring-forest-deep"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-[11px] font-bold text-forest-charcoal uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full text-sm p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep focus:ring-1 focus:ring-forest-deep"
                        placeholder="(555) 555-5555"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-bold text-forest-charcoal uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full text-sm p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep focus:ring-1 focus:ring-forest-deep"
                      placeholder="johndoe@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-[11px] font-bold text-forest-charcoal uppercase tracking-wider mb-1.5">
                      Service Required
                    </label>
                    <select
                      name="service"
                      id="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full text-sm p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep focus:ring-1 focus:ring-forest-deep"
                    >
                      <option value="repair">HVAC Diagnostic & Repair</option>
                      <option value="ac-install">AC Installation & Estimate</option>
                      <option value="furnace-install">Furnace Replacement Estimate</option>
                      <option value="maintenance">Preventative Upkeep tune-up</option>
                      <option value="ductless">Ductless Mini Split service</option>
                      <option value="geothermal">Geothermal System layout</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[11px] font-bold text-forest-charcoal uppercase tracking-wider mb-1.5">
                      Provide details (system model, symptoms, etc.)
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full text-sm p-3 bg-white border border-sand-border rounded-xl focus:outline-none focus:border-forest-deep focus:ring-1 focus:ring-forest-deep resize-none"
                      placeholder="My furnace is turning on but only blowing cold air..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-gold-gradient hover:brightness-110 disabled:opacity-70 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md mt-6"
                  >
                    {loading ? (
                      <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5" />
                        <span>Submit Appointment Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column - Map & Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Info Block */}
            <div className="bg-forest-gradient text-sand-light p-6 rounded-3xl border border-forest-deep/30 shadow-md">
              <h4 className="font-display font-bold text-lg mb-4 text-gradient-gold">
                Alum Creek Headquarters
              </h4>
              <div className="space-y-4">
                <a
                  href={`tel:${defaultSEO.phone.replace(/\D/g, '')}`}
                  className="flex items-start gap-3 hover:text-amber-light transition-colors"
                >
                  <Phone className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold">Call Our Dispatch Office</p>
                    <p className="text-sm font-semibold">{defaultSEO.phone}</p>
                    <p className="text-[10px] text-sand-light/60 mt-0.5">24/7 Emergency Support Available</p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold">Physical Address</p>
                    <p className="text-sm font-semibold">{defaultSEO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-amber-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold">Office Hours</p>
                    <p className="text-sm font-semibold">Monday - Friday: 8:00 AM - 5:00 PM</p>
                    <p className="text-xs font-medium text-amber-light/95 mt-1">Weekend: Emergency HVAC Dispatch Only</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="flex-1 min-h-[250px] relative rounded-3xl overflow-hidden border border-sand-border/50 shadow-sm">
              <iframe
                title="Alum Creek Heating & Cooling Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.3752594611425!2d-82.8105058!3d40.4009033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883857ab349eead9%3A0x6e2c31e21b714b7e!2s1374%20State%20Rte%2061%2C%20Marengo%2C%20OH%2043334!5e0!3m2!1sen!2sus!4v1716301234567!5m2!1sen!2sus"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
