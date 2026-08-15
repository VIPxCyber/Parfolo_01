import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Skill } from '../types';
import { Code2, Server, Layout, Settings, Search, CheckCircle, HelpCircle, AlertCircle } from 'lucide-react';

const SKILLS: Skill[] = [
  // Front-end
  { name: 'HTML5 / CSS3', category: 'Front-end', level: 90, icon: 'Layout' },
  { name: 'JavaScript (ES6+)', category: 'Front-end', level: 85, icon: 'Code2' },
  { name: 'TypeScript', category: 'Front-end', level: 80, icon: 'Code2' },
  { name: 'React (Hooks, Context)', category: 'Front-end', level: 85, icon: 'Layout' },
  { name: 'Tailwind CSS', category: 'Front-end', level: 90, icon: 'Layout' },
  
  // Back-end
  { name: 'Node.js', category: 'Back-end', level: 75, icon: 'Server' },
  { name: 'Express.js', category: 'Back-end', level: 80, icon: 'Server' },
  { name: 'REST API', category: 'Back-end', level: 85, icon: 'Server' },
  { name: 'PostgreSQL & SQL', category: 'Back-end', level: 70, icon: 'Server' },

  // Dizayn & Asboblar
  { name: 'Figma', category: 'Dizayn', level: 75, icon: 'Settings' },
  { name: 'Git & GitHub', category: 'Asboblar', level: 85, icon: 'Settings' },
  { name: 'VS Code', category: 'Asboblar', level: 95, icon: 'Settings' },
  { name: 'Linux Command Line', category: 'Asboblar', level: 70, icon: 'Settings' },
];

// Interactive Quiz Questions
interface QuizQuestion {
  question: string;
  options: string[];
  answerIdx: number;
}

const QUIZ_TOPICS: Record<string, QuizQuestion[]> = {
  javascript: [
    {
      question: "JavaScript'da 'const' orqali e'lon qilingan obyekt xususiyatlarini o'zgartirsa bo'ladimi?",
      options: ["Yo'q, mutlaqo o'zgartirib bo'lmaydi", "Ha, obyekt ichidagi xususiyatlarni o'zgartirsa bo'ladi", "Faqat strict rejim o'chiq bo'lsa"],
      answerIdx: 1
    },
    {
      question: "Qaysi metod massiv elementlarini bitta qiymatgacha jamlaydi (kamaytiradi)?",
      options: ["map()", "filter()", "reduce()"],
      answerIdx: 2
    },
    {
      question: "JavaScript qanday turdagi dasturlash tili hisoblanadi?",
      options: ["Single-threaded (Yakka oqimli)", "Multi-threaded (Ko'p oqimli)", "Faqat sinxron ishlovchi"],
      answerIdx: 0
    }
  ],
  react: [
    {
      question: "React'da state o'zgarganda nima sodir bo'ladi?",
      options: ["Butun sahifa qayta yuklanadi (Hard Reload)", "Komponent render qilinadi (Re-render)", "Faqat console.log ishlaydi"],
      answerIdx: 1
    },
    {
      question: "Qaysi Hook komponent xotirasida o'zgarmas qiymatni yoki elementga havolani saqlaydi?",
      options: ["useEffect", "useRef", "useState"],
      answerIdx: 1
    },
    {
      question: "React 18 versiyasida kiritilgan asosiy yangiliklardan biri nima?",
      options: ["Concurrent Rendering & Transition API", "Faqat Class komponentlar qo'llab-quvvatlanishi", "CSS-in-JS majburiy qilinishi"],
      answerIdx: 0
    }
  ]
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Quiz state
  const [activeQuizTopic, setActiveQuizTopic] = useState<string | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  // Filter skills
  const filteredSkills = SKILLS.filter(skill => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const startQuiz = (topic: string) => {
    setActiveQuizTopic(topic);
    setQuizStep(0);
    setScore(0);
    setQuizFinished(false);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (idx: number) => {
    if (selectedAnswer !== null) return; // Prevent multiple clicks
    setSelectedAnswer(idx);
    
    const questions = QUIZ_TOPICS[activeQuizTopic!];
    if (idx === questions[quizStep].answerIdx) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (quizStep < questions.length - 1) {
        setQuizStep(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        setQuizFinished(true);
      }
    }, 1200);
  };

  return (
    <div className="w-full space-y-12">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-6 border-b border-neutral-900">
        {/* Left tabs */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {['All', 'Front-end', 'Back-end', 'Dizayn', 'Asboblar'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs uppercase tracking-wider border transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-transparent text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700'
              }`}
            >
              {cat === 'All' ? 'Barchasi' : cat}
            </button>
          ))}
        </div>

        {/* Right Search Bar */}
        <div className="relative w-full md:w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-600">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Texnologiyalarni qidirish..."
            className="w-full bg-neutral-950 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-4 py-2 text-xs font-mono focus:outline-none transition-colors placeholder-neutral-600"
          />
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill, idx) => {
            // Select appropriate icon
            let IconComponent = Code2;
            if (skill.icon === 'Server') IconComponent = Server;
            else if (skill.icon === 'Layout') IconComponent = Layout;
            else if (skill.icon === 'Settings') IconComponent = Settings;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="bg-neutral-950 border border-neutral-900 p-5 rounded-xl flex flex-col justify-between group hover:border-neutral-700 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white group-hover:border-neutral-600 transition-colors">
                    <IconComponent className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[9px] font-mono text-neutral-500 uppercase border border-neutral-900 px-2 py-0.5 rounded">
                    {skill.category}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-sans font-bold text-white mb-2 tracking-tight">
                    {skill.name}
                  </h4>
                  
                  {/* Progress bar container */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono text-neutral-500">
                      <span>Daraja</span>
                      <span className="text-neutral-300 group-hover:text-white font-bold transition-colors">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-white rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* INTERACTIVE MINI QUIZ CORNER */}
      <div className="bg-neutral-950 border border-neutral-900 p-6 md:p-8 rounded-2xl relative overflow-hidden">
        {/* Ambient Grid overlay */}
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Column: Promotion */}
          <div className="md:col-span-5 space-y-4">
            <span className="bg-white text-black text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded">
              INTERAKTIV SINOV
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-snug">
              O'z bilimingizni sinab ko'ring!
            </h3>
            <p className="text-xs md:text-sm text-neutral-400 font-sans leading-relaxed">
              Dasturlash bo'yicha kichik testdan o'ting va o'z darajangizni Umarbekning ko'rsatkichlari bilan solishtiring. Mavzulardan birini tanlang va boshlang.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => startQuiz('javascript')}
                className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-500 text-xs font-mono text-white rounded-lg transition-colors uppercase font-bold tracking-wider"
              >
                JS bo'yicha Test
              </button>
              <button
                onClick={() => startQuiz('react')}
                className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-white text-xs font-mono text-white rounded-lg transition-colors uppercase font-bold tracking-wider"
              >
                React bo'yicha Test
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Quiz Box */}
          <div className="md:col-span-7 bg-neutral-900/40 border border-neutral-900 p-5 rounded-xl min-h-[220px] flex flex-col justify-between">
            {!activeQuizTopic ? (
              <div className="flex flex-col items-center justify-center text-center py-8 text-neutral-500">
                <HelpCircle className="w-12 h-12 text-neutral-700 mb-3" />
                <p className="text-xs font-mono uppercase tracking-wider">Hozircha test tanlanmadi</p>
                <p className="text-[11px] text-neutral-600 mt-1 max-w-[28ch]">Mavzulardan birini tanlab, interaktiv testni shu yerda o'ynashingiz mumkin!</p>
              </div>
            ) : quizFinished ? (
              /* RESULTS SCREEN */
              <div className="space-y-4 py-2 text-center">
                <div className="w-12 h-12 bg-neutral-900 rounded-full border border-neutral-800 flex items-center justify-center mx-auto text-white">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <h4 className="text-md font-sans font-bold text-white">Sizning natijangiz: {score} / 3</h4>
                <p className="text-xs text-neutral-400 font-sans leading-relaxed max-w-sm mx-auto">
                  {score === 3 
                    ? "Ajoyib! Siz barcha savollarga to'g'ri javob berdingiz. Siz ham Umarbek kabi kuchli bilimga egasiz!" 
                    : score === 2 
                    ? "Yaxshi natija! Bir oz takrorlash orqali yanada mukammal bo'lishingiz mumkin." 
                    : "Yomon emas! Umarbek bilan bog'laning, balki sizga bir oz maslahat bera olar."
                  }
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => startQuiz(activeQuizTopic)}
                    className="px-4 py-1.5 bg-white text-black text-[10px] font-mono font-bold uppercase rounded hover:bg-neutral-200 transition-colors"
                  >
                    Qaytadan urinish
                  </button>
                  <button
                    onClick={() => setActiveQuizTopic(null)}
                    className="px-4 py-1.5 bg-neutral-950 text-neutral-400 hover:text-white text-[10px] font-mono uppercase border border-neutral-800 rounded transition-colors"
                  >
                    Yopish
                  </button>
                </div>
              </div>
            ) : (
              /* ACTIVE QUESTION SCREEN */
              <div className="flex flex-col h-full justify-between space-y-4">
                <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500 uppercase tracking-widest pb-2 border-b border-neutral-900">
                  <span>Mavzu: {activeQuizTopic}</span>
                  <span>Savol {quizStep + 1} / 3</span>
                </div>

                <div className="py-2">
                  <h4 className="text-sm font-sans font-semibold text-white tracking-tight leading-relaxed">
                    {QUIZ_TOPICS[activeQuizTopic][quizStep].question}
                  </h4>
                </div>

                <div className="space-y-2">
                  {QUIZ_TOPICS[activeQuizTopic][quizStep].options.map((opt, idx) => {
                    let btnClass = 'border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white bg-neutral-950/40';
                    const isCorrect = idx === QUIZ_TOPICS[activeQuizTopic!][quizStep].answerIdx;
                    
                    if (selectedAnswer !== null) {
                      if (selectedAnswer === idx) {
                        btnClass = isCorrect 
                          ? 'border-green-500 text-green-400 bg-green-950/20 font-bold' 
                          : 'border-red-500 text-red-400 bg-red-950/20 font-bold';
                      } else if (isCorrect) {
                        btnClass = 'border-green-500 text-green-400 bg-green-950/10';
                      } else {
                        btnClass = 'border-neutral-900 text-neutral-600 opacity-45';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={selectedAnswer !== null}
                        onClick={() => handleAnswerSelect(idx)}
                        className={`w-full text-left p-3 rounded-lg border text-xs font-mono transition-all leading-normal ${btnClass}`}
                      >
                        {idx + 1}. {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
