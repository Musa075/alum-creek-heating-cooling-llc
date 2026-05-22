import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServiceAreaPageTemplate from '@/components/layout/ServiceAreaPageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Services Sunbury, OH | Heating & Cooling Repair',
  description: 'Alum Creek Heating & Cooling LLC provides honest, high-efficiency HVAC repair, AC installation, and geothermal services in Sunbury, OH since 2002.',
  path: '/service-areas/sunbury-oh',
});

const pageContent = {
  cityName: 'Sunbury',
  stateCode: 'OH',
  zipCodes: ['43074'],
  overview: `Looking for an honest, dependable heating and cooling contractor in Sunbury, Ohio? Alum Creek Heating & Cooling LLC is ready to serve. Helping homeowners in Delaware and Morrow counties since 2002, our family-owned business prides itself on prompt response times, transparent upfront pricing, and certified workmanship.

We handle everything from quick AC capacitor repairs and annual furnace safety checks to geothermal loop designs and whole-house humidification. Sunbury homes experience the full range of Ohio weather, from sub-zero winter temperatures to humid summer heatwaves. Our NATE-certified technicians are trained to optimize your current HVAC system for maximum performance, saving you money on monthly utility bills.`,
  faqs: [
    {
      question: 'What is your diagnostic process for Sunbury homeowners?',
      answer: 'We charge a flat, transparent diagnostic fee to dispatch a technician to your Sunbury address. The technician will perform a complete inspection to isolate the issue with your AC, furnace, or heat pump, explain the solution, and provide upfront pricing before any repairs begin.'
    },
    {
      question: 'Do you design and install geothermal heating and cooling in Sunbury?',
      answer: 'Yes! We are geothermal HVAC specialists. Sunbury soil conditions are well-suited for horizontal or vertical geothermal ground loops, which utilize the stable temperature of the earth to provide highly efficient heating and cooling.'
    },
    {
      question: 'How do I join your seasonal HVAC maintenance program?',
      answer: 'You can register online or speak with our technician during your next service call. Our preventative maintenance club includes annual furnace and AC checkups, priority diagnostic scheduling, and discount rates on parts.'
    }
  ]
};

export default function SunburyPage() {
  return <ServiceAreaPageTemplate {...pageContent} />;
}
