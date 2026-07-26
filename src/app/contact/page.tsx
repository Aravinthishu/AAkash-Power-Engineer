import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactHero from '@/app/contact/components/ContactHero';
import ContactLayout from '@/app/contact/components/ContactLayout';

export default function ContactPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <ContactHero />
      <ContactLayout />
      <Footer />
    </main>
  );
}