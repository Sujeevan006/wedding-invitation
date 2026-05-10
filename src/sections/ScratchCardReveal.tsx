import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const ScratchCardReveal: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill canvas with gold foil style
    const img = new Image();
    img.src = 'https://www.transparenttextures.com/patterns/gold-scale.png'; // Add a pattern
    img.onload = () => {
      ctx.fillStyle = '#C5953F'; // Base gold
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      const pattern = ctx.createPattern(img, 'repeat');
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      // Add text on the foil
      ctx.fillStyle = '#5C3F18';
      ctx.font = '24px "Montserrat", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Scratch to Reveal', canvas.width / 2, canvas.height / 2);
    };

    // Fallback if image fails or before load
    ctx.fillStyle = '#C5953F';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#5C3F18';
    ctx.font = '24px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch to Reveal', canvas.width / 2, canvas.height / 2);
  }, []);

  const handleScratch = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    if (!isDrawing || isRevealed) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = (e as React.MouseEvent).clientX - rect.left;
      y = (e as React.MouseEvent).clientY - rect.top;
    }

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI * 2);
    ctx.fill();

    // Check how much is scratched
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) transparentPixels++;
    }

    const totalPixels = imageData.data.length / 4;
    if (transparentPixels / totalPixels > 0.4) {
      setIsRevealed(true);
    }
  };

  return (
    <section className="py-24 bg-charcoal relative flex items-center justify-center min-h-[60vh] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-600/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="font-script text-5xl md:text-6xl text-gold-400 mb-12">Save the Date</h2>
          
          <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] mx-auto rounded-xl overflow-hidden shadow-[0_0_50px_rgba(197,149,63,0.3)] border border-gold-600/30 bg-black/40 backdrop-blur-xl flex flex-col items-center justify-center p-8">
            {/* The revealed content */}
            <div className="text-center">
              <p className="font-serif text-3xl text-ivory mb-2">December 25th, 2026</p>
              <p className="font-sans text-gold-300 uppercase tracking-widest text-sm mb-8">at 4:00 PM</p>
              <p className="font-serif text-2xl text-ivory">The Grand Plaza</p>
              <p className="font-sans text-gray-400 text-sm mt-2">123 Romance Blvd, Love City</p>
            </div>

            {/* The scratchable canvas */}
            <motion.canvas
              ref={canvasRef}
              width={400}
              height={500}
              className={`absolute inset-0 cursor-pointer touch-none transition-opacity duration-1000 ${isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              onMouseDown={() => setIsDrawing(true)}
              onMouseUp={() => setIsDrawing(false)}
              onMouseLeave={() => setIsDrawing(false)}
              onMouseMove={handleScratch}
              onTouchStart={() => setIsDrawing(true)}
              onTouchEnd={() => setIsDrawing(false)}
              onTouchMove={handleScratch}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
