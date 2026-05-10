import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const RSVP: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Add real submission logic here if needed
  };

  return (
    <section className="py-24 bg-[#151515] relative overflow-hidden">
      {/* Background elegant gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-rose-600/5 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-5xl md:text-7xl text-gold-400 mb-4">Be Our Guest</h2>
          <p className="font-sans text-gold-200 tracking-widest uppercase text-sm">Please RSVP by Nov 1st</p>
        </motion.div>

        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-12 rounded-3xl text-center border border-gold-500/30"
          >
            <h3 className="font-serif text-3xl text-ivory mb-4">Thank You!</h3>
            <p className="font-sans text-gray-300">We have received your response. We can't wait to see you!</p>
          </motion.div>
        ) : (
          <motion.form 
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="glass-card p-8 md:p-12 rounded-3xl border border-white/5 space-y-6"
          >
            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-gold-300 mb-2">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/30 border-b border-gold-600/30 px-4 py-3 text-ivory focus:outline-none focus:border-gold-500 transition-colors font-serif text-lg"
                placeholder="Jane Doe"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-sans text-xs tracking-widest uppercase text-gold-300 mb-2">Number of Guests</label>
                <select 
                  className="w-full bg-black/30 border-b border-gold-600/30 px-4 py-3 text-ivory focus:outline-none focus:border-gold-500 transition-colors font-serif text-lg appearance-none"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
              </div>

              <div>
                <label className="block font-sans text-xs tracking-widest uppercase text-gold-300 mb-2">Will you attend?</label>
                <select 
                  className="w-full bg-black/30 border-b border-gold-600/30 px-4 py-3 text-ivory focus:outline-none focus:border-gold-500 transition-colors font-serif text-lg appearance-none"
                >
                  <option value="yes">Joyfully Accept</option>
                  <option value="no">Regretfully Decline</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-sans text-xs tracking-widest uppercase text-gold-300 mb-2">Leave a Message (Optional)</label>
              <textarea 
                rows={3}
                className="w-full bg-black/30 border-b border-gold-600/30 px-4 py-3 text-ivory focus:outline-none focus:border-gold-500 transition-colors font-serif text-lg resize-none"
                placeholder="Can't wait to celebrate with you!"
              />
            </div>

            <div className="pt-6 text-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-gold-700 to-gold-500 text-charcoal font-bold tracking-widest uppercase text-sm rounded-full shadow-[0_0_20px_rgba(228,182,91,0.3)] hover:shadow-[0_0_30px_rgba(228,182,91,0.5)] transition-shadow"
              >
                Send RSVP
              </motion.button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
};
