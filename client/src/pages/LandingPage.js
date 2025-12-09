import React from 'react';
import Navbar from '../components/Navbar';
import Projects from '../components/Projects';
import Clients from '../components/Clients';
import ContactForm from '../components/contactForm';
import Newsletter from '../components/Newsletter';

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      
      {/* Hero Section (Static Content) */}
      <div className="relative bg-cover bg-center h-96 text-white flex items-center justify-center" 
           style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80')" }}>
        <div className="absolute inset-0 bg-black opacity-50"></div> {/* Dark Overlay */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Consultation, Design, & Marketing</h1>
          <p className="text-xl mb-6">Not Your Average Realtor</p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded">
            Get a Quote
          </button>
        </div>
      </div>

      <div id="projects">
        <Projects />
      </div>

      <div id="clients">
        <Clients />
      </div>

      <div id="contact">
        <ContactForm />
      </div>

      <Newsletter />
    </div>
  );
};

export default LandingPage;