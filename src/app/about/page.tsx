import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutHero from '@/app/about/components/AboutHero';
import OurStory from '@/app/about/components/OurStory';
import OurValues from '@/app/about/components/OurValues';
import AboutEcosystem from '@/app/about/components/AboutEcosystem';
import AboutCta from '@/app/about/components/AboutCta';

export default function AboutPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <AboutHero />
      <OurStory />
      <OurValues />
      <AboutEcosystem />
      <AboutCta />
      <Footer />
    </main>
  );
}