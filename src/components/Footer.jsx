import React from 'react';
import { CONTACT_INFO } from '../constants/data';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-charcoal-dark pt-24 pb-12 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-20">
        
        <div className="col-span-1 md:col-span-2 space-y-8">
          <div className="flex items-center gap-2">
            <span className="font-serif text-3xl tracking-tighter">
              THE <span className="text-gold">GOLDEN</span> FORK
            </span>
          </div>
          <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
            Redefining culinary excellence with an uncompromising commitment to ingredients, technique, and atmosphere. Join us for a journey beyond taste.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-charcoal-dark transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-xl border-b border-gold/20 pb-2 inline-block">Visit Us</h4>
          <div className="space-y-4 text-sm text-gray-400">
            <div className="flex gap-3">
              <MapPin size={16} className="text-gold shrink-0" />
              <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="flex gap-3">
              <Phone size={16} className="text-gold shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </div>
            <div className="flex gap-3">
              <Mail size={16} className="text-gold shrink-0" />
              <span>{CONTACT_INFO.email}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-xl border-b border-gold/20 pb-2 inline-block">Hours</h4>
          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex justify-between">
              <span>Mon - Fri</span>
              <span className="text-white">{CONTACT_INFO.hours.mon_fri}</span>
            </div>
            <div className="flex justify-between">
              <span>Sat - Sun</span>
              <span className="text-white">{CONTACT_INFO.hours.sat_sun}</span>
            </div>
          </div>
          <div className="pt-4">
            <p className="text-xs text-gold/60 uppercase tracking-widest italic font-medium">Dress Code: Formal Attire</p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-500 tracking-widest">
          © {new Date().getFullYear()} THE GOLDEN FORK. ALL RIGHTS RESERVED Logic Naut.
        </p>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-gray-500">
          <a href="#" className="hover:text-gold">Privacy Policy</a>
          <a href="#" className="hover:text-gold">Accessibility</a>
          <a href="#" className="hover:text-gold">Join our Team</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
