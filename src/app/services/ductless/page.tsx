import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'Ductless Mini Splits Marengo, OH | Mini Split Installer',
  description: 'Learn about ductless mini split system repairs and installations with Alum Creek Heating & Cooling LLC. Efficient zoning systems in Marengo, OH.',
  path: '/services/ductless',
});

const content = {
  title: 'Ductless Mini Split Systems',
  subtitle: 'Zoned heating and cooling solutions without the need for extensive ductwork integrations.',
  keywords: ['ductless HVAC Marengo', 'mini split installation Ohio', 'single zone cooling', 'heating ductless system'],
  overview: `Do you have an addition, garage, historical home, or single room that is always too hot or cold? Traditional central systems require heavy ductwork that can be expensive to install and waste energy. Ductless mini split systems offer an elegant, energy-efficient solution by cooling or heating specific rooms directly.

Alum Creek Heating & Cooling LLC has designed and installed ductless heating and cooling systems across Marengo and central Ohio since 2002. Our crew helps you select the perfect zone configuration, positioning discrete indoor air handlers on walls or ceilings to deliver target comfort exactly where you need it.`,
  benefitsTitle: 'Advantages of Ductless Mini Splits',
  benefits: [
    'Zoned control (only heat or cool rooms in active use)',
    'Zero duct energy loss (saves up to 30% on operating costs)',
    'Whisper-quiet operations (quieter than standard fans)',
    'Easy, non-invasive installation (only requires a 3" wall opening)',
    'Sleek, low-profile wall or ceiling cassette designs',
    'Provides both supplemental heating and cooling capabilities'
  ],
  checklistTitle: 'Our Ductless Design and Installation Checklist',
  checklist: [
    'Room BTU load evaluations',
    'Indoor air handler location sizing',
    'Line set conduit piping layout',
    'Wall sleeve safety installations',
    'Condenser mounting bracket installs',
    'Nitrogen leak pressure tests',
    'Dedicated electrical line routing'
  ],
  faqs: [
    {
      question: 'How many indoor units can connect to one outdoor unit?',
      answer: 'Depending on the outdoor condenser model, a single multi-zone outdoor unit can support between 1 and 5 indoor air handlers, letting you set unique temperatures in each room.'
    },
    {
      question: 'Are ductless systems hard to clean or maintain?',
      answer: 'Not at all. Ductless systems contain simple, washable mesh air filters that you can slide out and rinse under a tap once a month to maintain peak airflow.'
    },
    {
      question: 'Can ductless systems handle sub-zero Ohio winters?',
      answer: 'Yes. Modern "hyper-heating" mini split systems are designed to operate efficiently even when outdoor temperatures drop as low as -15°F, making them reliable primary heat sources.'
    }
  ]
};

export default function DuctlessPage() {
  return <ServicePageTemplate {...content} />;
}
