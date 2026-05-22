import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'Emergency HVAC Repair Marengo, OH | 24/7 Heating & AC Repair',
  description: 'Need urgent heating or cooling repair in Marengo, OH? Alum Creek Heating & Cooling LLC provides fast, honest emergency HVAC repairs since 2002. Call (419) 253-9445.',
  path: '/services/emergency-repair',
});

const content = {
  title: 'Emergency HVAC Repair',
  subtitle: 'Rapid response heating and cooling emergency service in Marengo, OH and surrounding areas.',
  keywords: [
    'emergency HVAC repair Marengo',
    '24/7 heating repair Ohio',
    'emergency AC service Marengo OH',
    'furnace breakdown Morrow County'
  ],
  overview: `When your heating or cooling system fails during extreme Ohio weather, you don't have time to wait. Whether it's a freezing winter night or a scorching summer afternoon, Alum Creek Heating & Cooling LLC provides rapid-response emergency HVAC repairs in Marengo, OH and the surrounding 30-mile radius.

Since 2002, our family-owned team has offered honest, reliable diagnostic services and quick fixes for broken furnaces, heat pumps, and air conditioners. We answer the phone when you need us most and dispatch qualified technicians equipped with standard diagnostic tools and parts to restore your home's comfort as quickly as possible.`,
  benefitsTitle: 'When to Call for Emergency HVAC Service',
  benefits: [
    'Complete system shutdown during sub-freezing winter weather',
    'AC failure during heatwaves with vulnerable family members',
    'Electrical sparks, burning odors, or loud grinding noises',
    'Refrigerant or gas leak signs near the furnace or AC unit',
    'Sudden carbon monoxide alarm activation (evacuate first!)',
    'Thermostat failure blocking essential temperature controls'
  ],
  checklistTitle: 'Our Emergency Diagnostics Protocol',
  checklist: [
    'Fast-track emergency dispatch queueing',
    'Critical system safety shutdown & electrical check',
    'Gas line pressure & fuel system safety diagnostics',
    'Thermostat call-for-heat or call-for-cool validation',
    'Compressor & fan capacitor testing',
    'Airflow, heat exchanger & blower wheel safety checks'
  ],
  faqs: [
    {
      question: 'What is considered an HVAC emergency?',
      answer: 'An HVAC emergency is any system breakdown that threatens household safety, health, or property. This includes complete heating failure in freezing temperatures, total AC failure during extreme heatwaves, electrical sparks, burning smells, or gas leak suspects.'
    },
    {
      question: 'Do you offer emergency service in Marengo and surrounding areas?',
      answer: 'Yes, Alum Creek Heating & Cooling LLC provides prompt emergency repairs. Call us directly at (419) 253-9445 to speak with our local team immediately.'
    },
    {
      question: 'How fast can a technician arrive at my home?',
      answer: 'We prioritize emergency service calls over standard calls. While weather conditions and peak demand seasons affect dispatch times, we work diligently to get a technician to your door in Marengo, Delaware, Sunbury, or Mt. Gilead as fast as possible.'
    }
  ]
};

export default function EmergencyRepairPage() {
  return <ServicePageTemplate {...content} />;
}
