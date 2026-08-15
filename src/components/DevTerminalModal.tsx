import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Send, Cpu, CheckCircle } from 'lucide-react';
import { playSound } from '../lib/audio';

interface DevTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LogEntry {
  command?: string;
  output: string | React.ReactNode;
  type?: 'input' | 'output' | 'system' | 'error';
}

export default function DevTerminalModal({ isOpen, onClose }: DevTerminalModalProps) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    { 
      type: 'system', 
      output: 'UMARBEK CLI SYSTEM v2.6.0 [ROBBIT ACADEMY PORTFOLIO]' 
    },
    { 
      type: 'system', 
      output: 'Dasturchi terminaliga xush kelibsiz. Mavjud buyruqlarni ko\'rish uchun "help" deb yozing.' 
    }
  ]);
  const [isMaximized, setIsMaximized] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    playSound('click');

    const newLogs: LogEntry[] = [...logs, { command: input, output: '', type: 'input' }];

    switch (cmd) {
      case 'help':
        newLogs.push({
          type: 'output',
          output: (
            <div className="space-y-1 text-xs text-neutral-300 font-mono my-1">
              <div><span className="text-green-400 font-bold">help</span> - Barcha mavjud buyruqlar ro'yxati</div>
              <div><span className="text-green-400 font-bold">about</span> - Umarbek haqida qisqacha ma'lumot</div>
              <div><span className="text-green-400 font-bold">graduation</span> - Robbit Akademiyasi bitiruv marosimi sanasi</div>
              <div><span className="text-green-400 font-bold">skills</span> - Dasturlash ko'nikmalari va steklar</div>
              <div><span className="text-green-400 font-bold">projects</span> - Loyihalar ro'yxati</div>
              <div><span className="text-green-400 font-bold">age</span> - Jonli yosh hisoblagichi ma'lumoti</div>
              <div><span className="text-green-400 font-bold">contact</span> - Aloqa ma'lumotlari va tarmoqlar</div>
              <div><span className="text-green-400 font-bold">clear</span> - Konsol oynasini tozalash</div>
            </div>
          )
        });
        break;

      case 'about':
        newLogs.push({
          type: 'output',
          output: 'Umarbek — 13 yoshli Full-Stack dasturchi. 2013-yil 24-iyunda tug\'ilgan. Robbit Akademiyasi talabasi. Bitiruv kuni: 2026-yil 17-avgust, soat 02:00.'
        });
        break;

      case 'graduation': {
        const target = new Date('2026-08-17T02:00:00').getTime();
        const diff = target - new Date().getTime();
        if (diff <= 0) {
          newLogs.push({
            type: 'output',
            output: '🎓 Robbit Akademiyasi bitiruv marosimi bo\'lib o\'tdi!'
          });
        } else {
          const d = Math.floor(diff / (1000 * 60 * 60 * 24));
          const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const s = Math.floor((diff % (1000 * 60)) / 1000);
          newLogs.push({
            type: 'output',
            output: `🎓 Robbit Akademiyasi bitiruvigacha: ${d} kun, ${h} soat, ${m} daqiqa va ${s} soniya qoldi! (2026-yil 17-avgust, 02:00)`
          });
        }
        break;
      }

      case 'skills':
        newLogs.push({
          type: 'output',
          output: (
            <div className="text-xs font-mono space-y-1 text-neutral-300">
              <div>• Frontend: React, TypeScript, Tailwind CSS, HTML5/CSS3</div>
              <div>• Backend: Node.js, Express, RESTful APIs, Python</div>
              <div>• Baza: PostgreSQL, MongoDB, Firebase</div>
              <div>• Asboblar: Git, GitHub, Vite, Vercel</div>
            </div>
          )
        });
        break;

      case 'projects':
        newLogs.push({
          type: 'output',
          output: 'Mavjud loyihalar: 1. Robbit E-Commerce, 2. Task Flow Pro, 3. DevPulse Analytics.'
        });
        break;

      case 'age':
        newLogs.push({
          type: 'output',
          output: `2013-yil 24-iyun -> Hozirgi yoshi: 13 yosh (Ayni vaqtda Robbit Akademiyasida ta'lim olmoqda).`
        });
        break;

      case 'contact':
        newLogs.push({
          type: 'output',
          output: (
            <div className="text-xs font-mono space-y-1">
              <div>• Instagram: <a href="https://instagram.com/_umar.cik_" target="_blank" rel="noopener noreferrer" className="text-white underline">@_umar.cik_</a></div>
              <div>• Email: <a href="mailto:u.bek7722@gmail.com" className="text-white underline">u.bek7722@gmail.com</a></div>
              <div>• Ta'lim: Robbit Academy, Toshkent</div>
            </div>
          )
        });
        break;

      case 'clear':
        setLogs([]);
        setInput('');
        return;

      default:
        newLogs.push({
          type: 'error',
          output: `Noma'lum buyruq: "${cmd}". Buyruqlar ro'yxatini ko'rish uchun "help" deb yozing.`
        });
        break;
    }

    setLogs(newLogs);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`w-full bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
            isMaximized ? 'max-w-6xl h-[90vh]' : 'max-w-2xl h-[480px]'
          }`}
        >
          {/* Terminal Window Titlebar */}
          <div className="bg-neutral-900/90 border-b border-neutral-800 px-4 py-3 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors" />
                <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors" />
                <button className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors" />
              </div>
              <div className="h-4 w-[1px] bg-neutral-800 mx-2" />
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <TerminalIcon className="w-3.5 h-3.5 text-green-400" />
                <span>umarbek@portfolio:~</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="text-neutral-500 hover:text-white p-1 rounded transition-colors"
              >
                {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={onClose}
                className="text-neutral-500 hover:text-white p-1 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Terminal Output Logs */}
          <div 
            ref={scrollRef}
            className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-3 bg-neutral-950 text-neutral-300 selection:bg-neutral-800 selection:text-white"
          >
            {logs.map((log, idx) => (
              <div key={idx} className="space-y-1">
                {log.command !== undefined && (
                  <div className="flex items-center gap-2 text-neutral-400">
                    <span className="text-green-400">umarbek@dev:~$</span>
                    <span className="text-white font-semibold">{log.command}</span>
                  </div>
                )}
                {log.output && (
                  <div className={`pl-4 leading-relaxed ${
                    log.type === 'error' 
                      ? 'text-red-400 border-l-2 border-red-500/50' 
                      : log.type === 'system'
                      ? 'text-neutral-500 italic'
                      : 'text-neutral-300'
                  }`}>
                    {log.output}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleCommand} className="border-t border-neutral-900 bg-neutral-950 p-3 flex items-center gap-2">
            <span className="text-green-400 font-mono text-xs pl-2">umarbek@dev:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Buyruqni yozing (masalan: help, skills, about)..."
              className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder-neutral-600"
            />
            <button
              type="submit"
              className="px-3 py-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 rounded text-xs font-mono flex items-center gap-1 transition-colors"
            >
              <span>Yuborish</span>
              <Send className="w-3 h-3" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
