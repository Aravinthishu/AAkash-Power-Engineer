import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import StatsStrip from '@/app/components/StatsStrip';
import ProductsOverview from '@/app/components/ProductsOverview';
import ServicesSection from '@/app/components/ServicesSection';
import AboutSection from '@/app/components/AboutSection';
import BrandEcosystem from '@/app/components/BrandEcosystem';
import CtaBanner from '@/app/components/CtaBanner';
import ClientLogos from './components/ClientLogos';

export default function HomePage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <HeroSection />
      <StatsStrip />
      <ClientLogos />
      <ProductsOverview />
      <ServicesSection />
      <AboutSection />
      <BrandEcosystem />
      <CtaBanner />
      <Footer />
    </main>
  );
}