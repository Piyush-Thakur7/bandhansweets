import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Sparkles } from 'lucide-react';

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

// High-fidelity CSS/SVG Mock Instagram Posts replicating the user's feed screenshot
const INSTA_POSTS = [
  {
    id: 1,
    likes: '1.2k',
    comments: '48',
    caption: 'Eid Mubarak! May this beautiful occasion bring love, light, and sweet blessings to your life. ✨ #EidMubarak #BandhanSweets',
    renderCreative: () => (
      <div className="w-full h-full bg-gradient-to-br from-plum-dark to-espresso p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
        {/* Saffron accent elements */}
        <div className="absolute top-2 right-2 text-gold opacity-30"><Sparkles className="h-6 w-6" /></div>
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-gold/10 rounded-full blur-xl" />
        
        {/* Creative Center */}
        <div className="my-auto space-y-3">
          {/* Crescent Moon SVG */}
          <svg className="h-16 w-16 text-gold mx-auto fill-gold/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707-.707m0-12.728l.707.707m12.728 12.728l-.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h4 className="font-heading text-2xl font-bold text-gold tracking-wider">EID MUBARAK</h4>
          <p className="text-[10px] text-ivory/60 font-body uppercase tracking-widest">May this day bring sweet blessings</p>
        </div>
        
        {/* Creative Footer */}
        <div className="w-full border-t border-gold/15 pt-2 text-[9px] font-body text-gold-light tracking-wider">
          BANDHAN SWEETS & RESTAURANT
        </div>
      </div>
    )
  },
  {
    id: 2,
    likes: '840',
    comments: '35',
    caption: 'Aaj khasta kachori khalo, Gym kal se chale jana! 😜 Satisfy your morning cravings with our crispy desi ghee kachoris. #KachoriLove #CheatDay',
    renderCreative: () => (
      <div className="w-full h-full bg-gradient-to-br from-coral to-coral-dark p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full" />
        
        {/* Creative Center */}
        <div className="my-auto space-y-4">
          <div className="bg-white/10 px-4 py-2.5 rounded-2xl border border-white/20 inline-block rotate-[-2deg] shadow-md">
            <span className="font-heading text-lg font-bold text-white tracking-wide">Gym kal se chale jana!</span>
          </div>
          <h4 className="font-accent text-2xl font-bold text-white leading-tight">Aaj Khasta Kachori Khalo!</h4>
          <p className="text-[10px] text-white/80 font-body uppercase tracking-wider font-semibold">100% Pure Desi Ghee preparation</p>
        </div>
        
        {/* Creative Footer */}
        <div className="w-full bg-white/15 py-1.5 rounded-lg text-[9px] font-body text-white font-bold tracking-widest uppercase">
          ⚡️ ORDER NOW : 8439254979
        </div>
      </div>
    )
  },
  {
    id: 3,
    likes: '950',
    comments: '56',
    caption: 'Samosa & Chai: Perfect pair for your evening cravings! Made fresh daily. Visit us in Sikandrabad. ☕️🥟 #SamosaChai #EveningCravings',
    renderCreative: () => (
      <div className="w-full h-full bg-gradient-to-br from-ivory to-ivory-dark p-6 flex flex-col justify-between items-center text-center relative overflow-hidden border border-gold/20">
        {/* Creative Center */}
        <div className="my-auto space-y-3">
          <span className="text-[10px] bg-plum text-gold px-3 py-1 rounded-full font-body font-bold uppercase tracking-wider">
            Tasty Treat
          </span>
          <h4 className="font-heading text-3xl font-extrabold text-plum">Samosa Chai</h4>
          <div className="h-0.5 w-12 bg-gold mx-auto" />
          <p className="text-xs text-espresso/70 font-body leading-relaxed max-w-[200px] mx-auto">
            Crispy golden crust with spiced potatoes & cardamom tea.
          </p>
        </div>
        
        {/* Creative Footer */}
        <div className="w-full text-[9px] font-body text-plum font-bold tracking-widest">
          PERFECT FOR EVENING CRAVINGS
        </div>
      </div>
    )
  },
  {
    id: 4,
    likes: '1.1k',
    comments: '64',
    caption: 'Tasty Pav Bhaji: Crispy golden rolls loaded with butter and spiced bhaji. A flavorsome feast! 😋 #PavBhaji #StreetFood',
    renderCreative: () => (
      <div className="w-full h-full bg-gradient-to-br from-[#E2B25E] to-[#A6772B] p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
        <div className="absolute top-2 left-2 text-white/20"><Sparkles className="h-10 w-10" /></div>
        
        {/* Creative Center */}
        <div className="my-auto space-y-3">
          <p className="text-[10px] text-white font-body uppercase tracking-widest font-bold">Chef Special Snack</p>
          <h4 className="font-heading text-3xl font-bold text-white drop-shadow-md">TASTY PAV BHAJI</h4>
          <p className="text-xs text-white/90 font-body max-w-[190px] mx-auto leading-relaxed">
            Loaded with pure butter, freshly chopped onions, and soft baked buns.
          </p>
        </div>
        
        {/* Creative Footer */}
        <div className="w-full border-t border-white/20 pt-2 text-[9px] font-body text-white/80 tracking-wider">
          SERVED FRESH DAILY • DINE-IN
        </div>
      </div>
    )
  },
  {
    id: 5,
    likes: '720',
    comments: '29',
    caption: 'Super Tasty Aalu Tikki: Hot & crispy aalu tikki topped with yogurt and chutney. Every bite full of flavor! 🌶️ #AaluTikki #BandhanSnacks',
    renderCreative: () => (
      <div className="w-full h-full bg-gradient-to-br from-plum-light to-plum p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
        {/* Creative Center */}
        <div className="my-auto space-y-3">
          <span className="text-[9px] bg-gold text-plum font-body font-bold uppercase tracking-wider px-2 py-0.5 rounded">
            Super Tasty
          </span>
          <h4 className="font-heading text-2xl sm:text-3xl font-bold text-white">Aalu Tikki</h4>
          <p className="text-xs text-gold-light font-body leading-relaxed max-w-[180px] mx-auto">
            Hot & Crispy potato patties loaded with spicy mint & sweet chutneys.
          </p>
        </div>
        
        {/* Creative Footer */}
        <div className="w-full bg-white/10 py-1 rounded text-[9px] font-body text-white/90 font-bold tracking-widest">
          EVERY BITE FULL OF FLAVOUR
        </div>
      </div>
    )
  },
  {
    id: 6,
    likes: '1.3k',
    comments: '72',
    caption: 'Crafting sweet packages for wedding celebrations. Custom packaging for your special bonds. 🎁🍬 #PawaniWedsShivam #WeddingSweets',
    renderCreative: () => (
      <div className="w-full h-full bg-gradient-to-br from-espresso-dark to-espresso p-6 flex flex-col justify-between items-center text-center relative overflow-hidden border border-gold/30">
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-gold/5 rounded-full" />
        
        {/* Creative Center */}
        <div className="my-auto space-y-3">
          <svg className="h-10 w-10 text-gold mx-auto fill-gold/10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
          </svg>
          <p className="text-[10px] text-gold font-body uppercase tracking-wider font-semibold">Festive Gifting Box</p>
          <h4 className="font-heading text-lg font-bold text-white">Pawani Weds Shivam</h4>
          <p className="text-[9px] text-ivory/60 font-body">Custom Sweet assortments for your special days</p>
        </div>
        
        {/* Creative Footer */}
        <div className="w-full text-[9px] font-body text-gold-light font-bold tracking-widest uppercase">
          🎁 CUSTOM PACKAGING AVAILABLE
        </div>
      </div>
    )
  }
];

export default function InstagramFeed() {
  return (
    <section className="py-24 bg-ivory relative overflow-hidden">
      {/* Background design accents */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-pink-500/10 text-pink-600 rounded-2xl mb-4">
            <InstagramIcon className="h-8 w-8" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-plum mb-4">
            Follow Us On Instagram
          </h2>
          <p className="font-body text-sm text-espresso/70 mb-6">
            Join our digital sweet community. Stay updated with daily specials, festive launches, and mouthwatering stories.
          </p>
          <a
            href="https://instagram.com/bandhansweetsofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-body text-base font-bold text-plum hover:text-gold transition-colors duration-300 border-b-2 border-gold pb-1 hover:border-gold-light"
          >
            @bandhansweetsofficial
          </a>
        </div>

        {/* Feed Grid (Render high-end mock creatives that load instantly) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12">
          {INSTA_POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href="https://instagram.com/bandhansweetsofficial"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="relative group block overflow-hidden rounded-2xl border border-gold/10 shadow-sm aspect-square"
            >
              {/* Dynamic Post Creative */}
              <div className="w-full h-full">
                {post.renderCreative()}
              </div>

              {/* Hover overlay with likes, comments and caption */}
              <div className="absolute inset-0 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-6 text-white z-10">
                {/* Metrics */}
                <div className="flex justify-center space-x-6 my-auto">
                  <div className="flex items-center space-x-2">
                    <Heart className="h-5 w-5 fill-white" />
                    <span className="font-body text-sm font-semibold">{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageCircle className="h-5 w-5 fill-white" />
                    <span className="font-body text-sm font-semibold">{post.comments}</span>
                  </div>
                </div>
                {/* Caption snippet */}
                <p className="font-body text-[10px] sm:text-xs text-white/80 line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>
              </div>

              {/* Decorative border */}
              <div className="absolute inset-2 border border-white/20 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="https://instagram.com/bandhansweetsofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2.5 bg-plum hover:bg-plum-dark text-white px-8 py-3.5 rounded-full font-body text-sm font-bold tracking-wide transition-all duration-300 shadow-md hover:shadow-gold-glow-lg hover:scale-105 active:scale-95 group border border-gold/20"
          >
            <InstagramIcon className="h-4 w-4 text-gold group-hover:rotate-12 transition-transform" />
            <span>Visit Our Page</span>
          </a>
        </div>

      </div>
    </section>
  );
}
