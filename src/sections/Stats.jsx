import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function CountUp({ end, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const endVal = parseInt(end);
    if (start === endVal) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / endVal), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(endVal / (totalMiliseconds / incrementTime));
      if (start >= endVal) {
        setCount(endVal);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  const statsList = [
    {
      value: '25',
      suffix: '+',
      label: 'Years of Purity & Trust',
    },
    {
      value: '150',
      suffix: '+',
      label: 'Varieties of Sweets & Snacks',
    },
    {
      value: '50',
      suffix: 'K+',
      label: 'Delighted Customers Served',
    },
    {
      value: '100',
      suffix: '%',
      label: 'Pure Desi Ghee Preparation',
    },
  ];

  return (
    <section className="relative py-16 bg-plum border-y border-gold/40 text-ivory overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-plum-light/40 via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-gold/20">
          {statsList.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col items-center justify-center p-4 ${
                index > 1 ? 'pt-8 lg:pt-4' : 'pt-4'
              }`}
            >
              <span className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-gold tracking-tight mb-2">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-body text-xs sm:text-sm text-ivory/80 max-w-[180px] leading-relaxed tracking-wider uppercase font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
