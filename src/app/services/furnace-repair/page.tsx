import React from 'react';
import { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import ServicePageTemplate from '@/components/layout/ServicePageTemplate';

export const metadata: Metadata = constructMetadata({
  title: 'Furnace Repair Marengo, OH | Heating Diagnostic Service',
  description: 'Furnace blowing cold air or won\'t turn on? Alum Creek Heating & Cooling LLC provides honest, prompt furnace repair in Marengo, OH and surrounding areas.',
  path: '/services/furnace-repair',
});

const content = {
  title: 'Furnace Repair Services',
  subtitle: 'Keep your home safe and warm with our expert, local heating diagnostics in Marengo, OH.',
  keywords: ['furnace repair Marengo OH', 'heating repair Morrow County', 'furnace diagnostics', 'heating contractor'],
  overview: `When winter temperatures drop below freezing in central Ohio, a broken furnace is a direct threat to your comfort and plumbing system. You need a responsive, professional HVAC crew who can diagnose and resolve the issue quickly.

Alum Creek Heating & Cooling LLC has specialized in residential furnace repair since 2002. Our crew has experience diagnosing gas, electric, and oil heating systems. We prioritize honest repairs, replacing only the broken components and checking all carbon monoxide safety limits before we leave.`,
  benefitsTitle: 'Common Furnace Symptoms We Fix',
  benefits: [
    'Furnace turns on but blows cold or lukewarm air',
    'Frequent cycling (turning on and off rapidly)',
    'Pilot light issues or faulty electronic ignition systems',
    'Squealing, thumping, or loud humming blower motor noises',
    'Thermostat fails to communicate with the control board',
    'Yellow flame instead of a clean, blue burner flame'
  ],
  checklistTitle: 'Our Multi-Point Furnace Inspection',
  checklist: [
    'Heat exchanger crack analysis',
    'Flame sensor diagnostic & clean',
    'Igniter resistance testing',
    'Blower motor amp verification',
    'Limit control switch tests',
    'Flue gas vent checks',
    'Gas pressure calibrations'
  ],
  faqs: [
    {
      question: 'What is the danger of a cracked heat exchanger?',
      answer: 'A cracked heat exchanger can leak carbon monoxide gas into your home\'s duct system, which is a severe health hazard. We perform thorough visual and digital tests to ensure your heat exchanger is safe and structurally sound.'
    },
    {
      question: 'Do you offer emergency weekend furnace repair?',
      answer: 'Yes, Alum Creek provides on-call emergency heating repairs on weekends and freezing nights to ensure our customers are never left in dangerous cold.'
    },
    {
      question: 'Why is my furnace blowing cold air?',
      answer: 'This is commonly caused by a dirty flame sensor, a clogged air filter restricting airflow, a failed ignition switch, or a faulty limit control switch. We can diagnose the exact component failure quickly.'
    }
  ]
};

export default function FurnaceRepairPage() {
  return <ServicePageTemplate {...content} />;
}
