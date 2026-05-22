import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServiceAreaPageTemplate from '@/components/layout/ServiceAreaPageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Services Mount Gilead, OH | Heating & AC Repair',
  description: 'Need furnace repair or AC installation in Mount Gilead, OH? Alum Creek Heating & Cooling LLC offers honest, reliable HVAC services since 2002.',
  path: '/service-areas/mt-gilead-oh',
});

const pageContent = {
  cityName: 'Mount Gilead',
  stateCode: 'OH',
  zipCodes: ['43338'],
  overview: `Need a local, family-owned HVAC technician in Mount Gilead, Ohio? Alum Creek Heating & Cooling LLC has been a staple of the Morrow County heating and cooling scene since 2002. Headquartered just a short drive south in Marengo, we are uniquely positioned to offer quick response times to Mount Gilead homes and light commercial properties.

Whether you reside in the historic village center or own a spacious rural property on the outskirts of Mt. Gilead, you can trust our NATE-certified technicians for honest advice. We specialize in furnace repairs, heat pump diagnostics, air conditioning installations, and indoor air quality services. We focus on fixing your equipment first rather than pushing high-pressure sales, but if it is time for a new unit, we offer top-tier high-efficiency options with excellent warranties.`,
  faqs: [
    {
      question: 'Do you provide furnace repairs during cold winter spells in Mount Gilead?',
      answer: 'Absolutely. We offer priority dispatching for emergency heating losses. If your furnace fails when temperatures drop, call us at (419) 253-9445 to get a technician scheduled immediately.'
    },
    {
      question: 'Are you licensed and insured to work in Mount Gilead?',
      answer: 'Yes, Alum Creek Heating & Cooling LLC is fully licensed, insured, and BBB accredited with an A+ rating. We strictly follow Ohio building codes and manufacturer specifications on every job.'
    },
    {
      question: 'What brands of heating and cooling equipment do you service?',
      answer: 'Our technicians are factory-trained to diagnose and repair all major brands of HVAC equipment, including Carrier, Trane, Lennox, Rheem, Goodman, Mitsubishi, and geothermal manufacturers.'
    }
  ]
};

export default function MountGileadPage() {
  return <ServiceAreaPageTemplate {...pageContent} />;
}
