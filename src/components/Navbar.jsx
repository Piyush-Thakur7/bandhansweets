import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Phone } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar({ cartCount, onCartClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-plum text-ivory py-2 shadow-lg border-b border-gold/40' 
        : 'bg-transparent text-ivory py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand Lockup */}
          <a href="#home" className="flex items-center space-x-3 group">
            <img 
              src={logoImg} 
              alt="Bandhan Sweets Logo" 
              className={`transition-all duration-300 rounded-full border border-gold/40 bg-white p-0.5 ${
                scrolled ? 'h-12 w-12' : 'h-14 w-14'
              }`}
            />
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-wide text-ivory group-hover:text-gold transition-colors duration-300 relative">
                Bandhan
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
              </span>
              <span className="text-[10px] sm:text-xs font-light tracking-widest text-gold-light">
                SWEETS & RESTAURANT
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-body text-sm font-medium hover:text-gold transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Action Buttons (Cart + Call + Mobile Menu) */}
          <div className="flex items-center space-x-4">
            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-ivory hover:text-gold transition-colors duration-300 focus:outline-none"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-coral text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Call Now Button */}
            <a
              href="tel:8439254979"
              className="hidden sm:flex items-center space-x-2 bg-coral hover:bg-coral-dark text-white px-5 py-2.5 rounded-full font-body text-sm font-semibold tracking-wide transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-ivory hover:text-gold transition-colors duration-300 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Drawer Content */}
      <div className={`fixed top-0 right-0 h-full w-72 bg-espresso-dark text-ivory z-50 shadow-2xl border-l border-gold/30 transform transition-transform duration-300 ease-in-out md:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex justify-between items-center px-6 py-5 border-b border-gold/20">
          <div className="flex items-center space-x-2">
            <img src={logoImg} alt="Logo" className="h-10 w-10 bg-white rounded-full p-0.5 border border-gold/40" />
            <span className="font-heading font-bold text-lg text-gold">Bandhan</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 text-ivory hover:text-gold transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex flex-col px-6 py-8 space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-body text-base font-medium hover:text-gold transition-colors py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:8439254979"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center space-x-2 bg-coral hover:bg-coral-dark text-white px-5 py-3 rounded-full font-body text-sm font-semibold tracking-wide shadow-md"
          >
            <Phone className="h-4 w-4" />
            <span>Call: 8439254979</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
