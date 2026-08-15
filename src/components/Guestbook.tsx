import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GuestbookMessage } from '../types';
import { MessageSquare, Send, User, Trash, Check, AlertCircle } from 'lucide-react';

const SEED_MESSAGES: GuestbookMessage[] = [
  {
    id: 'seed-1',
    name: 'Asadbek',
    message: 'Umarbek, ajoyib portfolio bo\'lipti! Robbit akademiyasida birga o\'qiyotganimizdan juda mamnunman. Loyihalar juda interaktiv ekan, ayniqsa Al-Xorazmiy vizualizatori daxshat!',
    timestamp: '15.07.2026, 12:44'
  },
  {
    id: 'seed-2',
    name: 'Sardor aka (Mentor)',
    message: 'Juda minimalist va tushunarli dizayn. Kod yozish uslubing ham tartibli. Kelgusi loyihalarida va o\'qishlaringda omad tilayman, Umarbek. Faoliyatni to\'xtatmagan holda davom et!',
    timestamp: '14.07.2026, 18:30'
  },
  {
    id: 'seed-3',
    name: 'Madina',
    message: 'ID-karta juda ajoyib ishlangan, hayotiy taymer g\'oyasiga gap bo\'lishi mumkin emas. Omad!',
    timestamp: '13.07.2026, 09:15'
  }
];

export default function Guestbook() {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [name, setName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Load from local storage or seed
  useEffect(() => {
    const saved = localStorage.getItem('umarbek_guestbook_messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages(SEED_MESSAGES);
      localStorage.setItem('umarbek_guestbook_messages', JSON.stringify(SEED_MESSAGES));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!name.trim()) {
      setError('Iltimos, ismingizni kiriting.');
      return;
    }
    if (!messageText.trim()) {
      setError('Iltimos, xabaringizni yozing.');
      return;
    }

    const dateStr = new Date().toLocaleString('uz-UZ', {
      timeStyle: 'short',
      dateStyle: 'short',
      hour12: false
    });

    const newMessage: GuestbookMessage = {
      id: 'msg_' + Date.now(),
      name: name.trim(),
      message: messageText.trim(),
      timestamp: dateStr
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('umarbek_guestbook_messages', JSON.stringify(updated));

    // Clear form inputs
    setName('');
    setMessageText('');
    setSuccess(true);

    // Auto clear success message after 4s
    setTimeout(() => setSuccess(false), 4000);
  };

  const deleteMessage = (id: string) => {
    // Allows visitors to delete their own messages or seeded messages for flexibility
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    localStorage.setItem('umarbek_guestbook_messages', JSON.stringify(updated));
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8">
      {/* Form Area */}
      <div className="md:col-span-5 bg-neutral-950 border border-neutral-900 p-6 rounded-2xl h-fit">
        <h3 className="text-lg font-bold text-white mb-2 font-sans flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-neutral-400" />
          Fikr qoldirish
        </h3>
        <p className="text-xs text-neutral-500 font-mono mb-6 uppercase">MEHMONLAR KITOBI</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
              Ismingiz / Tahallusingiz
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-600">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masalan: Jamshid"
                className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-white text-white rounded-lg pl-10 pr-4 py-2.5 text-sm font-sans focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">
              Fikr-mulohaza yoki Tilak
            </label>
            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Fikringizni shu yerda qoldiring..."
              className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-white text-white rounded-lg px-4 py-2.5 text-sm font-sans focus:outline-none transition-colors resize-none"
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-xs font-mono text-red-500 bg-red-950/20 border border-red-900/30 p-2.5 rounded-lg flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
            
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-xs font-mono text-green-400 bg-green-950/20 border border-green-900/30 p-2.5 rounded-lg flex items-center gap-2"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Rahmat! Fikringiz muvaffaqiyatli qo'shildi.</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="w-full py-3 bg-white hover:bg-neutral-200 text-black font-mono text-xs uppercase font-bold tracking-wider rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
          >
            <Send className="w-3.5 h-3.5" />
            Xabarni yuborish
          </button>
        </form>
      </div>

      {/* Messages Feed Area */}
      <div className="md:col-span-7 space-y-4 max-h-[460px] overflow-y-auto pr-2">
        <div className="flex justify-between items-center border-b border-neutral-900 pb-3 mb-2">
          <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
            XABARLAR FEED ({messages.length})
          </span>
          <span className="text-[10px] font-mono text-neutral-600">
            LOCAL STORAGE PERSISTED
          </span>
        </div>

        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-neutral-950/40 border border-neutral-900 p-4.5 rounded-xl hover:border-neutral-800 transition-colors relative group"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-sm font-sans font-bold text-white flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-neutral-400" />
                      {m.name}
                    </h4>
                    <span className="text-[9px] font-mono text-neutral-600 mt-0.5 block">{m.timestamp}</span>
                  </div>
                  <button
                    onClick={() => deleteMessage(m.id)}
                    className="opacity-0 group-hover:opacity-100 text-neutral-700 hover:text-red-500 p-1 rounded hover:bg-neutral-900 transition-all absolute top-3 right-3"
                    title="Xabarni o'chirish"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs md:text-sm text-neutral-400 font-sans leading-relaxed break-words whitespace-pre-wrap">
                  {m.message}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
