import React from 'react';
import { motion } from 'framer-motion';

const timelineEvents = [
  {
    id: 1,
    title: 'First Meeting',
    date: 'April 2023',
    description: 'We locked eyes across a crowded room, and time simply stopped. It was the beginning of our forever.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'First Date',
    date: 'May 2023',
    description: 'Coffee turned into dinner, dinner turned into a walk under the stars. We just couldn\'t say goodbye.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'The Proposal',
    date: 'December 2024',
    description: 'Underneath a sky full of fireworks, a single question was asked, and an excited "Yes!" echoed into the night.',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    title: 'Engagement',
    date: 'February 2025',
    description: 'Celebrating our commitment with all our loved ones, the joy was palpable and the rings shone bright.',
    image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&q=80&w=800'
  }
];

export const LoveStoryTimeline: React.FC = () => {
  return (
    <section className="py-24 bg-charcoal relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="font-script text-5xl md:text-7xl text-gold-400 mb-4">Our Love Story</h2>
          <p className="font-sans text-gold-200 tracking-widest uppercase text-sm">How it all began</p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold-600/50 to-transparent hidden md:block" />

          {timelineEvents.map((event, index) => (
            <div key={event.id} className={`flex flex-col md:flex-row items-center justify-center mb-24 last:mb-0 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Content Box */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-5/12 px-4 md:px-8 mb-8 md:mb-0 relative"
              >
                <div className={`glass-card p-8 rounded-2xl border border-gold-600/20 relative group hover:border-gold-500/50 transition-colors duration-500 ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right text-center'}`}>
                  <span className="font-sans text-gold-500 text-sm tracking-widest uppercase mb-2 block">{event.date}</span>
                  <h3 className="font-serif text-3xl text-ivory mb-4">{event.title}</h3>
                  <p className="font-sans text-gray-300 leading-relaxed text-sm md:text-base">
                    {event.description}
                  </p>
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
                </div>
              </motion.div>

              {/* Center Dot */}
              <div className="w-2/12 flex justify-center relative hidden md:flex">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="w-6 h-6 rounded-full bg-charcoal border-4 border-gold-500 shadow-[0_0_15px_rgba(228,182,91,0.5)] z-10"
                />
              </div>

              {/* Image Box */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-5/12 px-4 md:px-8"
              >
                <div className="relative group overflow-hidden rounded-2xl shadow-2xl aspect-[4/3]">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
