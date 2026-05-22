import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServiceAreaPageTemplate from '@/components/layout/ServiceAreaPageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'HVAC Services Centerburg, OH | Heating & Cooling Repair',
  description: 'Looking for a reliable HVAC contractor in Centerburg, OH? Alum Creek Heating & Cooling LLC provides honest furnace repair, AC install, and heat pump service.',
  path: '/service-areas/centerburg-oh',
});

const pageContent = {
  cityName: 'Centerburg',
  stateCode: 'OH',
  zipCodes: ['43011'],
  overview: `Need a trustworthy heating and cooling contractor in Centerburg, Ohio? Alum Creek Heating & Cooling LLC has been serving Centerburg and surrounding Knox County communities since 2002. Known as the geographic heart of Ohio, Centerburg demands an HVAC provider that is equally committed to the heart of the local community.

We are located just down the road in Marengo, allowing us to provide rapid-response dispatch to Centerburg homes. Whether your furnace breaks down on a freezing winter evening or your central AC stops cooling during a humid summer day, our team is ready to help. Our family-owned business specializes in honest diagnostics, customized ductless mini-split installations for historic properties, heat pump service, and whole-house indoor air filtration.`,
  faqs: [
    {
      question: 'Do you serve the village of Centerburg and the surrounding countryside?',
      answer: 'Yes, we service the entire Centerburg area, including the village proper, Hilliar Township, and adjacent rural Knox and Licking county borders (zip code 43011).'
    },
    {
      question: 'How can I schedule an AC checkup in Centerburg?',
      answer: 'You can use our online scheduling form or call us at (419) 253-9445. We recommend booking your cooling maintenance tune-up in early spring to prevent sudden summer breakdowns.'
    },
    {
      question: 'Do you recommend ductless mini-splits for historic Centerburg homes?',
      answer: 'Yes! Historic homes often lack the ductwork needed for traditional central air. Ductless mini-splits are a highly efficient, whisper-quiet, and non-invasive way to add zone heating and cooling to specific rooms without damaging historic plaster or framing.'
    }
  ]
};

export default function CenterburgPage() {
  return <ServiceAreaPageTemplate {...pageContent} />;
}
