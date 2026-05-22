import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'AC Installation & Replacement | Marengo, OH HVAC',
  description: 'Looking for a new central air conditioning system? Alum Creek Heating & Cooling LLC provides professional AC installations and load calculations since 2002.',
  path: '/services/ac-installation',
});

const content = {
  title: 'Air Conditioning Installation',
  subtitle: 'Energy-efficient cooling upgrades and system replacements configured for your Ohio home layout.',
  keywords: ['AC installation Marengo', 'AC replacement Marengo OH', 'new central air conditioning Ohio', 'home cooling system'],
  overview: `Is your cooling system struggling to keep your rooms cool, or are you facing constant repair bills on an old unit? Upgrading to a new, high-efficiency air conditioning system can lower your monthly energy consumption and deliver quiet comfort.

At Alum Creek Heating & Cooling LLC, we do not believe in one-size-fits-all installations. Our NATE-certified technicians perform manual heat load calculations, measuring your floor plan, windows, and insulation to size your new system perfectly. We offer premium cooling systems with standard factory warranties and our 1-year labor warranty.`,
  benefitsTitle: 'Benefits of a New High-Efficiency AC',
  benefits: [
    'Drastically lowered energy consumption (up to 20-30% savings)',
    'Whisper-quiet compressor and indoor blower operations',
    'Advanced dehumidification settings for muggy Ohio summers',
    'Environmentally compliant R-410A/R-454B refrigerant systems',
    '10-year parts warranty for complete peace of mind',
    'Compatibility with smart home WiFi thermostats'
  ],
  checklistTitle: 'Our Installation Project Steps',
  checklist: [
    'Home heat load evaluation',
    'Clear upfront installation estimates',
    'Old equipment removal & recycling',
    'Line set and electrical upgrades',
    'Condenser pad leveling & isolation',
    'System vacuum & charge testing',
    'Airflow balancing & calibration'
  ],
  faqs: [
    {
      question: 'How long does a new AC installation take?',
      answer: 'A standard residential condenser and coil replacement takes approximately 4 to 8 hours to complete. We strive to finish your install within a single day to minimize cooling downtime.'
    },
    {
      question: 'What is a SEER rating?',
      answer: 'SEER (Seasonal Energy Efficiency Ratio) measures the cooling efficiency of your AC unit. Higher SEER numbers represent greater energy efficiency and lower monthly electricity consumption.'
    },
    {
      question: 'Do you offer financing for installations?',
      answer: 'Yes, we offer flexible financing options subject to credit approval. This allows you to pay over time with low monthly payments for new HVAC equipment.'
    }
  ]
};

export default function ACInstallationPage() {
  return <ServicePageTemplate {...content} />;
}
