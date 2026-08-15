import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, Mail, Phone, Menu, X, ArrowUpRight, Code2, 
  Sparkles, Award, Star, ArrowDown, ExternalLink, ShieldCheck,
  Terminal, Volume2
} from 'lucide-react';

// Modular Subcomponents
import StudentIDCard from './components/StudentIDCard';
import ProjectShowcase from './components/ProjectShowcase';
import Guestbook from './components/Guestbook';
import ContactForm from './components/ContactForm';
import SideScrollWidgets from './components/SideScrollWidgets';
import DevTerminalModal from './components/DevTerminalModal';
import GraduationCountdown from './components/GraduationCountdown';

import { playSound } from './lib/audio';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Monitor scroll for header background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    playSound('click');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans flex flex-col justify-between overflow-x-hidden relative">
      
      {/* FLOATING FIXED SIDEBARS (DUAL SIDE SCROLL ANIMATIONS) */}
      <SideScrollWidgets onOpenTerminal={() => setTerminalOpen(true)} />

      {/* INTERACTIVE DEVELOPER TERMINAL MODAL */}
      <DevTerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />

      {/* HEADER / NAVIGATION */}
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-black/95 backdrop-blur-md border-neutral-900 py-3.5' 
          : 'bg-transparent border-transparent py-5'
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => {
              playSound('click');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="font-display text-sm font-black uppercase tracking-[0.3em] group-hover:text-neutral-300 transition-colors">UMARBEK</span>
            <span className="text-neutral-500 font-mono text-[9px] uppercase tracking-widest border border-neutral-800 px-1.5 py-0.5 rounded group-hover:border-neutral-600 transition-colors">
              STUDENT
            </span>
          </motion.div>

          {/* Desktop Navlinks */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider">
            {['tanishuv', 'loyihalar', 'mehmonlar-kitobi', 'aloqa'].map((sect) => (
              <button
                key={sect}
                onClick={() => scrollToSection(sect)}
                onMouseEnter={() => playSound('hover')}
                className="text-neutral-400 hover:text-white transition-colors relative group py-1"
              >
                {sect === 'tanishuv' ? 'Men haqimda' 
                 : sect === 'loyihalar' ? 'Loyihalar' 
                 : sect === 'mehmonlar-kitobi' ? 'Mehmonnoma' 
                 : 'Aloqa'}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => {
                playSound('click');
                setTerminalOpen(true);
              }}
              onMouseEnter={() => playSound('hover')}
              className="p-1.5 text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-600 rounded bg-neutral-950 transition-colors"
              title="Dev Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <a 
              href="https://instagram.com/_umar.cik_" 
              target="_blank" 
              rel="noopener noreferrer"
              onMouseEnter={() => playSound('hover')}
              className="p-1.5 text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-600 rounded bg-neutral-950 transition-colors"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              onClick={() => scrollToSection('aloqa')}
              onMouseEnter={() => playSound('hover')}
              className="px-4 py-1.5 bg-white text-black hover:bg-neutral-200 text-xs font-mono font-bold uppercase tracking-wider rounded transition-colors shadow-lg"
            >
              Bog'lanish
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => {
              playSound('click');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-2 text-neutral-400 hover:text-white rounded border border-neutral-800 bg-neutral-950 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[60px] bg-black z-30 border-t border-neutral-900 p-6 flex flex-col justify-between"
          >
            <div className="space-y-6 flex flex-col text-left">
              {['tanishuv', 'loyihalar', 'mehmonlar-kitobi', 'aloqa'].map((sect) => (
                <button
                  key={sect}
                  onClick={() => scrollToSection(sect)}
                  className="text-lg font-sans font-bold text-neutral-400 hover:text-white transition-colors py-2 border-b border-neutral-900/40 text-left"
                >
                  {sect === 'tanishuv' ? 'Men haqimda' 
                   : sect === 'loyihalar' ? 'Loyihalar' 
                   : sect === 'mehmonlar-kitobi' ? 'Mehmonlar Kitobi' 
                   : 'Aloqa'}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTerminalOpen(true);
                  }}
                  className="flex-1 py-3 bg-neutral-950 border border-neutral-800 rounded-lg flex items-center justify-center gap-2 text-neutral-300"
                >
                  <Terminal className="w-4 h-4" />
                  <span className="text-xs font-mono">Terminal CLI</span>
                </button>
                <a 
                  href="https://instagram.com/_umar.cik_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-neutral-950 border border-neutral-800 rounded-lg flex items-center justify-center gap-2 text-neutral-300"
                >
                  <Instagram className="w-4 h-4" />
                  <span className="text-xs font-mono">Instagram</span>
                </a>
              </div>
              <button
                onClick={() => scrollToSection('aloqa')}
                className="w-full py-3.5 bg-white text-black font-mono text-xs uppercase font-bold tracking-wider rounded-lg"
              >
                Bog'lanish
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION WITH MASSIVE TYPOGRAPHY */}
      <section className="relative min-h-screen flex flex-col justify-center pt-28 sm:pt-36 pb-16 overflow-hidden">
        {/* Abstract Background Accents */}
        <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-6 w-full relative z-10 flex flex-col gap-10 sm:gap-14">
          {/* Main Typography Rows */}
          <div className="flex flex-col select-none font-display gap-2 sm:gap-4">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-baseline justify-between gap-4"
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-none">
                UMARBEK
              </h1>
              <span className="hidden lg:block text-xs font-mono tracking-[0.3em] uppercase text-neutral-500 max-w-[200px] text-right leading-normal shrink-0">
                ROBBIT ACADEMY / PORTFOLIO '26
              </span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="flex items-center gap-4 sm:gap-6"
            >
              <div className="h-[2px] w-10 sm:w-20 md:w-28 bg-white shrink-0"></div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-none">
                DEVELOPER
              </h1>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex justify-between items-end gap-4"
            >
              <div className="hidden md:block max-w-[280px] text-xs text-neutral-400 font-sans leading-relaxed tracking-wide text-left">
                13 yoshli talaba va to'liq moslashuvchan veb-yechimlar yaratuvchi Full-Stack dasturchi.
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-stroke-white leading-none">
                CREATIVE
              </h1>
            </motion.div>
          </div>

          {/* Sub-hero Row for Action and ID Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-white/20 pt-8">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono">Faoliyat</span>
                <span className="text-xs text-green-400 font-mono flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  Ishga Tayyor / Available for Hire
                </span>
              </div>
              <p className="text-neutral-400 font-sans text-xs md:text-sm leading-relaxed max-w-lg">
                Ushbu sahifa orqali men o'rgangan bilimlarimni, yozgan kodlarimni va interaktiv loyihalarimni namoyish etib boraman. Har bir detal yuqori tezlikda yuklanish va mukammal dizayn bilan ishlangan.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => scrollToSection('loyihalar')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-6 py-3 bg-white text-black font-mono text-xs uppercase font-extrabold tracking-wider hover:bg-neutral-200 transition-all shadow-xl flex items-center gap-2 cursor-pointer"
                >
                  Loyihalarimni ko'rish
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('aloqa')}
                  onMouseEnter={() => playSound('hover')}
                  className="px-6 py-3 bg-neutral-950 border border-neutral-800 text-neutral-300 hover:text-white font-mono text-xs uppercase font-bold tracking-wider hover:border-neutral-500 transition-all flex items-center gap-2 cursor-pointer"
                >
                  Muloqot qilish
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-sm relative group">
                <StudentIDCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINERS WITH DUAL SIDE ENTRANCE ANIMATIONS */}
      <main className="max-w-5xl mx-auto px-6 w-full space-y-24 md:space-y-36 pb-24">

        {/* SECTION 1: MEN HAQIMDA */}
        <section id="tanishuv" className="scroll-mt-24 border-t border-white/20 pt-16 relative">
          
          {/* Side floating tech accents */}
          <div className="absolute -left-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;01&gt;
          </div>
          <div className="absolute -right-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;/01&gt;
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Header side */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-4 space-y-3 mb-2 lg:mb-0"
            >
              <span className="text-xs uppercase tracking-[0.4em] text-neutral-500 font-medium block">01 / TANISHUV</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase tracking-tight text-white leading-tight">
                MEN HAQIMDA
              </h2>
              <div className="h-[2px] w-16 bg-white mt-2" />
            </motion.div>

            {/* Description side */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-8 space-y-6"
            >
              <p className="text-neutral-300 font-sans text-sm md:text-base leading-relaxed">
                Men Umarbek, 2013-yil 24-iyunda O'zbekistonda tug'ilganman va hozirda 13 yoshdaman. Men yangi texnologiyalarga, tizimlar arxitekturasiga hamda funksional yechimlar yaratishga qiziqaman. Hozirda <strong>Robbit Akademiyasida</strong> Full-Stack dasturlash yo'nalishida tahsil olmoqdaman. Akademiya bitiruv marosimim <strong>2026-yil 17-avgust soat 02:00 da</strong> bo'lib o'tadi!
              </p>
              
              <p className="text-neutral-400 font-sans text-xs md:text-sm leading-relaxed">
                Mening maqsadim — shunchaki kod yozish emas, balki foydalanuvchilarning muammolarini osonlashtiradigan, yuqori tezlikda yuklanadigan, interaktiv va himoyalangan raqamli tajribalarni yaratishdir. Minimalizm va aniqlikka tayanib, ortiqcha yuklamalarsiz ishlaydigan asboblarni ishlab chiqishni yaxshi ko'raman.
              </p>

              {/* Personal details table */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-neutral-900 pt-6 font-mono text-xs">
                <div>
                  <span className="block text-neutral-600 uppercase tracking-wider text-[9px] mb-0.5">Tug'ilgan sana</span>
                  <span className="text-neutral-300">24-iyun, 2013-yil</span>
                </div>
                <div>
                  <span className="block text-neutral-600 uppercase tracking-wider text-[9px] mb-0.5">Hozirgi yosh</span>
                  <span className="text-neutral-300">13 yosh</span>
                </div>
                <div>
                  <span className="block text-neutral-600 uppercase tracking-wider text-[9px] mb-0.5">Ta'lim muassasasi</span>
                  <span className="text-neutral-300">Robbit Akademiyasi</span>
                </div>
                <div>
                  <span className="block text-neutral-600 uppercase tracking-wider text-[9px] mb-0.5">Bitiruv kuni</span>
                  <span className="text-green-400 font-bold">17-avgust, 2026 (02:00)</span>
                </div>
              </div>

              {/* Graduation Live Countdown Card */}
              <GraduationCountdown />
            </motion.div>

          </div>
        </section>

        {/* SECTION 2: LOYIHALAR */}
        <section id="loyihalar" className="scroll-mt-24 space-y-8 border-t border-white/20 pt-16 relative">
          
          <div className="absolute -left-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;02&gt;
          </div>
          <div className="absolute -right-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;/02&gt;
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-3"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-neutral-500 font-medium block">02 / ISHLARIM</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase tracking-tight text-white leading-tight">
              NAMOYISH LOYIHALARI
            </h2>
            <div className="h-[2px] w-16 bg-white mt-2" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            <ProjectShowcase />
          </motion.div>
        </section>

        {/* SECTION 3: MEHMONNOMA / FEEDBACK */}
        <section id="mehmonlar-kitobi" className="scroll-mt-24 space-y-8 border-t border-white/20 pt-16 relative">
          
          <div className="absolute -left-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;03&gt;
          </div>
          <div className="absolute -right-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;/03&gt;
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-3"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-neutral-500 font-medium block">03 / MEHMONLAR</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase tracking-tight text-white leading-tight">
              MEHMONLAR KITOBI
            </h2>
            <div className="h-[2px] w-16 bg-white mt-2" />
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-neutral-400 font-sans text-xs md:text-sm leading-relaxed max-w-2xl"
          >
            Sahifamga tashrif buyurganingizdan xursandman! O'z fikringiz, tilaklaringiz yoki tavsiyalaringizni quyidagi shakl orqali qoldiring. Bu xabarlar sahifada real vaqt rejimida saqlanadi.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            <Guestbook />
          </motion.div>
        </section>

        {/* SECTION 4: ALOQA */}
        <section id="aloqa" className="scroll-mt-24 space-y-8 border-t border-white/20 pt-16 relative">
          
          <div className="absolute -left-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;04&gt;
          </div>
          <div className="absolute -right-8 top-16 hidden lg:block text-neutral-800 font-mono text-xs font-bold select-none">
            &lt;/04&gt;
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-3"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-neutral-500 font-medium block">04 / ALOQA</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase tracking-tight text-white leading-tight">
              BOG'LANISH KANALLARI
            </h2>
            <div className="h-[2px] w-16 bg-white mt-2" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            <ContactForm />
          </motion.div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-neutral-900 bg-neutral-950/80 py-10 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-mono text-neutral-500">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-neutral-300 font-bold uppercase tracking-wider">UMARBEK</span>
            <span>Robbit Akademiyasi Talabasi Portfolio sayti.</span>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-neutral-400" />
            <span>Xavfsiz, modern va minimalist veb-sahifa — 2026.</span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="https://instagram.com/_umar.cik_" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a 
              href="mailto:u.bek7722@gmail.com" 
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
