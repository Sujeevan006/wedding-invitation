import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DoorRevealProps {
  isOpen: boolean;
  onFullyOpen: () => void;
}

export const DoorReveal: React.FC<DoorRevealProps> = ({ isOpen, onFullyOpen }) => {
  const [showDoors, setShowDoors] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setShowDoors(false);
        onFullyOpen();
      }, 3000); // Wait for door animation + light effect
      return () => clearTimeout(timer);
    }
  }, [isOpen, onFullyOpen]);

  if (!showDoors) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex">
      {/* Light glow from inside */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute inset-0 bg-gold-200/40 mix-blend-screen z-10 blur-3xl"
          />
        )}
      </AnimatePresence>

      {/* Left Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpen ? '-100%' : 0 }}
        transition={{ duration: 2, ease: [0.64, 0, 0.78, 0] }}
        className="w-1/2 h-full bg-charcoal border-r-2 border-gold-600/50 relative shadow-2xl origin-left flex items-center justify-end overflow-hidden"
      >
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-24 rounded-full bg-gradient-to-b from-gold-400 via-gold-200 to-gold-600 shadow-[0_0_15px_rgba(228,182,91,0.5)]" />
        {/* Decorative panels */}
        <div className="absolute inset-4 border border-gold-800/30 rounded-lg pointer-events-none" />
        <div className="absolute inset-8 border border-gold-800/20 rounded-lg pointer-events-none" />
      </motion.div>

      {/* Right Door */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: isOpen ? '100%' : 0 }}
        transition={{ duration: 2, ease: [0.64, 0, 0.78, 0] }}
        className="w-1/2 h-full bg-charcoal border-l-2 border-gold-600/50 relative shadow-2xl origin-right flex items-center justify-start overflow-hidden"
      >
        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-24 rounded-full bg-gradient-to-b from-gold-400 via-gold-200 to-gold-600 shadow-[0_0_15px_rgba(228,182,91,0.5)]" />
        {/* Decorative panels */}
        <div className="absolute inset-4 border border-gold-800/30 rounded-lg pointer-events-none" />
        <div className="absolute inset-8 border border-gold-800/20 rounded-lg pointer-events-none" />
      </motion.div>
    </div>
  );
};
