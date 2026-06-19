import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Hero() {
  // Generate random particles for the festive sparkle effect
  const particles = Array.from({ length: 25 });

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-espresso pt-20"
    >
      {/* Premium Festive Radial Gradient Background (No external image to fail) */}
      <div 
        className="absolute inset-0 transition-all duration-700"
        style={{ 
          background: 'radial-gradient(circle at center, #7A2A48 0%, #3D1022 60%, #1A050D 100%)',
        }}
      />
      
      {/* Decorative Repeating Gold Star/Rakhi Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z' fill='%23C8943B' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-black/40" />

      {/* Subtle Floating Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((_, i) => {
          const size = Math.random() * 6 + 2;
          const delay = Math.random() * 10;
          const duration = Math.random() * 15 + 10;
          const left = Math.random() * 100;
          return (
            <div
              key={i}
              className="sparkle-particle"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            />
          );
        })}
      </div>

      {/* Decorative Gold Festive Borders */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/50 via-transparent to-transparent" />
      <div className="absolute top-20 left-4 right-4 bottom-4 border border-gold/15 rounded-2xl pointer-events-none z-10 hidden sm:block" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20 py-12 flex flex-col items-center">
        {/* Animated Brand Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.2 }}
          className="mb-8"
        >
          <div className="bg-white/95 p-3 rounded-full border-2 border-gold shadow-gold-glow-lg inline-block">
            <img 
              src={logoImg} 
              alt="Bandhan Sweets Logo" 
              className="h-28 w-28 md:h-32 md:w-32 rounded-full object-contain"
            />
          </div>
        </motion.div>

        {/* Section Badge */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-4 py-1.5 rounded-full bg-gold/25 border border-gold text-gold-light text-xs md:text-sm font-semibold uppercase tracking-widest mb-4 font-body backdrop-blur-sm"
        >
          ✨ Heritage sweets & fine dining
        </motion.span>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6"
        >
          Bandhan Sweets <br className="sm:hidden" />
          <span className="text-gold-light">& Restaurant</span>
        </motion.h1>

        {/* Tagline / Subheadline with Gold Shimmer */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-accent text-2xl sm:text-4xl text-gold-light italic max-w-3xl mb-10 leading-relaxed drop-shadow-md animate-shimmer"
        >
          "Bonds Made Sweeter — Tradition Served Fresh in Sikandrabad"
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none"
        >
          <a
            href="tel:8439254979"
            className="flex items-center justify-center space-x-2 bg-coral hover:bg-coral-dark text-white px-8 py-4 rounded-full font-body text-base font-bold tracking-wide transition-all duration-300 shadow-lg hover:shadow-coral/30 hover:scale-105 active:scale-95 w-full sm:w-auto group"
          >
            <Phone className="h-5 w-5 animate-pulse" />
            <span>Call Now: 8439254979</span>
          </a>
          <a
            href="#menu"
            className="flex items-center justify-center space-x-2 bg-transparent hover:bg-white/10 text-white border-2 border-gold hover:border-gold-light px-8 py-4 rounded-full font-body text-base font-bold tracking-wide transition-all duration-300 shadow-md w-full sm:w-auto group"
          >
            <span>Explore Menu</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Decorative Wave Divider at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden line-height-0">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
          className="relative block w-full h-8 sm:h-12 fill-ivory text-ivory"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z" />
        </svg>
      </div>
    </section>
  );
}
