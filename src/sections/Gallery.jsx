import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=1000&auto=format&fit=crop',
    title: 'Mithai Counter Spread',
    category: 'Sweets Counter'
  },
  {
    src: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=1000&auto=format&fit=crop',
    title: 'Delhi Style Samosa & Chaat',
    category: 'Snacks'
  },
  {
    src: 'https://images.unsplash.com/photo-1605666804153-9134b22f7331?q=80&w=1000&auto=format&fit=crop',
    title: 'Festive Motichoor Ladoo',
    category: 'Sweets'
  },
  {
    src: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=1000&auto=format&fit=crop',
    title: 'Spongy Bengali Rasgulla',
    category: 'Sweets'
  },
  {
    src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1000&auto=format&fit=crop',
    title: 'Traditional Indian Thali',
    category: 'Restaurant'
  },
  {
    src: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=1000&auto=format&fit=crop',
    title: 'Premium Mithai Packaging Box',
    category: 'Packaging'
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
    title: 'Warm Restaurant Ambiance',
    category: 'Ambiance'
  },
  {
    src: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1000&auto=format&fit=crop',
    title: 'Paneer Butter Masala Curry',
    category: 'Restaurant'
  },
  {
    src: 'https://images.unsplash.com/photo-1571006682857-39d3752e55d5?q=80&w=1000&auto=format&fit=crop',
    title: 'Kulhad Wali Special Lassi',
    category: 'Beverages'
  }
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-ivory relative">
      {/* Decorative patterns */}
      <div className="absolute top-1/2 left-0 w-32 h-64 bg-gold/5 rounded-r-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-heading text-lg font-bold uppercase tracking-widest block mb-2">
            Visual Treat
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-plum mb-4">
            Our Gallery
          </h2>
          <p className="font-body text-xs sm:text-sm text-espresso/70">
            A glimpse into our freshly stacked sweets counters, authentic thali dishes, premium packaging options, and warm restaurant ambiance.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              onClick={() => openLightbox(index)}
              className="relative group cursor-pointer overflow-hidden rounded-2xl border border-gold/20 shadow-md h-72"
            >
              {/* Image */}
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

              {/* Zoom icon and label */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-gold text-[10px] font-bold tracking-widest uppercase mb-1">
                  {img.category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-bold text-white">
                    {img.title}
                  </h3>
                  <div className="bg-coral p-2 rounded-full text-white shadow-md">
                    <ZoomIn className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Outer double border glow styling */}
              <div className="absolute inset-4 border border-gold/15 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-12"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors z-[110]"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left navigation arrow */}
            <button
              onClick={showPrev}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors z-[110]"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Main content display */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 150 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={GALLERY_IMAGES[lightboxIndex].src}
                alt={GALLERY_IMAGES[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg border border-gold/30 shadow-2xl"
              />
              <div className="text-center mt-4 px-4">
                <span className="text-gold text-xs font-semibold uppercase tracking-widest">
                  {GALLERY_IMAGES[lightboxIndex].category}
                </span>
                <h3 className="text-white font-heading text-xl sm:text-2xl font-bold mt-1">
                  {GALLERY_IMAGES[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right navigation arrow */}
            <button
              onClick={showNext}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors z-[110]"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
