import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'Heat Pump Services | Marengo, OH HVAC Experts',
  description: 'Learn about heat pump repairs and installations with Alum Creek Heating & Cooling LLC. Efficient electric heating and cooling systems since 2002.',
  path: '/services/heat-pump',
});

const content = {
  title: 'Heat Pump Services',
  subtitle: 'Reliable repair, preventative checkups, and high-efficiency heat pump installations.',
  keywords: ['heat pump service Ohio', 'heat pump repair Marengo', 'dual fuel heating systems', 'energy efficient cooling'],
  overview: `Heat pumps are highly efficient comfort systems that provide both heating in winter and cooling in summer. By transferring heat instead of generating it through combustion, heat pumps consume significantly less electricity than traditional electric baseboards or standard furnaces.

Alum Creek Heating & Cooling LLC has provided professional heat pump services across Marengo and central Ohio since 2002. Whether you need a simple refrigerant leak diagnostic or want to design a hybrid dual-fuel system combining a gas furnace with a heat pump, our NATE-certified crew has the technical experience to help.`,
  benefitsTitle: 'Why Choose a Heat Pump System?',
  benefits: [
    'Dual-purpose comfort (heating and cooling in one system)',
    'Exceptional energy savings compared to standard electric furnaces',
    'Perfect integration with existing ductwork or gas furnaces',
    'Quiet, steady airflow for consistent indoor comfort',
    'Qualifies for various federal tax credits and utility rebates',
    'Environmentally friendly operation with zero local combustion emissions'
  ],
  checklistTitle: 'Our Heat Pump Diagnostic Inspection Checklist',
  checklist: [
    'Reversing valve operations test',
    'Refrigerant charge evaluation',
    'Defrost board sensor checks',
    'Compressor amp draw measurement',
    'Supplementary auxiliary heat test',
    'Outdoor fan motor diagnostics',
    'Accumulator and dryer checks'
  ],
  faqs: [
    {
      question: 'How does a heat pump work in winter?',
      answer: 'Even in freezing temperatures, outdoor air contains heat energy. A heat pump absorbs this heat using refrigerant and compresses it to release warm air inside your home.'
    },
    {
      question: 'What is a dual-fuel or hybrid system?',
      answer: 'A hybrid system combines an electric heat pump with a gas furnace. The heat pump handles heating during moderate spring and fall temperatures, and the gas furnace automatically takes over when sub-zero winter temperatures arrive.'
    },
    {
      question: 'Do heat pumps require special maintenance?',
      answer: 'Yes, because heat pumps run year-round for both heating and cooling, they require bi-annual maintenance—once in the spring before cooling season and once in the fall before heating season.'
    }
  ]
};

export default function HeatPumpPage() {
  return <ServicePageTemplate {...content} />;
}
