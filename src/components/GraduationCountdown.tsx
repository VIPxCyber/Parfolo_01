import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Clock, Sparkles } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

export default function GraduationCountdown() {
  const targetDate = new Date('2026-08-17T02:00:00').getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, isCompleted: false };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-br from-neutral-950 via-black to-neutral-900 border border-green-500/30 rounded-xl p-5 shadow-2xl relative overflow-hidden group">
      {/* Background glow effects */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-green-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-green-500/20 transition-all duration-500" />
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-neutral-800/80 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-green-950/60 border border-green-500/40 flex items-center justify-center text-green-400 shrink-0">
            <GraduationCap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                ROBBIT AKADEMIYASI BITIRUVI
              </h4>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-sans">
              2026-yil 17-avgust soat 02:00 marosimiga qolgan vaqt:
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-950/40 border border-green-500/20 text-green-400 text-[10px] font-mono">
          <Clock className="w-3 h-3" />
          <span>JONLI SANOQ</span>
        </div>
      </div>

      {/* Countdown Timer Display */}
      {timeLeft.isCompleted ? (
        <div className="py-4 text-center space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-lg text-green-300 font-bold font-mono text-sm">
            <Sparkles className="w-4 h-4 text-green-400" />
            <span>ROBBIT AKADEMIYASI MUVAFFAQIYATLI BITIRILDI!</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center relative z-10">
          {/* Days */}
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-lg p-2.5 sm:p-3 relative overflow-hidden group/card hover:border-green-500/40 transition-colors">
            <span className="text-xl sm:text-3xl font-black font-mono text-white tracking-tight block">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mt-1">
              KUN
            </span>
          </div>

          {/* Hours */}
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-lg p-2.5 sm:p-3 relative overflow-hidden group/card hover:border-green-500/40 transition-colors">
            <span className="text-xl sm:text-3xl font-black font-mono text-white tracking-tight block">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mt-1">
              SOAT
            </span>
          </div>

          {/* Minutes */}
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-lg p-2.5 sm:p-3 relative overflow-hidden group/card hover:border-green-500/40 transition-colors">
            <span className="text-xl sm:text-3xl font-black font-mono text-white tracking-tight block">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mt-1">
              DAQIQA
            </span>
          </div>

          {/* Seconds */}
          <div className="bg-neutral-900/80 border border-green-500/30 rounded-lg p-2.5 sm:p-3 relative overflow-hidden group/card bg-green-950/10">
            <motion.span 
              key={timeLeft.seconds}
              initial={{ scale: 1.1, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="text-xl sm:text-3xl font-black font-mono text-green-400 tracking-tight block"
            >
              {String(timeLeft.seconds).padStart(2, '0')}
            </motion.span>
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-green-500/80 block mt-1">
              SONIYA
            </span>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-3 pt-2 flex items-center justify-between text-[10px] font-mono text-neutral-500 relative z-10">
        <span>📍 Robbit Academy, Toshkent</span>
        <span className="text-green-400/90 font-medium">🎓 Diplom Topshirish</span>
      </div>
    </div>
  );
}
