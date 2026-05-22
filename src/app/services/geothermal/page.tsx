import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'Geothermal HVAC Systems | Ohio Ground Source Heating',
  description: 'Learn about geothermal heating and cooling installation with Alum Creek Heating & Cooling LLC. Efficient ground source heat pumps in Marengo, OH.',
  path: '/services/geothermal',
});

const content = {
  title: 'Geothermal HVAC Systems',
  subtitle: 'Tap into the earth\'s constant ground temperatures to heat and cool your home efficiently.',
  keywords: ['geothermal HVAC Ohio', 'geothermal installer Marengo', 'closed loop geothermal', 'ground source heat pump'],
  overview: `Looking for the absolute most energy-efficient, eco-friendly comfort system available? Geothermal systems (also known as ground-source heat pumps) utilize the stable temperatures buried four to six feet underground to heat your home in winter and cool it in summer.

Alum Creek Heating & Cooling LLC is one of the premier geothermal designers in Morrow and Delaware counties. Since 2002, we have designed closed-loop and open-loop geothermal systems that reduce household heating and cooling energy consumption by up to 70%. Best of all, geothermal systems qualify for significant federal tax credits.`,
  benefitsTitle: 'Advantages of Geothermal Heating & Cooling',
  benefits: [
    'Unmatched efficiency (returns $4 of heat for every $1 of electricity)',
    'Up to 70% reduction in heating and cooling energy bills',
    'Extraordinarily long lifespan (25+ years for heat pump, 50+ for loop)',
    'Environmentally friendly (zero combustion or fossil fuel usage)',
    'Qualifies for the 30% Federal Geothermal Tax Credit',
    'No outdoor noisy condenser cabinet exposed to weather elements'
  ],
  checklistTitle: 'Our Geothermal Sizing and Layout Steps',
  checklist: [
    'Soil thermal conductivity checks',
    'Vertical vs horizontal loop sizing',
    'Ground loop pipe heat calculations',
    'Indoor heat exchanger integration',
    'Antifreeze fluid pressure testing',
    'Flow center pump calibrations',
    'Desuperheater domestic hot water setup'
  ],
  faqs: [
    {
      question: 'How does a geothermal loop work?',
      answer: 'Water or antifreeze fluid circulates through underground pipes. In winter, the fluid absorbs heat from the 55°F ground and carries it to the indoor heat pump. In summer, the heat pump extracts heat from the house and deposits it back into the cool ground.'
    },
    {
      question: 'What is the difference between horizontal and vertical loops?',
      answer: 'Horizontal loops are installed in trenches 4-6 feet deep and require significant open land space. Vertical loops are installed in drilled boreholes 100-400 feet deep, making them ideal for smaller yards.'
    },
    {
      question: 'What tax credits are available for geothermal installations?',
      answer: 'Under current federal guidelines, homeowners can claim a 30% tax credit on the complete cost of a geothermal heat pump and ground loop installation, making it more affordable than ever.'
    }
  ]
};

export default function GeothermalPage() {
  return <ServicePageTemplate {...content} />;
}
