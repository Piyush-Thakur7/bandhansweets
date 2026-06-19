import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Flame, Utensils, Gift } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function About() {
  const [imageError, setImageError] = useState(false);

  const highlights = [
    {
      icon: Award,
      title: 'Pure Desi Ghee Sweets',
      desc: 'Crafted using 100% pure desi ghee for the authentic, rich aroma and taste of traditional recipes.',
    },
    {
      icon: Flame,
      title: 'Fresh Daily Preparation',
      desc: 'No preservatives, made fresh every morning to ensure you get the finest flavor and safety in every bite.',
    },
    {
      icon: Utensils,
      title: 'Dine-In & Catering',
      desc: 'A family-friendly restaurant offering North Indian, snacks, and chaats, plus custom catering for all events.',
    },
    {
      icon: Gift,
      title: 'Festive & Custom Packaging',
      desc: 'Elegant gift boxes and personalized packaging to make your weddings, Rakhi, and Diwali celebrations extra sweet.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-ivory relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-plum/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image collage / Premium Single Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image with fallback check */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/30">
              {imageError ? (
                <div className="w-full h-[450px] bg-plum flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                  {/* Gold star background pattern */}
                  <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z' fill='%23C8943B' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                      backgroundSize: '40px 40px'
                    }}
                  />
                  <div className="relative z-10 border border-gold/30 p-8 rounded-xl max-w-sm bg-plum-dark/45 backdrop-blur-sm shadow-inner">
                    <img src={logoImg} alt="Logo" className="h-20 w-20 bg-white rounded-full p-0.5 border border-gold mx-auto mb-4" />
                    <h3 className="font-heading text-2xl font-bold text-gold mb-2">Bandhan Sweets</h3>
                    <p className="font-accent text-lg text-gold-light italic">"Tradition Served Fresh in Sikandrabad"</p>
                    <div className="w-12 h-[1px] bg-gold/50 mx-auto mt-4" />
                  </div>
                </div>
              ) : (
                <img 
                  src="https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop" 
                  alt="Bandhan Sweets Counter" 
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                  onError={() => setImageError(true)}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Embedded Logo badge */}
            <div className="absolute -bottom-6 -right-6 bg-plum p-4 rounded-2xl shadow-xl z-20 border border-gold/40 flex items-center space-x-3 max-w-xs">
              <img src={logoImg} alt="Logo" className="h-12 w-12 bg-white rounded-full p-0.5" />
              <div>
                <p className="text-gold font-heading font-bold text-sm">Sikandrabad's Pride</p>
                <p className="text-white font-body text-[10px] tracking-wide">ESTD. FOR GENERATIONS</p>
              </div>
            </div>

            {/* Background design elements */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-gold/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Right Column: Narrative + Highlights */}
          <div className="flex flex-col">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gold font-heading text-lg font-bold tracking-widest uppercase mb-2"
            >
              Our Story
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-plum mb-6"
            >
              Strengthening Bonds of Love and Taste Since Years
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-base text-espresso/85 leading-relaxed mb-8"
            >
              At <strong>Bandhan Sweets and Restaurant</strong>, we believe that food is the ultimate medium of love and connection. Located in the heart of Sikandrabad, Uttar Pradesh, we have been serving traditional purity with fresh ingredients. Every single piece of sweets is crafted by master halwais using authentic pure desi ghee. Our restaurant provides a warm space for families to bond over hot meals, crispy chaats, and rich thalis. Tradition is served fresh in every bite, built on trust and celebration.
            </motion.p>

            {/* 2x2 Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex space-x-3.5 group"
                >
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-plum text-gold rounded-xl border border-gold/20 shadow-md group-hover:bg-gold group-hover:text-plum transition-all duration-300">
                      <item.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-plum mb-1 group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="font-body text-xs text-espresso/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
