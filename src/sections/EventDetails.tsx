import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Sparkles } from 'lucide-react';

export const EventDetails: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-charcoal to-[#1a1816] relative">
      <div className="max-w-4xl mx-auto px-4">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative rounded-3xl p-1 md:p-2 bg-gradient-to-br from-gold-600/40 via-transparent to-gold-600/40"
        >
          {/* Inner card */}
          <div className="bg-[#111] rounded-[1.4rem] p-8 md:p-16 relative overflow-hidden flex flex-col items-center text-center">
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 text-gold-600/50"><Sparkles size={24} /></div>
            <div className="absolute top-4 right-4 text-gold-600/50"><Sparkles size={24} /></div>
            <div className="absolute bottom-4 left-4 text-gold-600/50"><Sparkles size={24} /></div>
            <div className="absolute bottom-4 right-4 text-gold-600/50"><Sparkles size={24} /></div>

            <h2 className="font-script text-5xl md:text-6xl text-gold-400 mb-2">The Wedding</h2>
            <p className="font-sans text-gold-200 tracking-[0.3em] uppercase text-xs mb-12">Ceremony & Reception</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full mb-12">
              
              <div className="flex flex-col items-center">
                <Calendar className="text-gold-500 mb-4" size={32} strokeWidth={1} />
                <h3 className="font-serif text-2xl text-ivory mb-2">When</h3>
                <p className="font-sans text-gray-400 text-sm">Saturday, Dec 25, 2026</p>
              </div>

              <div className="flex flex-col items-center">
                <Clock className="text-gold-500 mb-4" size={32} strokeWidth={1} />
                <h3 className="font-serif text-2xl text-ivory mb-2">Time</h3>
                <p className="font-sans text-gray-400 text-sm">4:00 PM onwards</p>
              </div>

              <div className="flex flex-col items-center">
                <MapPin className="text-gold-500 mb-4" size={32} strokeWidth={1} />
                <h3 className="font-serif text-2xl text-ivory mb-2">Where</h3>
                <p className="font-sans text-gray-400 text-sm">The Grand Plaza</p>
                <p className="font-sans text-gray-500 text-xs mt-1">123 Romance Blvd</p>
              </div>

            </div>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-600/30 to-transparent mb-8" />

            <div className="mb-12">
              <h3 className="font-serif text-xl text-ivory mb-2">Dress Code</h3>
              <p className="font-sans text-gray-400 text-sm">Black Tie Optional / Formal Elegance</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gold-600/20 border border-gold-500 rounded-full text-gold-200 hover:bg-gold-600/30 transition-colors font-sans text-sm tracking-widest uppercase flex items-center gap-2"
            >
              <MapPin size={16} /> Get Directions
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
