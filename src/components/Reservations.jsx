import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, Send } from 'lucide-react';

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guests: '2',
    date: '',
    time: '19:00',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: '', email: '', guests: '2', date: '', time: '19:00', notes: '' });
  };

  return (
    <section id="reservations" className="py-24 bg-charcoal-dark text-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-gold tracking-widest uppercase text-sm">Experience</h2>
            <h3 className="text-4xl font-serif">Reserve Your Table</h3>
            <p className="text-gray-400 leading-relaxed">
              We recommend booking at least two weeks in advance for weekend dinners. For parties larger than 8, please contact our events team directly.
            </p>
            <div className="pt-6 space-y-4">
              <div className="flex items-center gap-4 text-gold">
                <Clock size={20} />
                <span className="text-sm font-sans tracking-wide">Daily: 17:00 - 23:30</span>
              </div>
              <div className="flex items-center gap-4 text-gold">
                <Users size={20} />
                <span className="text-sm font-sans tracking-wide">Max capacity per table: 10</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 bg-charcoal p-8 border border-gold/20 shadow-2xl relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-charcoal-dark border-b border-gold/30 py-3 px-2 focus:border-gold outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-charcoal-dark border-b border-gold/30 py-3 px-2 focus:border-gold outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Guests</label>
                  <select 
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    className="w-full bg-charcoal-dark border-b border-gold/30 py-3 px-2 focus:border-gold outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} Persons</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Date</label>
                  <input
                    required
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-charcoal-dark border-b border-gold/30 py-3 px-2 focus:border-gold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Time</label>
                  <input
                    required
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-charcoal-dark border-b border-gold/30 py-3 px-2 focus:border-gold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Special Requests</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-charcoal-dark border-b border-gold/30 py-3 px-2 focus:border-gold outline-none h-24 resize-none"
                  placeholder="Allergies, birthday surprise, etc."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold py-4 text-charcoal-dark font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gold-light transition-colors"
              >
                {isSubmitted ? 'Booking Confirmed' : 'Find a Table'}
                {!isSubmitted && <Send size={16} />}
              </button>
            </form>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-charcoal-dark/95 flex flex-col items-center justify-center text-center p-8 z-20"
              >
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mb-6">
                  <Send className="text-charcoal-dark" size={32} />
                </div>
                <h4 className="text-2xl font-serif mb-2">Reservation Received</h4>
                <p className="text-gray-400">Confirmation has been sent to your email.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-gold uppercase tracking-widest text-xs"
                >
                  Book another Table
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservations;
