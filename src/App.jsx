import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Stats from './sections/Stats';
import Menu from './sections/Menu';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import InstagramFeed from './sections/Instagram';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ivory text-espresso selection:bg-gold selection:text-plum">
      {/* Navbar navigation */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main>
        <Hero />
        <About />
        <Stats />
        <Menu />
        <Gallery />
        <Reviews />
        <InstagramFeed />
        <Contact />
      </main>

      {/* Footer information */}
      <Footer />
    </div>
  );
}
