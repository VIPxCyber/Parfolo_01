import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Instagram, Copy, Check, Send, Sparkles, MapPin, Briefcase } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setSentSuccess(false);

    const { name, email, message } = formData;

    if (!name.trim()) {
      setValidationError("Iltimos, ismingizni kiriting.");
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setValidationError("Iltimos, haqiqiy email manzilingizni kiriting.");
      return;
    }
    if (!message.trim()) {
      setValidationError("Iltimos, xabaringizni yozing.");
      return;
    }

    setIsSending(true);

    // Simulate server response delay
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      // Save message locally to a contact-form messages tray for the user's simulation
      const savedMessages = localStorage.getItem('umarbek_contact_form_submissions') || '[]';
      const messagesArray = JSON.parse(savedMessages);
      messagesArray.unshift({
        id: 'sub_' + Date.now(),
        name,
        email,
        message,
        date: new Date().toLocaleString()
      });
      localStorage.setItem('umarbek_contact_form_submissions', JSON.stringify(messagesArray));
    }, 1500);
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* LEFT COLUMN: CONTACT DETAILS */}
      <div className="lg:col-span-5 space-y-8">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 text-neutral-300 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span>MULOQOT UCHUN ESHIKLARIM OCHIQ</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight leading-tight">
            Keling, birga ajoyib loyihalar yarataylik!
          </h3>
          <p className="text-sm text-neutral-400 mt-2 font-sans leading-relaxed">
            Menga elektron pochta, telefon yoki Instagram orqali murojaat qilishingiz mumkin. Quyidagi tugmalar orqali kontaktlarimni nusxalab olishingiz ham juda oson.
          </p>
        </div>

        {/* Quick info row */}
        <div className="space-y-4 font-mono text-xs text-neutral-400 border-t border-neutral-900 pt-6">
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-neutral-500 shrink-0" />
            <span>Manzil: Toshkent, O'zbekiston</span>
          </div>
          <div className="flex items-center gap-3">
            <Briefcase className="w-4 h-4 text-neutral-500 shrink-0" />
            <span>Status: Robbit Akademiyasi talabasi</span>
          </div>
        </div>

        {/* Actionable Clipboard Copy Cards */}
        <div className="space-y-3">
          {/* Instagram */}
          <div className="flex items-center justify-between p-3.5 bg-neutral-950 border border-neutral-900 rounded-xl hover:border-neutral-800 transition-colors">
            <div className="flex items-center gap-3 truncate">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                <Instagram className="w-4 h-4 text-neutral-400" />
              </div>
              <div className="truncate">
                <span className="block text-[8px] font-mono text-neutral-600 uppercase">INSTAGRAM</span>
                <a 
                  href="https://instagram.com/_umar.cik_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-neutral-300 hover:text-white transition-colors hover:underline"
                >
                  _umar.cik_
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard('_umar.cik_', 'instagram')}
              className="p-2 text-neutral-500 hover:text-white rounded-lg hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-all shrink-0"
              title="Nusxalash"
            >
              {copiedField === 'instagram' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Email */}
          <div className="flex items-center justify-between p-3.5 bg-neutral-950 border border-neutral-900 rounded-xl hover:border-neutral-800 transition-colors">
            <div className="flex items-center gap-3 truncate">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                <Mail className="w-4 h-4 text-neutral-400" />
              </div>
              <div className="truncate">
                <span className="block text-[8px] font-mono text-neutral-600 uppercase">EMAIL MANZIL</span>
                <a 
                  href="mailto:u.bek7722@gmail.com" 
                  className="text-xs font-mono text-neutral-300 hover:text-white transition-colors hover:underline"
                >
                  u.bek7722@gmail.com
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard('u.bek7722@gmail.com', 'email')}
              className="p-2 text-neutral-500 hover:text-white rounded-lg hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-all shrink-0"
              title="Nusxalash"
            >
              {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center justify-between p-3.5 bg-neutral-950 border border-neutral-900 rounded-xl hover:border-neutral-800 transition-colors">
            <div className="flex items-center gap-3 truncate">
              <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                <Phone className="w-4 h-4 text-neutral-400" />
              </div>
              <div className="truncate">
                <span className="block text-[8px] font-mono text-neutral-600 uppercase">TELEFON RAQAM</span>
                <a 
                  href="tel:+998886540050" 
                  className="text-xs font-mono text-neutral-300 hover:text-white transition-colors hover:underline"
                >
                  +998 88 654 00 50
                </a>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard('+998886540050', 'phone')}
              className="p-2 text-neutral-500 hover:text-white rounded-lg hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-all shrink-0"
              title="Nusxalash"
            >
              {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: CONTACT FORM */}
      <div className="lg:col-span-7 bg-neutral-950 border border-neutral-900 p-6 md:p-8 rounded-2xl">
        <h4 className="text-md font-sans font-bold text-white mb-1 tracking-tight">Xabar qoldiring</h4>
        <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-6 border-b border-neutral-900 pb-3">ALOQA SHAKLI</p>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">Ismingiz</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Ismingizni kiriting..."
              className="w-full bg-neutral-900/40 border border-neutral-800 focus:border-white text-white rounded-lg px-4 py-2.5 text-xs font-sans focus:outline-none transition-colors placeholder-neutral-600"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">Email manzilingiz</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="example@gmail.com"
              className="w-full bg-neutral-900/40 border border-neutral-800 focus:border-white text-white rounded-lg px-4 py-2.5 text-xs font-sans focus:outline-none transition-colors placeholder-neutral-600"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-1.5">Sizning xabaringiz</label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Loyihangiz yoki taklifingiz haqida yozing..."
              className="w-full bg-neutral-900/40 border border-neutral-800 focus:border-white text-white rounded-lg px-4 py-2.5 text-xs font-sans focus:outline-none transition-colors resize-none placeholder-neutral-600"
            />
          </div>

          <AnimatePresence>
            {validationError && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-xs font-mono text-red-500 bg-red-950/20 border border-red-900/30 p-2.5 rounded-lg"
              >
                {validationError}
              </motion.div>
            )}

            {sentSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-xs font-mono text-green-400 bg-green-950/20 border border-green-900/30 p-3 rounded-lg flex flex-col gap-1"
              >
                <div className="font-bold flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Muvaffaqiyatli yuborildi!</span>
                </div>
                <span className="text-[10px] text-neutral-400">Xabaringiz saqlandi. Umarbek siz bilan tez orada bog'lanadi. Rahmat!</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={isSending}
            className="w-full py-3 bg-white text-black hover:bg-neutral-200 font-mono text-xs uppercase font-bold tracking-wider rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-xl"
          >
            {isSending ? (
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            {isSending ? "Yuborilmoqda..." : "Xabarni yuborish"}
          </button>
        </form>
      </div>
    </div>
  );
}
