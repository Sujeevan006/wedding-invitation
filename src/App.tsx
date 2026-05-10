import { useState, useEffect } from 'react';
import { Hero } from './sections/Hero';
import { DoorReveal } from './sections/DoorReveal';
import { ScratchCardReveal } from './sections/ScratchCardReveal';
import { LoveStoryTimeline } from './sections/LoveStoryTimeline';
import { CoupleArt } from './sections/CoupleArt';
import { Celebration } from './sections/Celebration';
import { Gallery } from './sections/Gallery';
import { EventDetails } from './sections/EventDetails';
import { RSVP } from './sections/RSVP';
import { Blessings } from './sections/Blessings';
import { ThankYou } from './sections/ThankYou';
import { AudioPlayer } from './components/AudioPlayer';

function App() {
  const [isDoorOpen, setIsDoorOpen] = useState(false);
  const [isFullyOpen, setIsFullyOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Custom cursor code (optional luxury touch)
    const cursor = document.getElementById('custom-cursor');
    const updateCursor = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  const handleOpen = () => {
    setIsDoorOpen(true);
    // Instantly hide hero and show content behind the doors
    setShowContent(true);
  };

  const handleFullyOpen = () => {
    setIsFullyOpen(true);
  };

  return (
    <div className="bg-charcoal min-h-screen text-ivory selection:bg-gold-500/30 font-sans">
      {/* Custom glowing cursor */}
      <div 
        id="custom-cursor" 
        className="fixed w-8 h-8 rounded-full border border-gold-400/50 pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-screen transition-transform duration-100 ease-out hidden md:block" 
      />

      <AudioPlayer />

      {!showContent && (
        <Hero onOpen={handleOpen} />
      )}

      {isDoorOpen && !isFullyOpen && (
        <DoorReveal isOpen={isDoorOpen} onFullyOpen={handleFullyOpen} />
      )}

      {showContent && (
        <main className={`transition-opacity duration-1000 ${isFullyOpen ? 'opacity-100' : 'opacity-0'}`}>
          <ScratchCardReveal />
          <LoveStoryTimeline />
          <CoupleArt />
          <Gallery />
          <Celebration />
          <EventDetails />
          <RSVP />
          <Blessings />
          <ThankYou />
        </main>
      )}
    </div>
  );
}

export default App;
