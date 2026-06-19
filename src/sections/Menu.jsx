import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Check, Info } from 'lucide-react';

const MENU_ITEMS = [
  // ================= SWEETS =================
  {
    id: 'sw-1',
    type: 'sweets',
    subcat: 'Dry Fruit',
    name: 'Premium Kaju Katli',
    desc: 'Classic diamond-shaped cashew sweet, decorated with fine edible silver foil.',
    basePrice: 250, // for 250g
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
    basePrice: 150,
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
    basePrice: 120,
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
    basePrice: 180,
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
    basePrice: 160,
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
    basePrice: 280,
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
    basePrice: 90,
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
    basePrice: 240,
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
    basePrice: 280,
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
    basePrice: 80,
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
    basePrice: 120,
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
    basePrice: 190,
    sizes: [
      { label: 'Half', price: 110 },
      { label: 'Full', price: 190 },
    ],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop',
    tag: 'Traditional',
  }
];

export default function Menu({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState('sweets');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubcat, setSelectedSubcat] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState({}); // state holding size index for each card id
  const [addedItemIds, setAddedItemIds] = useState(new Set()); // list of briefly marked successfully added cards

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

  const handleSizeChange = (itemId, sizeIndex) => {
    setSelectedSizes(prev => ({
      ...prev,
      [itemId]: sizeIndex
    }));
  };

  const triggerAddToCart = (item) => {
    const sizeIndex = selectedSizes[item.id] || 0;
    const selectedSizeOption = item.sizes[sizeIndex];
    
    onAddToCart({
      id: `${item.id}-${selectedSizeOption.label}`,
      name: item.name,
      price: selectedSizeOption.price,
      size: selectedSizeOption.label,
      image: item.image,
      quantity: 1
    });

    // Mark as added briefly
    setAddedItemIds(prev => {
      const next = new Set(prev);
      next.add(item.id);
      return next;
    });

    setTimeout(() => {
      setAddedItemIds(prev => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }, 1500);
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
            Freshly prepared heritage delicacies, snacks, and rich thalis made with premium ingredients to fill your celebrations with delicious memories.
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
              const selectedIndex = selectedSizes[item.id] || 0;
              const currentPrice = item.sizes[selectedIndex].price;
              const isAdded = addedItemIds.has(item.id);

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
                  {/* Image container */}
                  <div className="relative overflow-hidden h-52">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Floating Badges */}
                    {item.tag && (
                      <span className="absolute top-4 left-4 bg-plum text-gold text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-gold/30 shadow-md">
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

                    {/* Weight/Quantity/Size Selectors */}
                    {item.sizes.length > 1 && (
                      <div className="mb-4">
                        <span className="text-[10px] font-body font-bold text-espresso/40 block mb-1.5 uppercase">
                          Select Portion/Weight:
                        </span>
                        <div className="flex gap-2">
                          {item.sizes.map((sz, idx) => (
                            <button
                              key={sz.label}
                              onClick={() => handleSizeChange(item.id, idx)}
                              className={`flex-1 text-center py-1.5 rounded-lg font-body text-xs font-semibold border transition-all duration-300 ${
                                selectedIndex === idx
                                  ? 'bg-plum text-white border-plum shadow-sm'
                                  : 'bg-ivory text-espresso/75 border-gold/15 hover:border-gold/40'
                              }`}
                            >
                              {sz.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Footer Row: Price + Add Button */}
                    <div className="mt-auto pt-4 border-t border-gold/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-body text-espresso/40 block uppercase">Price</span>
                        <span className="font-heading text-2xl font-bold text-plum">
                          ₹{currentPrice}
                        </span>
                      </div>
                      
                      <button
                        onClick={() => triggerAddToCart(item)}
                        className={`flex items-center space-x-2 px-5 py-2.5 rounded-full font-body text-xs font-bold transition-all duration-300 shadow-sm ${
                          isAdded
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-coral hover:bg-coral-dark text-white hover:scale-105 active:scale-95'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="h-4 w-4" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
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
