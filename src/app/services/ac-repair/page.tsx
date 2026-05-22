import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'AC Repair Marengo, OH | Air Conditioning Service',
  description: 'Need air conditioning repair in Marengo, OH or nearby areas? Alum Creek Heating & Cooling LLC provides fast, honest diagnostics and AC fixes since 2002.',
  path: '/services/ac-repair',
});

const content = {
  title: 'Air Conditioning Repair',
  subtitle: 'Fast, reliable diagnostic routes and AC repairs in Marengo, OH and surrounding central Ohio areas.',
  keywords: ['AC repair Marengo Ohio', 'air conditioning repair Marengo OH', 'cooling service Morrow County', 'HVAC contractor Ohio'],
  overview: `Is your home's air conditioner blowing warm air, making strange noises, or cycling on and off rapidly? During the hot Ohio summer months, a broken AC is more than an inconvenience—it can compromise your indoor safety.

Alum Creek Heating & Cooling LLC has been the trusted name for air conditioning repair in Marengo, OH since 2002. As a family-owned HVAC business, we prioritize honest assessments and upfront pricing. Our technicians arrive with stocked service trucks, allowing us to resolve most thermostat, electrical, capacitor, or fan issues during the initial visit.`,
  benefitsTitle: 'Signs Your AC System Needs Repairs',
  benefits: [
    'Blows warm or lukewarm air instead of cool air',
    'Thermostat is unresponsive or displays incorrect temperatures',
    'Unusual squealing, grinding, or banging noises',
    'Water pooling around the indoor air handler unit',
    'Rapid cycling (system turns on and off constantly)',
    'High summer electric bills with poor cooling outputs'
  ],
  checklistTitle: 'Our AC Repair Diagnostic Checklist',
  checklist: [
    'Refrigerant level measurements',
    'Compressor electrical diagnostics',
    'Capacitor & contactor inspection',
    'Fan motor amp draw testing',
    'Condensate drain line checks',
    'Thermostat signal validation',
    'Ductwork airflow inspection'
  ],
  faqs: [
    {
      question: 'How much does an AC diagnostic call cost?',
      answer: 'We charge a flat, honest diagnostic fee that covers our technician driving to your location and performing a full system checkout to identify the exact root cause of your AC issue.'
    },
    {
      question: 'How long does a typical AC repair take?',
      answer: 'Most standard repairs—such as swapping a dual run capacitor, replacing a fan motor, or clearing a condensate drain line—are completed in under an hour once the diagnostic is finished.'
    },
    {
      question: 'Should I repair or replace my air conditioner?',
      answer: 'If your AC is over 10-15 years old, uses discontinued R-22 refrigerant, and requires repairs exceeding 50% of the cost of a new system, we generally recommend considering a high-efficiency replacement to save on long-term utility bills.'
    }
  ]
};

export default function ACRepairPage() {
  return <ServicePageTemplate {...content} />;
}
