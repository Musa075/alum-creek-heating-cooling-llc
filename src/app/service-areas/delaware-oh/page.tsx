import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServiceAreaPageTemplate from '@/components/layout/ServiceAreaPageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Delaware, OH | Heating & AC Repair Service',
  description: 'Need furnace repair or air conditioning installation in Delaware, OH? Alum Creek Heating & Cooling LLC provides honest, NATE-certified service since 2002.',
  path: '/service-areas/delaware-oh',
});

const pageContent = {
  cityName: 'Delaware',
  stateCode: 'OH',
  zipCodes: ['43015'],
  overview: `Need a reliable, family-owned HVAC contractor in Delaware, Ohio? Alum Creek Heating & Cooling LLC has been a trusted partner for Delaware homeowners since 2002. Located just a short drive west of our Marengo headquarters, our team provides fast, professional diagnostics, seasonal maintenance, and complete system replacements.

From historic downtown homes that require custom ductless mini-split systems to newer subdivisions needing high-efficiency gas furnaces and central air conditioners, we service all system configurations. We also specialize in geothermal HVAC systems, helping Delaware residents leverage clean, renewable energy and slash monthly utility costs.`,
  faqs: [
    {
      question: 'What HVAC services do you offer in Delaware, OH?',
      answer: 'We provide a complete line of residential and light commercial services: furnace repair and replacement, air conditioning service, heat pump diagnostics, ductless mini-splits, geothermal system installation, and indoor air quality solutions.'
    },
    {
      question: 'How quickly can a technician respond to a call in Delaware?',
      answer: 'Since Delaware is in our primary service area, we can dispatch technicians quickly. We organize our diagnostic routes daily to ensure homeowners get same-day or next-day service, with emergency priority dispatch for urgent HVAC failures.'
    },
    {
      question: 'Do you offer financing options for Delaware homeowners?',
      answer: 'Yes! We partner with premier lenders to offer flexible financing options, allowing you to pay over time with convenient monthly payments for new HVAC installations or major system repairs.'
    }
  ]
};

export default function DelawarePage() {
  return <ServiceAreaPageTemplate {...pageContent} />;
}
