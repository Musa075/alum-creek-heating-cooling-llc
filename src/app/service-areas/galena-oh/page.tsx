import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServiceAreaPageTemplate from '@/components/layout/ServiceAreaPageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Services Galena, OH | Heating & AC Repair',
  description: 'Need HVAC repair or central air conditioning service in Galena, OH? Alum Creek Heating & Cooling LLC offers professional, A+ BBB rated service since 2002.',
  path: '/service-areas/galena-oh',
});

const pageContent = {
  cityName: 'Galena',
  stateCode: 'OH',
  zipCodes: ['43021'],
  overview: `Looking for a reliable, family-owned heating and cooling company in Galena, Ohio? Alum Creek Heating & Cooling LLC has been providing premier HVAC services to Galena homeowners since 2002. Situated around the beautiful Hoover Reservoir and Alum Creek state park areas, Galena properties deserve efficient systems that respect our local natural beauty.

Our headquarters are located just north in Marengo, meaning our service trucks are always close by and ready to respond. Whether your air conditioner needs a quick capacitor replacement near the village square or you require a complete high-efficiency furnace upgrade in a lakeside subdivision, our NATE-certified technicians deliver premium service. We specialize in AC repair and installation, gas furnace replacements, geothermal loop designs, and advanced indoor air quality purification.`,
  faqs: [
    {
      question: 'What is your HVAC service coverage range around Galena, OH?',
      answer: 'We service the entire village of Galena, Berkshire Township, Genoa Township, and surrounding communities in Southern Delaware County (zip code 43021).'
    },
    {
      question: 'Why are my heating and cooling bills rising in Galena?',
      answer: 'Rising utility bills are typically caused by dirty air filters, low refrigerant charges, failing motors, or old systems operating past their peak efficiency. A seasonal tuneup or a high-efficiency equipment upgrade can significantly lower your monthly costs.'
    },
    {
      question: 'Do you offer preventative maintenance plans for Galena homes?',
      answer: 'Yes! Our preventative maintenance program includes spring AC checkups, fall furnace inspections, priority scheduling, and a discount on parts and repairs.'
    }
  ]
};

export default function GalenaPage() {
  return <ServiceAreaPageTemplate {...pageContent} />;
}
