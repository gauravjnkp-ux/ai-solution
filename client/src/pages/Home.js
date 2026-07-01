import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Solutions from '../components/Solutions';
import Feedback from '../components/Feedback';
import Articles from '../components/Articles';
import Gallery from '../components/Gallery';
import Events from '../components/Events';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';

function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Solutions />
      <Feedback />
      <Articles />
      <Gallery />
      <Events />
      <Testimonials />
      <ContactForm />
    </main>
  );
}

export default Home;