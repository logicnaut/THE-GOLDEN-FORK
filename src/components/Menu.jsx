import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU } from '../constants/data';

const Menu = () => {
  const [activeTab, setActiveTab] = useState('mains');

  const categories = [
    { id: 'appetizers', label: 'Appetizers' },
    { id: 'mains', label: 'Main Courses' },
    { id: 'wines', label: 'Wine Cellar' },
  ];

  return (
    <section id="menu" className="py-24 bg-charcoal relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold tracking-widest uppercase text-sm mb-4">Degustation</h2>
          <h3 className="text-4xl md:text-5xl font-serif">The Seasonal Menu</h3>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-12 mb-20">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`text-lg transition-all duration-300 pb-2 border-b-2 font-serif ${
                activeTab === cat.id ? 'border-gold text-gold' : 'border-transparent text-gray-500'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          <AnimatePresence mode="wait">
            {MENU[activeTab].map((item, index) => (
              <motion.div
                key={`${activeTab}-${index}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start justify-between gap-4 border-b border-white/10 pb-6 group"
              >
                <div className="flex-1">
                  <h4 className="text-xl md:text-2xl font-serif mb-2 group-hover:text-gold transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed italic">
                    {item.description}
                  </p>
                </div>
                <div className="text-gold font-serif text-xl">{item.price}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-500 italic mb-8">* Our menu changes weekly based on seasonal availability.</p>
          <a href="#" className="text-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-gold/30 hover:border-gold transition-all pb-1">
            Download Full PDF Menu
          </a>
        </div>
      </div>

      {/* Background decoration elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
    </section>
  );
};

export default Menu;
