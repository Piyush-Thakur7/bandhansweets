import React from 'react';
import { Phone, MapPin, Heart, MessageSquare } from 'lucide-react';
import logoImg from '../assets/logo.png';

const InstagramIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-espresso-dark text-ivory pt-16 pb-8 border-t border-gold/25 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/10">
          
          {/* Logo & Tagline (Columns: 4) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#home" className="flex items-center space-x-3 mb-4 group">
              <img 
                src={logoImg} 
                alt="Bandhan Logo" 
                className="h-14 w-14 bg-white rounded-full p-0.5 border border-gold/30 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="flex flex-col">
                <span className="font-heading text-2xl font-bold tracking-wide text-gold">Bandhan</span>
                <span className="text-[10px] font-body tracking-widest text-white/50">SWEETS & RESTAURANT</span>
              </div>
            </a>
            <p className="font-body text-xs text-ivory/70 leading-relaxed max-w-sm">
              Tradition served fresh in Sikandrabad. We craft premium pure ghee sweets and restaurant favorites designed to sweeten your celebrations and strengthen your bonds of love.
            </p>
            <div className="flex space-x-3 mt-6">
              <a 
                href="https://instagram.com/bandhansweetsofficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-gold hover:text-plum text-white p-3 rounded-full border border-gold/25 transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram Link"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-gold hover:text-plum text-white p-3 rounded-full border border-gold/25 transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook Link"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a 
                href="https://wa.me/918439254979" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-gold hover:text-plum text-white p-3 rounded-full border border-gold/25 transition-all duration-300 hover:-translate-y-1"
                aria-label="WhatsApp Link"
              >
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (Columns: 4) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <h3 className="font-heading text-lg font-bold text-gold mb-6 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 font-body text-xs text-center md:text-left">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="hover:text-gold transition-colors duration-300 block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (Columns: 4) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="font-heading text-lg font-bold text-gold mb-6 uppercase tracking-wider">
              Our Location
            </h3>
            <ul className="space-y-4 font-body text-xs text-ivory/80">
              <li className="flex items-start justify-center md:justify-start space-x-3">
                <MapPin className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed max-w-xs">
                  FM2X+9V9, Nagar Palika Rd, Sikandrabad, Uttar Pradesh 203205
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <Phone className="h-4 w-4 text-gold flex-shrink-0" />
                <a href="tel:8439254979" className="hover:text-gold transition-colors font-semibold">
                  +91 8439254979
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <InstagramIcon className="h-4 w-4 text-gold flex-shrink-0" />
                <a href="https://instagram.com/bandhansweetsofficial" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  @bandhansweetsofficial
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright info */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/45 font-body">
          <p>© 2026 Bandhan Sweets and Restaurant. All Rights Reserved.</p>
          <p className="flex items-center mt-2 sm:mt-0">
            Made with <Heart className="h-3 w-3 text-coral mx-1 fill-coral" /> in Sikandrabad
          </p>
        </div>

      </div>
    </footer>
  );
}
