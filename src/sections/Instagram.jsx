import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';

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

const INSTA_POSTS = [
  {
    image: 'https://images.unsplash.com/photo-1605666804153-9134b22f7331?q=80&w=600&auto=format&fit=crop',
    likes: '1.2k',
    comments: '48',
    caption: 'Eid Mubarak! May this beautiful occasion bring love, light, and sweet blessings to your life. ✨ #EidMubarak #BandhanSweets'
  },
  {
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=600&auto=format&fit=crop',
    likes: '840',
    comments: '35',
    caption: 'Aaj khasta kachori khalo, Gym kal se chale jana! 😜 Satisfy your morning cravings with our crispy desi ghee kachoris. #KachoriLove #CheatDay'
  },
  {
    image: 'https://images.unsplash.com/photo-1571006682857-39d3752e55d5?q=80&w=600&auto=format&fit=crop',
    likes: '950',
    comments: '56',
    caption: 'Samosa & Chai: Perfect pair for your evening cravings! Made fresh daily. Visit us in Sikandrabad. ☕️🥟 #SamosaChai #EveningCravings'
  },
  {
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop',
    likes: '1.1k',
    comments: '64',
    caption: 'Tasty Pav Bhaji: Crispy golden rolls loaded with butter and spiced bhaji. A flavorsome feast! 😋 #PavBhaji #StreetFood'
  },
  {
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop',
    likes: '720',
    comments: '29',
    caption: 'Super Tasty Aalu Tikki: Hot & crispy aalu tikki topped with yogurt and chutney. Every bite full of flavor! 🌶️ #AaluTikki #BandhanSnacks'
  },
  {
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=600&auto=format&fit=crop',
    likes: '1.3k',
    comments: '72',
    caption: 'Crafting sweet packages for wedding celebrations. Custom packaging for your special bonds. 🎁🍬 #PawaniWedsShivam #WeddingSweets'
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

        {/* Feed Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12">
          {INSTA_POSTS.map((post, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com/bandhansweetsofficial"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="relative group block overflow-hidden rounded-2xl border border-gold/10 shadow-sm aspect-square"
            >
              {/* Post Image */}
              <img
                src={post.image}
                alt="Instagram post"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Hover overlay with likes, comments and caption */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-6 text-white z-10">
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
