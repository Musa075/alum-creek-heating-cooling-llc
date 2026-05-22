import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ContactFormSection from '@/components/sections/ContactFormSection';

export const metadata: Metadata = constructMetadata({
  title: 'Contact Alum Creek Heating & Cooling | Marengo, OH HVAC Office',
  description: 'Get in touch with Alum Creek Heating & Cooling LLC. Call (419) 253-9445 or request a service appointment online for prompt heating and cooling repairs.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="pt-24 bg-warm-gradient">
      
      {/* Header */}
      <section className="bg-forest-gradient py-20 text-sand-light text-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-20 mix-blend-overlay"
          style={{ backgroundImage: 'url("/images/heroes/general_hero.png")' }}
        />
        <div className="absolute inset-0 bg-amber-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Contact Our Dispatch Team
          </h1>
          <p className="text-sm sm:text-base text-sand-light/85 max-w-2xl mx-auto leading-relaxed">
            Need emergency furnace repairs, AC diagnostics, or a replacement estimate? Our local Marengo team is ready to help.
          </p>
        </div>
      </section>

      {/* Embedded form section */}
      <ContactFormSection />

    </div>
  );
}
