import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOpen: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpen }) => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-charcoal">
      {/* Background with glowing effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-rose-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gold-400/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />
      </div>

      <div className="z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-gold-400 tracking-[0.3em] text-sm md:text-base uppercase mb-6 font-sans">
            You are invited to witness
          </h2>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="font-script text-6xl md:text-8xl lg:text-9xl text-ivory mb-8 text-glow-gold"
        >
          Elias & Isabella
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-serif text-xl md:text-2xl text-ivory/80 italic mb-12"
        >
          Two souls, one beautiful journey.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          onClick={onOpen}
          className="relative group px-8 py-4 bg-transparent overflow-hidden rounded-full border border-gold-500/50 hover:border-gold-400 transition-colors duration-300"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-gold-600/20 to-gold-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative z-10 text-gold-200 font-sans tracking-widest text-sm uppercase">
            Open Our Love Story
          </span>
        </motion.button>
      </div>

      {/* Floating particles could be added here using a canvas or simple divs */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.5 + 0.3,
            }}
            animate={{
              y: [null, Math.random() * -500],
              opacity: [null, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </section>
  );
};
