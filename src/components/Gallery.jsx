import React from 'react';
import { motion } from 'framer-motion';
import { GALLERY_IMAGES } from '../constants/data';

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-gold tracking-widest uppercase text-sm mb-4">Visuals</h2>
            <h3 className="text-4xl md:text-5xl font-serif">A Feast for the Eyes</h3>
          </div>
          <p className="text-gray-400 max-w-sm">
            Discover the elegance of our dining room and the meticulous presentation of our signature dishes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group overflow-hidden bg-charcoal-light ${
                index === 1 ? 'md:row-span-2' : ''
              }`}
            >
              <img
                src={img}
                alt={`Gallery ${index}`}
                className="w-full h-full object-cover aspect-[4/5] md:aspect-auto grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
