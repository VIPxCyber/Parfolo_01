import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, RefreshCw, Calendar, Cpu, Clock, Award, ShieldAlert } from 'lucide-react';

export default function StudentIDCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [liveAge, setLiveAge] = useState({ years: 13, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [localTime, setLocalTime] = useState('');
  const [showQrAlert, setShowQrAlert] = useState(false);

  // Live Age Calculation (Born June 24, 2013)
  useEffect(() => {
    const birthday = new Date('2013-06-24T00:00:00');
    
    const interval = setInterval(() => {
      const now = new Date();
      const diffMs = now.getTime() - birthday.getTime();
      
      const msPerYear = 1000 * 60 * 60 * 24 * 365.25;
      const msPerDay = 1000 * 60 * 60 * 24;
      const msPerHour = 1000 * 60 * 60;
      const msPerMinute = 1000 * 60;
      
      const years = Math.floor(diffMs / msPerYear);
      const remainingMsAfterYears = diffMs % msPerYear;
      
      const days = Math.floor(remainingMsAfterYears / msPerDay);
      const remainingMsAfterDays = remainingMsAfterYears % msPerDay;
      
      const hours = Math.floor(remainingMsAfterDays / msPerHour);
      const remainingMsAfterHours = remainingMsAfterDays % msPerHour;
      
      const minutes = Math.floor(remainingMsAfterHours / msPerMinute);
      const remainingMsAfterMinutes = remainingMsAfterHours % msPerMinute;
      
      const seconds = Math.floor(remainingMsAfterMinutes / 1000);
      
      setLiveAge({ years, days, hours, minutes, seconds });
      
      // Update local time
      const formatter = new Intl.DateTimeFormat('uz-UZ', {
        timeStyle: 'medium',
        dateStyle: 'medium',
        timeZone: 'Asia/Tashkent',
      });
      setLocalTime(formatter.format(now));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[280px] perspective-1000">
      <AnimatePresence initial={false} mode="wait">
        {!isFlipped ? (
          /* FRONT SIDE */
          <motion.div
            key="front"
            initial={{ rotateY: -180, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 180, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full bg-neutral-950 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl shadow-white/5"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Grid Pattern overlay */}
            <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
            
            {/* Top header */}
            <div className="relative z-10 flex justify-between items-center border-b border-neutral-800 pb-3">
              <div>
                <h4 className="text-xs font-mono tracking-[0.2em] text-neutral-400">ROBBIT ACADEMY</h4>
                <p className="text-[9px] font-mono text-neutral-500">STUDENT IDENTIFICATION</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span className="text-[10px] font-mono tracking-wider text-neutral-300">FAOL</span>
              </div>
            </div>

            {/* Profile body */}
            <div className="relative z-10 flex gap-4 my-auto items-center">
              {/* Profile Avatar Frame */}
              <div className="relative group cursor-pointer">
                <div className="w-20 h-20 bg-neutral-900 border border-neutral-700 rounded-xl flex items-center justify-center font-serif text-3xl font-semibold text-white overflow-hidden transition-all duration-300 group-hover:border-white">
                  <span>U</span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-1">
                    <span className="text-[9px] font-mono tracking-tighter">UMARBEK</span>
                  </div>
                </div>
                {/* Visual tech line decorations */}
                <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white" />
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white" />
              </div>

              {/* Bio details */}
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider">TALABA</div>
                <h3 className="text-xl font-sans font-bold tracking-tight text-white leading-tight">Umarbek</h3>
                <p className="text-xs font-mono text-neutral-400 mt-0.5">Full-Stack Dasturchi</p>
                
                {/* Tech specifications mini grid */}
                <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-neutral-900 text-[10px] font-mono text-neutral-500">
                  <div>
                    <span className="block text-[8px] text-neutral-600">ID RAQAM</span>
                    <span className="text-neutral-300">RA-2013-0624</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-neutral-600">BITIRUV KUNI</span>
                    <span className="text-neutral-300 text-green-400 font-bold">17.08.2026 (02:00)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer row */}
            <div className="relative z-10 flex justify-between items-end border-t border-neutral-900 pt-3">
              <div className="flex gap-4">
                <button
                  onClick={() => setIsFlipped(true)}
                  className="flex items-center gap-1 text-[10px] font-mono text-neutral-400 hover:text-white transition-colors border border-neutral-800 hover:border-neutral-700 bg-neutral-900/50 px-2 py-1 rounded"
                >
                  <RefreshCw className="w-3 h-3 animate-spin-slow" />
                  Batafsil ma'lumot
                </button>
              </div>
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => setShowQrAlert(true)}>
                <QrCode className="w-6 h-6 text-neutral-400 hover:text-white transition-colors" />
                <div className="hidden sm:block text-right">
                  <div className="text-[8px] font-mono text-neutral-600">SCAN CARD</div>
                  <div className="text-[9px] font-mono text-neutral-400">VERIFY PORTFOLIO</div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* BACK SIDE */
          <motion.div
            key="back"
            initial={{ rotateY: 180, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -180, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full bg-neutral-950 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl shadow-white/5"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Grid Pattern overlay */}
            <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
            
            {/* Top Back Header */}
            <div className="relative z-10 flex justify-between items-center border-b border-neutral-800 pb-2">
              <div>
                <h4 className="text-xs font-mono tracking-[0.2em] text-neutral-400">TIZIM STATISTIKASI</h4>
              </div>
              <button
                onClick={() => setIsFlipped(false)}
                className="flex items-center gap-1 text-[10px] font-mono text-neutral-400 hover:text-white transition-colors border border-neutral-800 px-2 py-0.5 rounded bg-neutral-900"
              >
                Orqaga
              </button>
            </div>

            {/* Back Stats Grid */}
            <div className="relative z-10 my-auto space-y-2.5">
              {/* Dynamic Age Counter */}
              <div className="bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-900/80">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-500 mb-1">
                  <Clock className="w-3.5 h-3.5 text-neutral-400" />
                  <span>DYNAMIK HAYOTIY KRONOMETR</span>
                </div>
                <div className="font-mono text-xs text-white grid grid-cols-5 gap-1 text-center">
                  <div className="bg-neutral-950 p-1 rounded border border-neutral-800">
                    <span className="block text-[14px] font-bold text-white">{liveAge.years}</span>
                    <span className="text-[7px] text-neutral-500 uppercase">YOSH</span>
                  </div>
                  <div className="bg-neutral-950 p-1 rounded border border-neutral-800">
                    <span className="block text-[14px] font-bold text-white">{liveAge.days}</span>
                    <span className="text-[7px] text-neutral-500 uppercase">KUN</span>
                  </div>
                  <div className="bg-neutral-950 p-1 rounded border border-neutral-800">
                    <span className="block text-[14px] font-bold text-white">{liveAge.hours.toString().padStart(2, '0')}</span>
                    <span className="text-[7px] text-neutral-500 uppercase">SOAT</span>
                  </div>
                  <div className="bg-neutral-950 p-1 rounded border border-neutral-800">
                    <span className="block text-[14px] font-bold text-white">{liveAge.minutes.toString().padStart(2, '0')}</span>
                    <span className="text-[7px] text-neutral-500 uppercase">DAQ</span>
                  </div>
                  <div className="bg-neutral-950 p-1 rounded border border-neutral-800">
                    <span className="block text-[14px] font-bold text-white text-neutral-300">{liveAge.seconds.toString().padStart(2, '0')}</span>
                    <span className="text-[7px] text-neutral-500 uppercase text-neutral-400">SON</span>
                  </div>
                </div>
              </div>

              {/* General Metadata */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-neutral-400">
                <div className="bg-neutral-900/40 p-2 rounded border border-neutral-900/80 flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <div>
                    <span className="block text-[8px] text-neutral-600">TUG'ILGAN SANA</span>
                    <span className="text-neutral-300">24.06.2013</span>
                  </div>
                </div>
                <div className="bg-neutral-900/40 p-2 rounded border border-neutral-900/80 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <div>
                    <span className="block text-[8px] text-neutral-600">BITIRUV MAROSIMI</span>
                    <span className="text-green-400 font-bold">17.08.2026 02:00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Back Footer */}
            <div className="relative z-10 border-t border-neutral-900 pt-2 flex justify-between items-center">
              <span className="text-[9px] font-mono text-neutral-600">TASHKENT, UZBEKISTAN</span>
              <span className="text-[10px] font-mono text-neutral-300 truncate max-w-[200px]">{localTime || 'Hozirgi vaqt...'}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QR code scanning simulation overlay */}
      <AnimatePresence>
        {showQrAlert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl max-w-sm w-full relative text-center"
            >
              <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center mx-auto mb-4 text-white">
                <QrCode className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Noyob Talaba QR-kodi</h3>
              <p className="text-xs text-neutral-400 font-mono mb-4 leading-relaxed">
                Ushbu ID Card Umarbek uchun maxsus tasdiqlangan. Robbit Akademiyasi va barcha portfolio ma'lumotlari haqiqiy va mukammal integratsiyaga ega.
              </p>
              
              <div className="w-40 h-40 bg-white p-2.5 rounded-xl mx-auto mb-5 border-2 border-neutral-800 flex items-center justify-center">
                {/* Simulated B&W stylized custom visual grid representing a QR code */}
                <div className="w-full h-full bg-grid relative flex flex-wrap gap-[2px]">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-[11%] h-[11%] rounded-[1px] ${
                        (i % 3 === 0 || i % 7 === 0 || (i > 12 && i < 24) || i === 0 || i === 7 || i === 56 || i === 63) 
                          ? 'bg-neutral-950' 
                          : 'bg-neutral-100'
                      }`}
                    />
                  ))}
                  {/* Eye boxes for QR simulation */}
                  <div className="absolute top-1 left-1 w-8 h-8 border-4 border-neutral-950 bg-white p-1">
                    <div className="w-full h-full bg-neutral-950" />
                  </div>
                  <div className="absolute top-1 right-1 w-8 h-8 border-4 border-neutral-950 bg-white p-1">
                    <div className="w-full h-full bg-neutral-950" />
                  </div>
                  <div className="absolute bottom-1 left-1 w-8 h-8 border-4 border-neutral-950 bg-white p-1">
                    <div className="w-full h-full bg-neutral-950" />
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowQrAlert(false)}
                className="w-full py-2 bg-white text-black font-mono text-xs uppercase font-bold tracking-wider rounded-lg border hover:bg-neutral-200 transition-colors"
              >
                Yopish
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
