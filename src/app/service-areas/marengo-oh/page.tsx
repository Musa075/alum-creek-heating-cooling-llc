import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServiceAreaPageTemplate from '@/components/layout/ServiceAreaPageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Services Marengo, OH | Heating & Cooling Repair',
  description: 'Alum Creek Heating & Cooling LLC is headquartered in Marengo, OH. Since 2002, we have provided honest furnace repair, AC maintenance, and geothermal installations.',
  path: '/service-areas/marengo-oh',
});

const pageContent = {
  cityName: 'Marengo',
  stateCode: 'OH',
  zipCodes: ['43334'],
  overview: `Alum Creek Heating & Cooling LLC is proud to serve our home base of Marengo, Ohio since 2002. Located centrally in Morrow County, we can dispatch our NATE-certified technicians to your door in minutes. Whether you live near the I-71 interchange, along Route 61, or out in the surrounding rural fields of Marengo, we are your immediate heating and cooling source.

As a family-owned HVAC business, we emphasize honest service, transparent flat-rate diagnostics, and durable solutions. We provide comprehensive repair services for air conditioners, gas and electric furnaces, geothermal loops, and ductless mini-splits.`,
  faqs: [
    {
      question: 'Where is Alum Creek Heating & Cooling located in Marengo?',
      answer: 'Our main office is located at 1374 State Rte 61, Marengo, OH 43334. Because our headquarters are right here in town, we offer extremely prompt service response times for our neighbors.'
    },
    {
      question: 'Do you provide emergency HVAC repairs in Marengo?',
      answer: 'Yes! We offer emergency dispatch services for Marengo homeowners. If your furnace shuts down during freezing winter weather or your AC fails during a heatwave, call us at (419) 253-9445.'
    },
    {
      question: 'How do I request a free equipment estimate in Marengo?',
      answer: 'You can call our office directly or fill out the sidebar booking form. We provide professional heat load calculations, code-compliant equipment recommendations, and transparent upfront pricing for new furnace or AC installations.'
    }
  ]
};

export default function MarengoPage() {
  return <ServiceAreaPageTemplate {...pageContent} />;
}
