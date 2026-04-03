/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TrustSection from './components/TrustSection';
import IRDARegistration from './components/IRDARegistration';
import FraudProtection from './components/FraudProtection';
import Career from './components/Career';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppIcon from './components/WhatsAppIcon';
import WelcomePopup from './components/WelcomePopup';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 scroll-smooth">
      <WelcomePopup />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <TrustSection />
        <IRDARegistration />
        <FraudProtection />
        <Career />
        <Contact />
      </main>
      <Footer />
      <WhatsAppIcon />
    </div>
  );
}
