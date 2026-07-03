import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Workflow from '../components/Workflow';
import Services from '../components/Services';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import ScrollProgress from '../components/ScrollProgress';
import CustomCursor from '../components/CustomCursor';

const Home = () => {
  return (
    <div className="bg-bg text-white min-h-screen" style={{fontFamily:'Inter'}}>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Workflow />
        <Services />
        <Skills />
        <Projects />
        <Stats />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Home;