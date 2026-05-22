import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'Indoor Air Quality Solutions | Marengo, OH IAQ Experts',
  description: 'Breathe cleaner air in your Marengo, OH home. Alum Creek Heating & Cooling LLC installs air scrubbers, UV purifiers, and humidifiers since 2002.',
  path: '/services/indoor-air-quality',
});

const content = {
  title: 'Indoor Air Quality Solutions',
  subtitle: 'Advanced air scrubbers, UV light sterilizers, and whole-house humidifiers for healthier indoor environments.',
  keywords: ['indoor air quality Marengo', 'air scrubbers whole house', 'UV light air purifier', 'furnace humidifier Ohio'],
  overview: `Did you know that indoor air can be up to five times more polluted than outdoor air? Because modern homes are tightly sealed to save energy, dust mites, pet dander, mold spores, viruses, and chemical fumes get trapped inside, circulating through your duct system constantly.

Alum Creek Heating & Cooling LLC helps you reclaim your home health. Since 2002, we have installed whole-house indoor air quality (IAQ) filtration and purification systems. Rather than relying on simple room air purifiers, our systems integrate directly with your central air handler, sanitizing the air in every room.`,
  benefitsTitle: 'How We Improve Your Indoor Air',
  benefits: [
    'Removes up to 99% of dust, pollen, and airborne allergens',
    'Neutralizes viruses, mold spores, and bacteria using UV lights',
    'Eliminates cooking odors, pet smells, and VOC chemical vapors',
    'Balances indoor winter humidity levels to prevent dry skin and static',
    'Extends furnace blower motor life by keeping coils clean',
    'Helps provide relief for asthma and allergy sufferers'
  ],
  checklistTitle: 'Our Air Quality Products & Services',
  checklist: [
    'Whole-house HEPA filtration',
    'UV air purifier installations',
    'Whole-home bypass humidifiers',
    'Active carbon odor filters',
    'Fresh air ventilation intakes',
    'IAQ testing and diagnostics',
    'Ductwork sealing checkups'
  ],
  faqs: [
    {
      question: 'How do UV air sanitizers work?',
      answer: 'UV lights are installed inside your duct system or near the cooling coil. As air passes through, the intense ultraviolet light alters the DNA of micro-organisms (like viruses and mold spores), rendering them inactive and unable to replicate.'
    },
    {
      question: 'Why should I install a whole-house humidifier?',
      answer: 'Central Ohio winters are notoriously dry. Low humidity causes dry throat, itchy skin, static shock, and can even shrink hardwood floors and wood furnishings. A whole-house humidifier keeps humidity in the optimal 35-50% comfort range.'
    },
    {
      question: 'How often should I change my central furnace filter?',
      answer: 'Standard 1-inch filters should be changed every 30 to 90 days. Large 4-inch media filters only need replacement once or twice a year. If you have pets or allergy sufferers, we recommend changing them more frequently.'
    }
  ]
};

export default function IndoorAirQualityPage() {
  return <ServicePageTemplate {...content} />;
}
