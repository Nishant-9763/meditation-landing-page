import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { currentEvent } from './data/eventData';
import { eventSettings } from './data/eventData';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero eventData={currentEvent} />
      <About />
      <RegistrationForm />
      <Footer />
      <FloatingWhatsApp 
        phoneNumber={eventSettings.whatsappNumber}
        message="Hi! I'm interested in your meditation classes and would like more information."
      />
    </div>
  );
}

export default App;