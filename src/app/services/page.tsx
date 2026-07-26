import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesHero from '@/app/services/components/ServicesHero';
import ServiceDetail from '@/app/services/components/ServiceDetail';
import ServicesCta from '@/app/services/components/ServicesCta';

export default function ServicesPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <ServicesHero />
      <ServiceDetail />
      <ServicesCta />
      <Footer />
    </main>
  );
}