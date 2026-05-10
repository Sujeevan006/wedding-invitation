import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export const Celebration: React.FC = () => {
  const handleCelebrate = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#C5953F', '#E4B65B', '#fff1f2', '#f43f5e']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#C5953F', '#E4B65B', '#fff1f2', '#f43f5e']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="z-10 text-center"
      >
        <h2 className="font-script text-5xl md:text-7xl text-ivory mb-8">Join the Joy</h2>
        <motion.button
          onClick={handleCelebrate}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-10 py-5 rounded-full bg-gold-600/20 border border-gold-500 hover:bg-gold-600/40 transition-colors duration-300 group overflow-hidden shadow-[0_0_20px_rgba(228,182,91,0.2)] hover:shadow-[0_0_30px_rgba(228,182,91,0.5)]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
          <span className="font-sans text-gold-200 uppercase tracking-[0.2em] text-sm md:text-base relative z-10">
            Celebrate With Us
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
};
