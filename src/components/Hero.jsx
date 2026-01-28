import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center bg-hero-pattern bg-cover bg-center overflow-hidden">
      <div className="absolute inset-0 bg-black/40 z-0"></div>
      
      <div className="relative z-10 text-center max-w-4xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold tracking-[0.3em] uppercase mb-4 text-sm md:text-base font-medium"
        >
          An Unparalleled Gastronomic Journey
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif mb-8 leading-tight"
        >
          Exquisite Dining <br />
          <span className="italic font-light text-gold-light">Perfected.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a
            href="#reservations"
            className="group relative px-8 py-4 bg-gold text-charcoal-dark font-bold uppercase tracking-widest text-sm overflow-hidden"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-gold-light">Reserve a Table</span>
            <div className="absolute inset-0 bg-charcoal-dark translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </a>
          
          <a
            href="#menu"
            className="px-8 py-4 border border-white/20 hover:border-gold transition-colors font-bold uppercase tracking-widest text-sm"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
