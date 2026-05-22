import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'Furnace Installation & Replacement | Marengo, OH Heating',
  description: 'Looking to replace your old furnace? Alum Creek Heating & Cooling LLC provides premium gas and electric furnace installations in Marengo, OH since 2002.',
  path: '/services/furnace-installation',
});

const content = {
  title: 'Furnace Installation',
  subtitle: 'Upgrade to a high-efficiency heating system to reduce gas/electric utility bills and improve comfort.',
  keywords: ['furnace installation Marengo OH', 'new heating replacement', 'gas furnace install', 'electric furnace Ohio'],
  overview: `Is your home\'s heating system over 15 years old, constantly failing, or driving up your gas and electric bills? Investing in a modern, high-efficiency furnace is a smart way to ensure reliable heating while lowering your winter energy consumption.

At Alum Creek Heating & Cooling LLC, we specialize in gas and electric furnace replacements tailored to central Ohio homes. We manage the entire installation process, from initial sizing calculations and safety venting to permit management and system calibration. Every new heating unit is backed by parts warranties and our 1-year labor warranty.`,
  benefitsTitle: 'Advantages of Upgrading Your Heating System',
  benefits: [
    'Annual Fuel Utilization Efficiency (AFUE) up to 96-98%',
    'Significant reduction in winter heating bills',
    'Variable-speed blower motors for consistent, draft-free air',
    'Quiet burner ignition and operation cycles',
    'Modern safety controls and venting configurations',
    '10-year parts warranty for peace of mind'
  ],
  checklistTitle: 'Our Furnace Installation Standard Checklist',
  checklist: [
    'Sizing and load calculations',
    'Clear upfront layout proposals',
    'Venting pipe reconfiguration',
    'Gas line connection safety tests',
    'High-efficiency duct integration',
    'Combustion safety calibrations',
    'Thermostat performance tests'
  ],
  faqs: [
    {
      question: 'What does AFUE stand for?',
      answer: 'AFUE stands for Annual Fuel Utilization Efficiency. It represents the percentage of fuel converted directly into usable heat. For example, a 96% AFUE furnace converts 96% of gas into heat, venting only 4% as exhaust.'
    },
    {
      question: 'How do I know if I need a new furnace?',
      answer: 'Common signs include your system being over 15 years old, frequent repairs costing more than 50% of a new system, rising utility costs despite similar usage, or inconsistent heating across different rooms.'
    },
    {
      question: 'Can I swap my old gas furnace for an electric one?',
      answer: 'Yes. We install both gas and electric heating systems. Our technicians can assess your home\'s current gas lines and electrical panel capacity to help you decide on the best fit.'
    }
  ]
};

export default function FurnaceInstallationPage() {
  return <ServicePageTemplate {...content} />;
}
