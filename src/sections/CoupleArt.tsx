import React from 'react';
import { motion } from 'framer-motion';

export const CoupleArt: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-charcoal to-[#151515] relative overflow-hidden flex items-center justify-center min-h-[60vh]">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-600/5 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none" />

      {/* Floating Petals/Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 md:w-3 md:h-3 rounded-full bg-rose-400/30 blur-[1px]"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
              opacity: 0,
              rotate: 0,
            }}
            animate={{
              y: -100,
              opacity: [0, 1, 0],
              x: `calc(${Math.random() * 100}vw - 50vw)`,
              rotate: 360,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Heartbeat pulse effect behind the image */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rose-500/20 rounded-full blur-3xl pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="relative"
        >
          {/* We use an elegant abstract/minimal line art or silhouette for the couple */}
          <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border border-gold-600/30 p-4 relative flex items-center justify-center">
            {/* Using an elegant Unsplash placeholder that looks like a silhouette or romantic portrait */}
            <img 
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800" 
              alt="Couple Silhouette" 
              className="w-full h-full object-cover rounded-full mix-blend-lighten opacity-80"
            />
            {/* Circular rotating text or border effect */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-[1px] border-dashed border-gold-400/40"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 font-script text-4xl md:text-5xl text-ivory text-glow-gold"
        >
          Two hearts, one rhythm.
        </motion.p>
      </div>
    </section>
  );
};
