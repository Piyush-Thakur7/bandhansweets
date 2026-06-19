import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, MessageSquare, Phone } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) {
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [checkoutMethod, setCheckoutMethod] = useState('whatsapp'); // 'whatsapp' or 'call'

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // Compile items list
    let itemsText = '';
    cartItems.forEach((item, idx) => {
      itemsText += `${idx + 1}. ${item.name} (${item.size}) x ${item.quantity} - ₹${item.price * item.quantity}\n`;
    });

    const nameSection = customerName.trim() ? `Name: ${customerName.trim()}\n` : '';
    const addressSection = customerAddress.trim() ? `Address/Notes: ${customerAddress.trim()}\n` : '';

    const fullMessage = `Hello Bandhan Sweets! I would like to place an order:\n\n${itemsText}\nTotal Amount: ₹${subtotal}\n\n${nameSection}${addressSection}Please confirm my order. Thanks!`;
    const encodedText = encodeURIComponent(fullMessage);
    
    // Open WhatsApp
    window.open(`https://wa.me/918439254979?text=${encodedText}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black backdrop-blur-sm"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ translateX: '100%' }}
            animate={{ translateX: 0 }}
            exit={{ translateX: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white text-espresso z-[110] shadow-2xl flex flex-col border-l border-gold/25"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-plum text-ivory flex items-center justify-between border-b border-gold/30">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag className="h-5 w-5 text-gold" />
                <span className="font-heading text-xl font-bold">Your Order Cart</span>
                <span className="bg-coral text-white text-[10px] font-bold rounded-full px-2 py-0.5 ml-2 shadow-sm">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)} Items
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-ivory hover:text-gold transition-colors focus:outline-none"
                aria-label="Close cart"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto px-6 py-6 space-y-5 bg-ivory/10">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-80 text-center">
                  <div className="p-4 bg-plum/5 text-plum rounded-full border border-gold/15 mb-4">
                    <ShoppingBag className="h-10 w-10 text-gold" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-plum">Your cart is empty</h3>
                  <p className="font-body text-xs text-espresso/60 mt-1 max-w-[240px]">
                    Browse our sweets and restaurant tabs to add items to your basket!
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="flex space-x-4 bg-white p-4 rounded-xl border border-gold/10 shadow-sm relative group"
                  >
                    {/* Item Thumbnail */}
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="h-16 w-16 rounded-lg object-cover border border-gold/10 flex-shrink-0"
                    />

                    {/* Content Details */}
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-heading text-base font-bold text-plum truncate pr-4">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-espresso/40 hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="font-body text-[10px] font-bold text-gold-dark uppercase tracking-wide block mb-2">
                        Portion/Size: {item.size}
                      </span>
                      
                      {/* Controls and Price row */}
                      <div className="flex justify-between items-center mt-2">
                        {/* Qty Selector */}
                        <div className="flex items-center border border-gold/20 rounded-lg overflow-hidden bg-ivory/20">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-gold/10 text-espresso/70 hover:text-plum transition-all"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-3 font-body text-xs font-bold text-plum">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-gold/10 text-espresso/70 hover:text-plum transition-all"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Total Price */}
                        <span className="font-heading text-lg font-bold text-plum">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Checkout Details and Summary */}
            {cartItems.length > 0 && (
              <div className="border-t border-gold/25 p-6 bg-white space-y-5">
                
                {/* Customer Info Form */}
                <div className="space-y-3 bg-ivory/30 p-4 rounded-2xl border border-gold/10">
                  <span className="text-[10px] font-body font-bold text-espresso/50 block uppercase tracking-wider">
                    Deliver / Pickup Details (Optional):
                  </span>
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white border border-gold/10 rounded-lg py-2 px-3.5 font-body text-xs text-espresso focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Delivery Address / Table No / Notes"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full bg-white border border-gold/10 rounded-lg py-2 px-3.5 font-body text-xs text-espresso focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>
                </div>

                {/* Subtotal Row */}
                <div className="flex justify-between items-center">
                  <span className="font-body text-sm font-semibold text-espresso/60 uppercase">Subtotal</span>
                  <span className="font-heading text-2xl font-bold text-plum">
                    ₹{subtotal}
                  </span>
                </div>

                {/* Checkout CTA Actions */}
                <div className="grid grid-cols-1 gap-3">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-xl font-body text-sm font-bold tracking-wide transition-all duration-300 shadow-md hover:scale-[1.01] flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="h-4.5 w-4.5 fill-white text-green-600" />
                    <span>Send Order to WhatsApp</span>
                  </button>
                  <a
                    href="tel:8439254979"
                    className="w-full bg-coral hover:bg-coral-dark text-white py-3.5 rounded-xl font-body text-sm font-bold tracking-wide transition-all duration-300 shadow-md hover:scale-[1.01] flex items-center justify-center space-x-2"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call to Place Order</span>
                  </a>
                </div>
                <p className="text-[10px] font-body text-center text-espresso/40 leading-relaxed">
                  *Your order details will be automatically compiled. Final pricing and delivery charges (if applicable) will be confirmed over chat/call.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
