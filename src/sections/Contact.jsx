import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Mail, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(form.phone.trim().replace(/[-+\s]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!form.message.trim()) newErrors.message = 'Message cannot be empty';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      // Simulate submission success
      setSubmitted(true);
      setForm({ name: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleInputChange = (field, val) => {
    setForm({ ...form, [field]: val });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const businessHours = [
    { days: 'Monday - Friday', hours: '8:00 AM - 10:00 PM' },
    { days: 'Saturday - Sunday', hours: '8:00 AM - 10:30 PM' },
    { days: 'Festivals / Holidays', hours: 'Open All Day' },
  ];

  return (
    <section id="contact" className="py-24 bg-ivory-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-heading text-lg font-bold uppercase tracking-widest block mb-2">
            Get In Touch
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-plum mb-4">
            Contact & Location
          </h2>
          <p className="font-body text-xs sm:text-sm text-espresso/70">
            Have questions about catering, corporate bookings, or special festival boxes? Reach out or visit us in Sikandrabad!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Contact Form (Columns: 5) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-white p-8 rounded-3xl border border-gold/15 shadow-md"
          >
            <h3 className="font-heading text-2xl font-bold text-plum mb-6">
              Send Us a Message
            </h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-2xl flex flex-col items-center text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-green-600 mb-3" />
                <p className="font-heading text-lg font-bold">Message Sent Successfully!</p>
                <p className="font-body text-xs text-green-700/80 mt-1">
                  Thank you for reaching out. We will get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-body font-bold text-espresso/60 mb-2 uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={form.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className={`w-full bg-ivory/30 border rounded-xl py-3 px-4 font-body text-sm text-espresso placeholder-espresso/45 focus:outline-none focus:ring-1 transition-all ${
                      errors.name 
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gold/20 focus:ring-gold focus:border-gold'
                    }`}
                  />
                  {errors.name && (
                    <span className="flex items-center text-red-500 text-[10px] font-semibold mt-1">
                      <AlertCircle className="h-3.5 w-3.5 mr-1" />
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-body font-bold text-espresso/60 mb-2 uppercase">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={form.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className={`w-full bg-ivory/30 border rounded-xl py-3 px-4 font-body text-sm text-espresso placeholder-espresso/45 focus:outline-none focus:ring-1 transition-all ${
                      errors.phone 
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gold/20 focus:ring-gold focus:border-gold'
                    }`}
                  />
                  {errors.phone && (
                    <span className="flex items-center text-red-500 text-[10px] font-semibold mt-1">
                      <AlertCircle className="h-3.5 w-3.5 mr-1" />
                      {errors.phone}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-body font-bold text-espresso/60 mb-2 uppercase">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    value={form.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us what you are looking for..."
                    className={`w-full bg-ivory/30 border rounded-xl py-3 px-4 font-body text-sm text-espresso placeholder-espresso/45 focus:outline-none focus:ring-1 transition-all resize-none ${
                      errors.message 
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gold/20 focus:ring-gold focus:border-gold'
                    }`}
                  />
                  {errors.message && (
                    <span className="flex items-center text-red-500 text-[10px] font-semibold mt-1">
                      <AlertCircle className="h-3.5 w-3.5 mr-1" />
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-coral hover:bg-coral-dark text-white py-3.5 rounded-xl font-body text-sm font-bold tracking-wide transition-all duration-300 shadow-md hover:scale-[1.02] flex items-center justify-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Contact details + Map (Columns: 7) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Contact Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Card 1: Address */}
              <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm flex items-start space-x-4">
                <div className="p-3 bg-plum/5 text-plum rounded-xl border border-gold/15">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-plum mb-1">Our Outlet</h4>
                  <a 
                    href="https://maps.google.com/?q=Bandhan+Sweets+and+Restaurant+Sikandrabad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-body text-xs text-espresso/75 hover:text-gold transition-colors leading-relaxed block"
                  >
                    FM2X+9V9, Nagar Palika Rd, Sikandrabad, Uttar Pradesh 203205
                  </a>
                </div>
              </div>

              {/* Card 2: Contact Numbers */}
              <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm flex items-start space-x-4">
                <div className="p-3 bg-plum/5 text-plum rounded-xl border border-gold/15">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-plum mb-1">Call Us</h4>
                  <a 
                    href="tel:8439254979" 
                    className="font-body text-xs text-espresso/75 hover:text-gold transition-colors leading-relaxed block font-semibold"
                  >
                    +91 8439254979
                  </a>
                  <a 
                    href="https://wa.me/918439254979" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-body text-[10px] text-green-600 hover:text-green-700 transition-colors font-medium mt-0.5 block"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Card 3: Business Hours */}
              <div className="bg-white p-6 rounded-2xl border border-gold/15 shadow-sm flex items-start space-x-4 sm:col-span-2">
                <div className="p-3 bg-plum/5 text-plum rounded-xl border border-gold/15">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <h4 className="font-heading text-lg font-bold text-plum mb-3">Opening Hours</h4>
                  <div className="border-t border-gold/10 divide-y divide-gold/10">
                    {businessHours.map((bh, idx) => (
                      <div key={idx} className="flex justify-between py-2 font-body text-xs">
                        <span className="text-espresso/60 font-semibold">{bh.days}</span>
                        <span className="text-plum font-bold">{bh.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden border border-gold/20 shadow-md h-[280px] relative">
              <iframe
                title="Bandhan Sweets and Restaurant Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1754.2180020138656!2d77.69172265000002!3d28.4528148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c91af22a7f5a9%3A0xe54fbab0c3a8128f!2sNagar%20Palika%20Rd%2C%20Sikandrabad%2C%20Uttar%20Pradesh%20203205!5e0!3m2!1sen!2sin!4v1718790000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
