import React from 'react';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import ServicesGrid from '@/components/sections/ServicesGrid';
import AboutSummary from '@/components/sections/AboutSummary';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import EmergencyBanner from '@/components/sections/EmergencyBanner';
import TestimonialSlider from '@/components/sections/TestimonialSlider';
import ServiceAreasMap from '@/components/sections/ServiceAreasMap';
import FinancingSummary from '@/components/sections/FinancingSummary';
import ContactFormSection from '@/components/sections/ContactFormSection';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AboutSummary />
      <WhyChooseUs />
      <EmergencyBanner />
      <TestimonialSlider />
      <ServiceAreasMap />
      <FinancingSummary />
      <ContactFormSection />
    </>
  );
}
