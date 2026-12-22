import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ArchitectureSection } from '../components/ArchitectureSection';
import { PricingSection } from '../components/PricingSection';
import { CalculatorSection } from '../components/CalculatorSection';
import { ManagementMigrationSection } from '../components/ManagementMigrationSection';
import { CapabilitiesTabsSection } from '../components/CapabilitiesTabsSection';
import { ComparisonSection } from '../components/ComparisonSection';
import { FaqSection } from '../components/FaqSection';
import { CtaBannerSection } from '../components/CtaBannerSection';
import { GetStartedFormSection } from '../components/GetStartedFormSection';
import { ClientsSection } from '../components/ClientsSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ArchitectureSection />
      <PricingSection />
      <CalculatorSection />
      <ManagementMigrationSection />
      <CapabilitiesTabsSection />
      <ComparisonSection />
      <FaqSection />
      <CtaBannerSection />
      <GetStartedFormSection />
      <ClientsSection />
    </>
  );
};
