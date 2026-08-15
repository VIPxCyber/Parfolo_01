import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUp, Volume2, VolumeX, Terminal, Instagram, 
  Sparkles, Shield, Compass 
} from 'lucide-react';
import { playSound, setSoundEnabled, getSoundEnabled } from '../lib/audio';

interface SideScrollWidgetsProps {
  onOpenTerminal: () => void;
}

export default function SideScrollWidgets({ onOpenTerminal }: SideScrollWidgetsProps) {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('tanishuv');
  const [soundOn, setSoundOn] = useState(true);

  const sections = [
    { id: 'tanishuv', label: '01', name: 'Tanishuv' },
    { id: 'loyihalar', label: '02', name: 'Loyihalar' },
    { id: 'mehmonlar-kitobi', label: '03', name: 'Mehmonnoma' },
    { id: 'aloqa', label: '04', name: 'Aloqa' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(100, Math.max(0, (currentScroll / (totalHeight || 1)) * 100));
      
      setScrollY(currentScroll);
      setScrollProgress(Math.round(progress));

      // Determine active section
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            if (activeSection !== sections[i].id) {
              setActiveSection(sections[i].id);
              playSound('section');
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const toggleSound = () => {
    const nextState = !soundOn;
    setSoundOn(nextState);
    setSoundEnabled(nextState);
    if (nextState) playSound('click');
  };

  const scrollToTop = () => {
    playSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    playSound('click');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showWidgets = scrollY > 120;

  return (
    <>
      {/* DESKTOP LEFT SIDEBAR (Fixed & Animated on Scroll) */}
      <AnimatePresence>
        {showWidgets && (
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ type: 'spring', damping: 20, stiffness: 120 }}
            className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-6 py-6 px-3 bg-black/80 backdrop-blur-xl border border-neutral-800/80 rounded-2xl shadow-2xl shadow-black/80"
          >
            {/* Top Indicator */}
            <div className="flex flex-col items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                {scrollProgress}%
              </span>
            </div>

            {/* Vertical Progress Line & Section Dots */}
            <div className="relative w-1 h-36 bg-neutral-900 rounded-full flex flex-col justify-between items-center py-1">
              {/* Animated Progress Fill */}
              <div 
                className="absolute top-0 w-full bg-gradient-to-b from-white to-neutral-400 rounded-full transition-all duration-150"
                style={{ height: `${scrollProgress}%` }}
              />

              {sections.map((sect) => {
                const isActive = activeSection === sect.id;
                return (
                  <button
                    key={sect.id}
                    onClick={() => scrollToSection(sect.id)}
                    onMouseEnter={() => playSound('hover')}
                    className="relative z-10 group flex items-center"
                    title={sect.name}
                  >
                    <span className={`w-3 h-3 rounded-full border transition-all duration-300 flex items-center justify-center ${
                      isActive 
                        ? 'bg-white border-white scale-125 shadow-[0_0_10px_rgba(255,255,255,0.8)]' 
                        : 'bg-neutral-950 border-neutral-700 hover:border-neutral-400'
                    }`}>
                      {isActive && <span className="w-1 h-1 bg-black rounded-full" />}
                    </span>

                    {/* Hover Tooltip on Left */}
                    <span className="absolute left-6 ml-2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-white font-mono text-[10px] px-2 py-1 rounded border border-neutral-800 whitespace-nowrap pointer-events-none uppercase tracking-wider">
                      {sect.label} {sect.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Vertical Label */}
            <div className="writing-mode-vertical text-[9px] font-mono tracking-[0.3em] uppercase text-neutral-500 font-semibold select-none rotate-180 py-2">
              UMARBEK <span className="text-white">//</span> PORTFOLIO
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP RIGHT SIDEBAR (Fixed & Animated on Scroll) */}
      <AnimatePresence>
        {showWidgets && (
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ type: 'spring', damping: 20, stiffness: 120 }}
            className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4 py-5 px-3 bg-black/80 backdrop-blur-xl border border-neutral-800/80 rounded-2xl shadow-2xl shadow-black/80"
          >
            {/* Sound Effect Toggle */}
            <button
              onClick={toggleSound}
              onMouseEnter={() => playSound('hover')}
              className={`p-2.5 rounded-xl border transition-all duration-200 group relative ${
                soundOn 
                  ? 'bg-neutral-900 border-neutral-700 text-white hover:border-white' 
                  : 'bg-neutral-950 border-neutral-900 text-neutral-600 hover:text-neutral-400'
              }`}
              title={soundOn ? 'Ovozni o\'chirish' : 'Ovozni yoqish'}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-neutral-300 font-mono text-[9px] px-2 py-1 rounded border border-neutral-800 whitespace-nowrap pointer-events-none">
                {soundOn ? 'Ovoz: Yoqilgan' : 'Ovoz: O\'chirilgan'}
              </span>
            </button>

            {/* Developer Console Modal Trigger */}
            <button
              onClick={() => {
                playSound('click');
                onOpenTerminal();
              }}
              onMouseEnter={() => playSound('hover')}
              className="p-2.5 bg-neutral-900 border border-neutral-800 hover:border-white text-neutral-300 hover:text-white rounded-xl transition-all duration-200 group relative"
              title="Terminal Konsolni ochish"
            >
              <Terminal className="w-4 h-4" />
              <span className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-neutral-300 font-mono text-[9px] px-2 py-1 rounded border border-neutral-800 whitespace-nowrap pointer-events-none">
                Dev Terminal
              </span>
            </button>

            {/* Instagram Link */}
            <a
              href="https://instagram.com/_umar.cik_"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playSound('hover')}
              className="p-2.5 bg-neutral-900 border border-neutral-800 hover:border-white text-neutral-300 hover:text-white rounded-xl transition-all duration-200 group relative"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
              <span className="absolute right-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-neutral-300 font-mono text-[9px] px-2 py-1 rounded border border-neutral-800 whitespace-nowrap pointer-events-none">
                Instagram Profile
              </span>
            </a>

            <div className="w-6 h-[1px] bg-neutral-800 my-1" />

            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              onMouseEnter={() => playSound('hover')}
              className="p-3 bg-white text-black hover:bg-neutral-200 rounded-xl transition-all duration-200 shadow-lg group relative flex flex-col items-center gap-1"
              title="Yuqoriga qaytish"
            >
              <ArrowUp className="w-4 h-4 font-bold" />
              <span className="text-[8px] font-mono font-black">{scrollProgress}%</span>
              <span className="absolute right-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-white font-mono text-[9px] px-2 py-1 rounded border border-neutral-800 whitespace-nowrap pointer-events-none">
                Yuqoriga Qaytish
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE FLOATING BAR (Appears on small screens when scrolling down) */}
      <AnimatePresence>
        {showWidgets && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 xl:hidden flex items-center gap-3 px-4 py-2.5 bg-black/90 backdrop-blur-md border border-neutral-800 rounded-full shadow-2xl shadow-black"
          >
            {/* Progress Badge */}
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-white pr-2 border-r border-neutral-800">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>{scrollProgress}%</span>
            </div>

            {/* Terminal Button */}
            <button
              onClick={() => {
                playSound('click');
                onOpenTerminal();
              }}
              className="p-1.5 text-neutral-400 hover:text-white"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className="p-1.5 text-neutral-400 hover:text-white"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Scroll Top */}
            <button
              onClick={scrollToTop}
              className="p-1.5 bg-white text-black rounded-full font-bold"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
