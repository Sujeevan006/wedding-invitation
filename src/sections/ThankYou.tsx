import React from 'react';
import { motion } from 'framer-motion';

export const ThankYou: React.FC = () => {
  return (
    <section className="h-screen relative flex items-center justify-center bg-black overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30" />
      
      {/* Soft central glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[500px] bg-gold-600/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none" />

      <div className="z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <p className="font-serif text-2xl md:text-3xl text-ivory/80 italic mb-8">
            "I have found the one whom my soul loves."
          </p>
          
          <h2 className="font-script text-6xl md:text-8xl text-gold-400 mb-12 text-glow-gold">
            Forever & Always
          </h2>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 bg-transparent rounded-full border border-gold-500 text-gold-200 hover:bg-gold-600/10 transition-colors font-sans text-sm tracking-widest uppercase"
            >
              See You At The Wedding
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
