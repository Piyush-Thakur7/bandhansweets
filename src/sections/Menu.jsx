import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Info, Phone, MessageCircle, Sparkles, Utensils } from 'lucide-react';

const MENU_ITEMS = [
  // ================= SWEETS =================
  {
    id: 'sw-1',
    type: 'sweets',
    subcat: 'Dry Fruit',
    name: 'Premium Kaju Katli',
    desc: 'Classic diamond-shaped cashew sweet, decorated with fine edible silver foil.',
    sizes: [
      { label: '250g', price: 250 },
      { label: '500g', price: 480 },
      { label: '1kg', price: 920 },
    ],
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600&auto=format&fit=crop',
    tag: 'Best Seller',
  },
  {
    id: 'sw-2',
    type: 'sweets',
    subcat: 'Ghee Sweets',
    name: 'Special Ghee Ladoo',
    desc: 'Golden-beaded Motichoor Ladoo rich in pure desi ghee, almonds, and pistachios.',
    sizes: [
      { label: '250g', price: 150 },
      { label: '500g', price: 280 },
      { label: '1kg', price: 540 },
    ],
    image: 'https://images.unsplash.com/photo-1605666804153-9134b22f7331?q=80&w=600&auto=format&fit=crop',
    tag: 'Pure Ghee',
  },
  {
    id: 'sw-3',
    type: 'sweets',
    subcat: 'Milk Sweets',
    name: 'Spongy Rasgulla',
    desc: 'Soft, spongy chenna balls cooked in sugar syrup. Served chilled and refreshing.',
    sizes: [
      { label: '250g', price: 120 },
      { label: '500g', price: 220 },
      { label: '1kg', price: 420 },
    ],
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop',
    tag: 'Bengali Special',
  },
  {
    id: 'sw-4',
    type: 'sweets',
    subcat: 'Milk Sweets',
    name: 'Kesaria Royal Rabri',
    desc: 'Slow-cooked condensed milk layers, flavored with saffron, cardamom, and nuts.',
    sizes: [
      { label: '250g', price: 180 },
      { label: '500g', price: 340 },
      { label: '1kg', price: 650 },
    ],
    image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=600&auto=format&fit=crop',
    tag: 'Traditional',
  },
  {
    id: 'sw-5',
    type: 'sweets',
    subcat: 'Ghee Sweets',
    name: 'Kesar Peda',
    desc: 'Rich milk solid fudge infused with saffron strands and pressed with dry fruits.',
    sizes: [
      { label: '250g', price: 160 },
      { label: '500g', price: 300 },
      { label: '1kg', price: 580 },
    ],
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=600&auto=format&fit=crop',
    tag: 'Festive Favourite',
  },
  {
    id: 'sw-6',
    type: 'sweets',
    subcat: 'Dry Fruit',
    name: 'Pista Roll',
    desc: 'Cylinder-shaped sweet with a cashew outer shell and premium pistachio filling.',
    sizes: [
      { label: '250g', price: 280 },
      { label: '500g', price: 540 },
      { label: '1kg', price: 1050 },
    ],
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600&auto=format&fit=crop',
    tag: 'Premium',
  },

  // ================= RESTAURANT =================
  {
    id: 'rt-1',
    type: 'restaurant',
    subcat: 'Snacks & Chaat',
    name: 'Delhi Style Aalu Tikki',
    desc: 'Crispy potato patties topped with sweet yogurt, mint chutney, tamarind chutney, and spice mix.',
    sizes: [
      { label: '1 Plate', price: 90 }
    ],
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=600&auto=format&fit=crop',
    tag: 'Crispy & Spicy',
  },
  {
    id: 'rt-2',
    type: 'restaurant',
    subcat: 'Main Course',
    name: 'Shahi Paneer Masala',
    desc: 'Fresh paneer cubes simmered in a rich tomato, cashew, and cream gravy with aromatic spices.',
    sizes: [
      { label: 'Half', price: 140 },
      { label: 'Full', price: 240 },
    ],
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=600&auto=format&fit=crop',
    tag: 'Chef Special',
  },
  {
    id: 'rt-3',
    type: 'restaurant',
    subcat: 'Thalis',
    name: 'Bandhan Special Thali',
    desc: 'Ultimate meal with Paneer Sabji, Dal Makhani, Mix Veg, Raita, Jeera Rice, 2 Butter Naan, and Sweet.',
    sizes: [
      { label: 'Standard', price: 280 }
    ],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop',
    tag: 'Full Feast',
  },
  {
    id: 'rt-4',
    type: 'restaurant',
    subcat: 'Beverages',
    name: 'Kulhad Wali Lassi',
    desc: 'Thick, creamy yogurt drink served in a traditional earthen pot (kulhad) topped with rabri.',
    sizes: [
      { label: '1 Kulhad', price: 80 }
    ],
    image: 'https://images.unsplash.com/photo-1571006682857-39d3752e55d5?q=80&w=600&auto=format&fit=crop',
    tag: 'Refreshing',
  },
  {
    id: 'rt-5',
    type: 'restaurant',
    subcat: 'Snacks & Chaat',
    name: 'Special Pav Bhaji',
    desc: 'Spiced vegetable mash loaded with butter, served hot with toasted soft buttered buns (pav).',
    sizes: [
      { label: '1 Plate', price: 120 }
    ],
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=600&auto=format&fit=crop',
    tag: 'Most Loved',
  },
  {
    id: 'rt-6',
    type: 'restaurant',
    subcat: 'Main Course',
    name: 'Dal Makhani Tadka',
    desc: 'Black lentils slow cooked overnight on charcoal, finished with butter, fresh cream, and fenugreek.',
    sizes: [
      { label: 'Half', price: 110 },
      { label: 'Full', price: 190 },
    ],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop',
    tag: 'Traditional',
  }
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('sweets');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcat, setSelectedSubcat] = useState('All');
  const [failedImages, setFailedImages] = useState(new Set());

  // Get unique subcategories based on current tab
  const filteredByType = MENU_ITEMS.filter(item => item.type === activeTab);
  const subcategories = ['All', ...new Set(filteredByType.map(item => item.subcat))];

  // Filter items by Search and Category
  const finalFilteredItems = filteredByType.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubcat = selectedSubcat === 'All' || item.subcat === selectedSubcat;
    return matchesSearch && matchesSubcat;
  });

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedSubcat('All');
    setSearchQuery('');
  };

  const handleImageError = (itemId) => {
    setFailedImages(prev => {
      const next = new Set(prev);
      next.add(itemId);
      return next;
    });
  };

  return (
    <section id="menu" className="py-24 bg-ivory-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-heading text-lg font-bold uppercase tracking-widest block mb-2">
            Chef Specials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-plum mb-4">
            Explore Our Menu
          </h2>
          <p className="font-body text-xs sm:text-sm text-espresso/70">
            Freshly prepared heritage delicacies, snacks, and rich thalis made with premium ingredients. Select your choices and visit us or call to place inquiries.
          </p>
        </div>

        {/* Tab Controllers */}
        <div className="flex justify-center mb-10">
          <div className="flex p-1 bg-plum/5 rounded-full border border-gold/20 max-w-md w-full">
            <button
              onClick={() => handleTabChange('sweets')}
              className={`flex-1 text-center py-3.5 rounded-full font-body text-sm font-semibold tracking-wider transition-all duration-300 ${
                activeTab === 'sweets'
                  ? 'bg-plum text-white shadow-md'
                  : 'text-plum/70 hover:text-plum'
              }`}
            >
              Sweets (Mithai)
            </button>
            <button
              onClick={() => handleTabChange('restaurant')}
              className={`flex-1 text-center py-3.5 rounded-full font-body text-sm font-semibold tracking-wider transition-all duration-300 ${
                activeTab === 'restaurant'
                  ? 'bg-plum text-white shadow-md'
                  : 'text-plum/70 hover:text-plum'
              }`}
            >
              Restaurant Menu
            </button>
          </div>
        </div>

        {/* Search and Filters bar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-10 bg-ivory p-4 rounded-2xl border border-gold/15 shadow-sm">
          {/* Categories select pills */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {subcategories.map((subcat) => (
              <button
                key={subcat}
                onClick={() => setSelectedSubcat(subcat)}
                className={`px-4 py-2 rounded-full font-body text-xs font-semibold whitespace-nowrap transition-all duration-300 border ${
                  selectedSubcat === subcat
                    ? 'bg-gold text-plum border-gold shadow-sm'
                    : 'bg-white text-espresso/75 border-gold/20 hover:border-gold/50'
                }`}
              >
                {subcat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder={`Search in ${activeTab === 'sweets' ? 'sweets' : 'restaurant'}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gold/20 rounded-full py-2.5 pl-10 pr-4 font-body text-sm text-espresso placeholder-espresso/50 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all"
            />
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-espresso/40" />
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {finalFilteredItems.map((item) => {
              const hasImageFailed = failedImages.has(item.id);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-2xl overflow-hidden border border-gold/15 shadow-sm hover-gold-glow flex flex-col h-full group"
                >
                  {/* Image container with fallback */}
                  <div className="relative overflow-hidden h-52 bg-plum/5 flex items-center justify-center">
                    {hasImageFailed ? (
                      <div className="w-full h-full bg-gradient-to-br from-plum to-plum-dark flex flex-col items-center justify-center text-center p-6 relative">
                        <div className="absolute inset-0 opacity-[0.03]"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z' fill='%23C8943B' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                            backgroundSize: '20px 20px'
                          }}
                        />
                        {item.type === 'sweets' ? (
                          <Sparkles className="h-10 w-10 text-gold mb-2 animate-pulse" />
                        ) : (
                          <Utensils className="h-10 w-10 text-gold mb-2" />
                        )}
                        <span className="text-gold-light font-heading text-lg font-bold">{item.name}</span>
                        <span className="text-white/40 text-[9px] font-body tracking-wider uppercase mt-0.5">{item.subcat}</span>
                      </div>
                    ) : (
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={() => handleImageError(item.id)}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    
                    {/* Floating Badges */}
                    {item.tag && (
                      <span className="absolute top-4 left-4 bg-plum/90 text-gold text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-gold/30 shadow-md">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="text-gold/80 font-body text-[10px] font-bold tracking-widest uppercase mb-1">
                      {item.subcat}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-plum group-hover:text-gold transition-colors duration-300 mb-2">
                      {item.name}
                    </h3>
                    <p className="font-body text-xs text-espresso/70 leading-relaxed mb-4 flex-grow">
                      {item.desc}
                    </p>

                    {/* Price List Block (Informative format) */}
                    <div className="mb-6">
                      <span className="text-[10px] font-body font-bold text-espresso/40 block mb-2 uppercase tracking-wide">
                        Portion / Price List:
                      </span>
                      <div className="border border-gold/15 rounded-xl divide-y divide-gold/10 overflow-hidden bg-ivory/10">
                        {item.sizes.map((sz) => (
                          <div key={sz.label} className="flex justify-between py-2 px-3 font-body text-xs">
                            <span className="text-espresso/70 font-medium">{sz.label}</span>
                            <span className="text-plum font-bold">₹{sz.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card Actions (Inquire Buttons) */}
                    <div className="mt-auto pt-4 border-t border-gold/10 flex items-center gap-2">
                      <a
                        href={`https://wa.me/918439254979?text=Hello%20Bandhan%20Sweets!%20I%20am%20inquiring%20about%20your%20sweet%20menu%20item%3A%20${encodeURIComponent(item.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center space-x-1.5 bg-green-600 hover:bg-green-700 text-white py-2.5 px-3 rounded-full font-body text-[11px] font-bold transition-all duration-300 shadow-sm hover:scale-102"
                      >
                        <MessageCircle className="h-3.5 w-3.5 fill-white text-green-600" />
                        <span>Inquire WhatsApp</span>
                      </a>
                      <a
                        href="tel:8439254979"
                        className="flex items-center justify-center bg-plum hover:bg-plum-dark text-gold p-2.5 rounded-full border border-gold/25 transition-all duration-300 hover:scale-105"
                        title="Call Bandhan Sweets"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty state search fallback */}
        {finalFilteredItems.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-gold/10 max-w-md mx-auto">
            <Info className="h-8 w-8 text-gold mx-auto mb-3" />
            <p className="font-heading text-lg font-bold text-plum mb-1">No items found</p>
            <p className="font-body text-xs text-espresso/60">Try adjusting your search keywords or categories.</p>
          </div>
        )}

      </div>
    </section>
  );
}
