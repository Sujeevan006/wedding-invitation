import React from 'react';
import { motion } from 'framer-motion';

const wishes = [
  { name: 'Sarah & John', text: 'Wishing you a lifetime of love and happiness. Can\'t wait for the big day!' },
  { name: 'Aunt Mary', text: 'So proud of you both. May your journey be filled with endless joy.' },
  { name: 'Michael', text: 'To the best couple I know. Here is to forever!' },
  { name: 'The Smiths', text: 'May your love grow stronger each and every passing year.' }
];

export const Blessings: React.FC = () => {
  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-5xl md:text-7xl text-gold-400 mb-4">Warm Wishes</h2>
          <p className="font-sans text-gold-200 tracking-widest uppercase text-sm">Words of love from our dear ones</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-card p-8 rounded-2xl border border-white/5 hover:border-gold-500/30 transition-colors"
            >
              <p className="font-serif text-lg text-ivory mb-6 italic">"{wish.text}"</p>
              <p className="font-sans text-sm tracking-widest uppercase text-gold-500">- {wish.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
