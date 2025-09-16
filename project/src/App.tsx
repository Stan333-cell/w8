import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import CTABlock from './components/CTABlock';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-geometric">
      <Header />
      <Hero />
      <TrustStrip />
      <Services />
      <Pricing />
      <Gallery />
      <CTABlock 
        id="cta-mid"
        headline="Ești pregătit să-ți transformi mașina?"
        buttonText="Programează-te"
      />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTABlock 
        id="cta-footer"
        headline="Ești pregătit să-ți transformi mașina?"
        buttonText="Programează-te"
      />
      <Footer />
    </div>
  );
}

export default App;