import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rajesh Kumar',
    location: 'Sikandrabad',
    quote: "Bandhan's Kaju Katli is simply unmatched in the region! The texture, richness, and use of 100% pure desi ghee makes it stand out. It has become our default choice for all family celebrations and festivals.",
    rating: 5,
  },
  {
    name: 'Meenakshi Sharma',
    location: 'Noida (native of Sikandrabad)',
    quote: "We ordered bulk gift packaging and thalis for my brother's wedding ceremony. The packing was beautiful, and the food was incredibly fresh and delicious. Guests couldn't stop praising the Special Ghee Ladoos!",
    rating: 5,
  },
  {
    name: 'Amit Bhati',
    location: 'Sikandrabad local customer',
    quote: "A must-visit restaurant with family. Cleanliness and hygiene are top-notch. Their Delhi-style Aalu Tikki is extremely crispy and the Kulhad Wali Lassi is thick and rich. Highly recommended!",
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    location: 'Bulandshahr',
    quote: "Their sweets feel truly authentic, just like what my grandmother used to make. The staff is polite and quick to serve even during rush festival times. Bandhan Sweets is a name you can trust blindly.",
    rating: 5,
  }
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto cycle reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 bg-plum relative overflow-hidden text-ivory">
      {/* Decorative background flourishes */}
      <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 left-10 text-gold/15 transform -rotate-12 pointer-events-none select-none">
        <Quote className="h-44 w-44" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-heading text-lg font-bold uppercase tracking-widest block mb-2">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            What Our Customers Say
          </h2>
          <div className="h-0.5 w-24 bg-gold mx-auto" />
        </div>

        {/* Carousel Content */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="bg-white/5 border border-gold/25 backdrop-blur-sm p-8 sm:p-12 rounded-3xl shadow-xl w-full text-center relative"
            >
              {/* Star Row */}
              <div className="flex justify-center space-x-1.5 mb-6 text-gold">
                {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote text */}
              <p className="font-body text-base sm:text-lg lg:text-xl italic leading-relaxed text-ivory/90 mb-8 max-w-3xl mx-auto">
                "{TESTIMONIALS[activeIndex].quote}"
              </p>

              {/* Customer details */}
              <div>
                <h3 className="font-heading text-xl font-bold text-gold mb-1">
                  {TESTIMONIALS[activeIndex].name}
                </h3>
                <p className="font-body text-xs text-gold-light uppercase tracking-wider">
                  {TESTIMONIALS[activeIndex].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center space-x-4 mt-10">
          <button
            onClick={handlePrev}
            className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors border border-gold/20 hover:scale-105 active:scale-95"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          {/* Navigation Dots */}
          <div className="flex items-center space-x-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? 'w-8 bg-gold' : 'w-2.5 bg-white/30'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors border border-gold/20 hover:scale-105 active:scale-95"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
