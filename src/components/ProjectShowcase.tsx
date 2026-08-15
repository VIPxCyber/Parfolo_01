import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { 
  Play, Pause, RotateCcw, Plus, Trash, Check, Zap, ExternalLink, 
  Terminal, Sparkles, Code2, ArrowRight, Eye, RefreshCw, X 
} from 'lucide-react';

const PROJECTS: Project[] = [
  {
    id: 'robbit-task',
    title: 'Robbit Planner',
    description: 'Robbit akademiyasi talabalari uchun dars va vazifalarni rejalashtirish tizimi.',
    longDescription: 'Ushbu loyiha talabalarga o\'quv topshiriqlarini boshqarish, kunlik maqsadlarni belgilash va ularni vaqt bo\'yicha tartiblash imkonini beradi. Minimalist qora-oq dizayni dars jarayonidan chalg\'itmaslik uchun yaratilgan.',
    category: 'Web',
    tags: ['React', 'TypeScript', 'LocalStorage', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=600&auto=format&fit=crop',
    hasSandbox: true
  },
  {
    id: 'pomodoro-mono',
    title: 'Interaktiv Pomodoro Clock',
    description: 'Fokusni saqlash va vaqtni boshqarish uchun audio signallarga ega minimal taymer.',
    longDescription: 'Pomodoro texnikasi asosida yaratilgan interaktiv taymer. Unda diqqatni jamlash (Focus) va qisqa tanaffus (Break) bosqichlari uchun moslashtirilgan rejimlar, shuningdek Web Audio API orqali sintez qilinadigan tovushli bildirishnomalar mavjud.',
    category: 'Tool',
    tags: ['React', 'Web Audio API', 'Timer', 'Interaktiv'],
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=600&auto=format&fit=crop',
    hasSandbox: true
  },
  {
    id: 'sort-visualizer',
    title: 'Xorazmiy Algoritm Visualizer',
    description: 'Saralash algoritmlarini real vaqt rejimida dinamik vizuallashtiruvchi loyiha.',
    longDescription: 'Buyuk alloma Al-Xorazmiy nomi bilan atalgan ushbu ilova algoritm qadamlarini bitta-bitta tushuntiradi. Bubble Sort algoritmida massiv elementlarining o\'rin almashishini vizual ravishda kuzatishingiz mumkin.',
    category: 'Algorithm',
    tags: ['React', 'Algorithms', 'Visualizer', 'Math'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop',
    hasSandbox: true
  },
  {
    id: 'brutalist-markdown',
    title: 'Brutalist Markdown Reader',
    description: 'Dasturchilar va talabalar uchun tezkorshoshilinch markdown muharriri.',
    longDescription: 'Markdown formatidagi matnlarni chiroyli, brutalist qora-oq shaklga keltiruvchi konverter va tahrirlovchi kontseptual asbob.',
    category: 'Design',
    tags: ['Design System', 'Typography', 'Monochrome'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop',
    hasSandbox: false
  }
];

export default function ProjectShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [sandboxProject, setSandboxProject] = useState<Project | null>(null);

  // Filter projects based on category
  const filteredProjects = selectedCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div className="w-full">
      {/* Category selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {['All', 'Web', 'Tool', 'Algorithm', 'Design'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-lg font-mono text-xs uppercase tracking-wider border transition-all duration-200 ${
              selectedCategory === cat 
                ? 'bg-white text-black border-white' 
                : 'bg-transparent text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-500'
            }`}
          >
            {cat === 'All' ? 'Barchasi' : cat === 'Web' ? 'Veb-Ilova' : cat === 'Tool' ? 'Asbob' : cat === 'Algorithm' ? 'Algoritm' : 'Dizayn'}
          </button>
        ))}
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="group relative bg-neutral-950 border border-neutral-900 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Project Cover Image / Visual Grid */}
            <div className="relative h-48 bg-neutral-900 overflow-hidden border-b border-neutral-900">
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-10" />
              {/* Fallback pattern or real photo */}
              <img 
                src={project.image} 
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
              />
              {/* Category Pill */}
              <span className="absolute top-4 left-4 z-20 bg-black/85 border border-neutral-800 text-neutral-300 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded">
                {project.category}
              </span>

              {/* Sandbox indicator pill if available */}
              {project.hasSandbox && (
                <span className="absolute top-4 right-4 z-20 bg-white text-black text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 shadow-md">
                  <Zap className="w-3 h-3 fill-current" />
                  Interaktiv
                </span>
              )}
            </div>

            {/* Content area */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight mb-2 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-400 mb-4 font-sans line-clamp-2">
                  {project.description}
                </p>

                {/* Tags row */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map(t => (
                    <span key={t} className="text-[10px] font-mono bg-neutral-900 text-neutral-400 px-2.5 py-0.5 rounded border border-neutral-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setActiveProject(project)}
                  className="flex-1 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-800 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Tafsilotlar
                </button>
                {project.hasSandbox && (
                  <button
                    onClick={() => setSandboxProject(project)}
                    className="flex-1 py-2.5 bg-white hover:bg-neutral-200 text-black rounded-lg text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors shadow-lg"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Sinab ko'rish
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* DETAIL MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 20, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.95 }}
              className="bg-neutral-950 border border-neutral-800 p-6 md:p-8 rounded-2xl max-w-2xl w-full relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-full bg-neutral-900 border border-neutral-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-4">
                <span className="text-xs font-mono text-neutral-400 border border-neutral-800 px-2 py-0.5 rounded uppercase">
                  {activeProject.category} Loyihasi
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-sans font-bold text-white mb-4 tracking-tight leading-tight">
                {activeProject.title}
              </h3>

              <div className="relative h-64 bg-neutral-900 rounded-xl overflow-hidden mb-6 border border-neutral-800">
                <img 
                  src={activeProject.image} 
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-50"
                />
              </div>

              <div className="prose prose-invert max-w-none text-neutral-300 space-y-4">
                <p className="text-sm md:text-base leading-relaxed font-sans">
                  {activeProject.longDescription}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-900">
                <h4 className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-3">Texnologiyalar</h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map(t => (
                    <span key={t} className="text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-300 px-3 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                {activeProject.hasSandbox ? (
                  <button
                    onClick={() => {
                      setSandboxProject(activeProject);
                      setActiveProject(null);
                    }}
                    className="flex-1 py-3 bg-white text-black font-mono text-xs uppercase font-bold tracking-wider rounded-lg flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all shadow-xl"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Interaktiv Simulyatorni ishga tushirish
                  </button>
                ) : (
                  <div className="text-center w-full text-xs font-mono text-neutral-500 py-2 border border-dashed border-neutral-800 rounded">
                    Ushbu konsepsiya uchun interaktiv simulyator mavjud emas.
                  </div>
                )}
                <button
                  onClick={() => setActiveProject(null)}
                  className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white font-mono text-xs uppercase rounded-lg transition-colors"
                >
                  Yopish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SANDBOX SIMULATOR MODAL */}
      <AnimatePresence>
        {sandboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 flex items-center justify-center p-4 z-50 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-neutral-950 border border-neutral-800 p-6 md:p-8 rounded-2xl max-w-xl w-full relative overflow-hidden flex flex-col max-h-[90vh]"
            >
              <button
                onClick={() => setSandboxProject(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-full bg-neutral-900 border border-neutral-800 transition-colors z-30"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-neutral-400 tracking-wider uppercase">INTERAKTIV PLAYGROUND-SIMULYATOR</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-6 font-sans">
                {sandboxProject.title} — Sinab Ko'ring!
              </h3>

              {/* RENDER DYNAMIC SANDBOX BASED ON PROJECT ID */}
              <div className="flex-1 overflow-y-auto mb-6 bg-neutral-900/60 border border-neutral-900 p-4 rounded-xl">
                {sandboxProject.id === 'pomodoro-mono' && <PomodoroSandbox />}
                {sandboxProject.id === 'sort-visualizer' && <SortSandbox />}
                {sandboxProject.id === 'robbit-task' && <TaskSandbox />}
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-neutral-500">
                <span>Haqiqiy funksionallik</span>
                <button
                  onClick={() => setSandboxProject(null)}
                  className="px-5 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white rounded-lg transition-colors"
                >
                  Yopish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ========================================================================== */
/* SANDBOX 1: POMODORO TIMER */
/* ========================================================================== */
function PomodoroSandbox() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [totalCompleted, setTotalCompleted] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer finished! Audio Synthesizer Beep
            playBeep();
            
            if (mode === 'focus') {
              setMode('break');
              setMinutes(5);
              setTotalCompleted(prev => prev + 1);
              alert("Fokus vaqti tugadi! 5 daqiqa tanaffus qiling.");
            } else {
              setMode('focus');
              setMinutes(25);
              alert("Tanaffus tugadi! Ishga qaytamiz.");
            }
            setIsActive(false);
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, minutes, mode]);

  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.value = 880; // High A beep
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.4);
    } catch (e) {
      console.warn("AudioContext not supported or active:", e);
    }
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMode('focus');
    setMinutes(25);
    setSeconds(0);
  };

  const setTimerPreset = (mins: number, presetMode: 'focus' | 'break') => {
    setIsActive(false);
    setMode(presetMode);
    setMinutes(mins);
    setSeconds(0);
  };

  return (
    <div className="flex flex-col items-center justify-center py-4 text-center">
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTimerPreset(25, 'focus')}
          className={`px-3 py-1 text-[10px] font-mono rounded border uppercase transition-colors ${
            mode === 'focus' ? 'bg-white text-black border-white' : 'border-neutral-800 text-neutral-400 hover:text-white'
          }`}
        >
          Ish vaqti (25 m)
        </button>
        <button
          onClick={() => setTimerPreset(5, 'break')}
          className={`px-3 py-1 text-[10px] font-mono rounded border uppercase transition-colors ${
            mode === 'break' ? 'bg-white text-black border-white' : 'border-neutral-800 text-neutral-400 hover:text-white'
          }`}
        >
          Tanaffus (5 m)
        </button>
      </div>

      <div className="text-5xl md:text-6xl font-mono font-bold tracking-widest text-white mb-6">
        {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
      </div>

      <div className="text-xs font-mono text-neutral-400 mb-6 uppercase tracking-wider">
        Xozirgi holat: <span className="text-white font-bold">{mode === 'focus' ? 'Diqqat qaratish' : 'Tanaffus'}</span>
      </div>

      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className="px-5 py-2.5 bg-white text-black hover:bg-neutral-200 text-xs font-mono font-bold uppercase rounded flex items-center gap-1.5 transition-colors"
        >
          {isActive ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          {isActive ? "To'xtatish" : "Boshlash"}
        </button>
        <button
          onClick={resetTimer}
          className="px-5 py-2.5 bg-neutral-950 text-neutral-300 hover:text-white border border-neutral-800 text-xs font-mono font-bold uppercase rounded flex items-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Noldan boshlash
        </button>
      </div>

      <div className="mt-6 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
        Muvaffaqiyatli seanslar: <span className="text-neutral-300">{totalCompleted}</span>
      </div>
    </div>
  );
}

/* ========================================================================== */
/* SANDBOX 2: ALGORITHM SORTING VISUALIZER */
/* ========================================================================== */
function SortSandbox() {
  const [array, setArray] = useState<number[]>([]);
  const [sorting, setSorting] = useState(false);
  const [comparingIdxs, setComparingIdxs] = useState<number[]>([]);
  const [sortedIdxs, setSortedIdxs] = useState<number[]>([]);

  // Generate random array
  const generateArray = () => {
    const newArr = [];
    for (let i = 0; i < 10; i++) {
      newArr.push(Math.floor(Math.random() * 80) + 15);
    }
    setArray(newArr);
    setComparingIdxs([]);
    setSortedIdxs([]);
  };

  useEffect(() => {
    generateArray();
  }, []);

  // Sleep utility helper
  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  // Bubble Sort algorithm with step visualizer
  const runBubbleSort = async () => {
    if (sorting) return;
    setSorting(true);
    setSortedIdxs([]);
    const arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparingIdxs([j, j + 1]);
        await sleep(400);

        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
          await sleep(200);
        }
      }
      setSortedIdxs(prev => [...prev, n - i - 1]);
    }
    setSortedIdxs(Array.from({ length: n }, (_, i) => i));
    setComparingIdxs([]);
    setSorting(false);
  };

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div className="w-full h-40 flex items-end justify-center gap-3 border-b border-neutral-800 pb-2 mb-6">
        {array.map((val, idx) => {
          let barBg = 'bg-neutral-700'; // Default
          if (comparingIdxs.includes(idx)) {
            barBg = 'bg-white scale-x-110'; // Comparing (white)
          } else if (sortedIdxs.includes(idx)) {
            barBg = 'bg-neutral-300'; // Completed
          }
          return (
            <div key={idx} className="flex flex-col items-center justify-end flex-1 max-w-[30px] h-full">
              <div 
                className={`w-full ${barBg} rounded-t transition-all duration-300`} 
                style={{ height: `${val}%` }} 
              />
              <span className="text-[9px] font-mono text-neutral-500 mt-2">{val}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={generateArray}
          disabled={sorting}
          className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 text-[10px] font-mono uppercase tracking-wider rounded disabled:opacity-50 transition-colors flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Yangi massiv
        </button>
        <button
          onClick={runBubbleSort}
          disabled={sorting}
          className="px-5 py-2 bg-white text-black hover:bg-neutral-200 text-[10px] font-mono font-bold uppercase tracking-wider rounded disabled:opacity-50 transition-colors flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Bubble Sort saralash
        </button>
      </div>

      <div className="mt-4 text-[9px] font-mono text-neutral-500 text-center uppercase leading-normal tracking-wide">
        {sorting ? (
          <span className="text-white animate-pulse">Elementlar o'zaro taqqoslanmoqda va saralanmoqda...</span>
        ) : (
          <span>Massiv tayyor. Saralash tugmasini bosib algoritm ishlashini tomosha qiling.</span>
        )}
      </div>
    </div>
  );
}

/* ========================================================================== */
/* SANDBOX 3: TASK PLANNER */
/* ========================================================================== */
interface SandboxTask {
  id: string;
  text: string;
  completed: boolean;
}

function TaskSandbox() {
  const [tasks, setTasks] = useState<SandboxTask[]>([]);
  const [newText, setNewText] = useState('');

  // Initial mock tasks
  useEffect(() => {
    const saved = localStorage.getItem('robbit_sandbox_tasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      const defaultTasks: SandboxTask[] = [
        { id: 't1', text: 'Robbit akademiyasida dars topshiriqlarini topshirish', completed: true },
        { id: 't2', text: 'Portfolio sayt uchun interaktiv sandboxing yaratish', completed: false },
        { id: 't3', text: 'TypeScript va React frameworklarini chuqurroq o\'rganish', completed: false }
      ];
      setTasks(defaultTasks);
      localStorage.setItem('robbit_sandbox_tasks', JSON.stringify(defaultTasks));
    }
  }, []);

  const saveTasks = (newTasks: SandboxTask[]) => {
    setTasks(newTasks);
    localStorage.setItem('robbit_sandbox_tasks', JSON.stringify(newTasks));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    const task: SandboxTask = {
      id: 'task_' + Date.now(),
      text: newText.trim(),
      completed: false
    };
    const updated = [task, ...tasks];
    saveTasks(updated);
    setNewText('');
  };

  const toggleTask = (id: string) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTasks(updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter(t => t.id !== id);
    saveTasks(updated);
  };

  return (
    <div className="py-2">
      {/* Form input */}
      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Yangi vazifa yozing..."
          className="flex-1 bg-neutral-950 border border-neutral-800 focus:border-white text-white rounded px-3 py-2 text-xs font-mono placeholder-neutral-600 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-white hover:bg-neutral-200 text-black px-3 rounded text-xs font-mono font-bold flex items-center justify-center gap-1 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Qo'shish
        </button>
      </form>

      {/* Task list container */}
      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
        {tasks.length === 0 ? (
          <div className="text-center py-6 text-[10px] font-mono text-neutral-600 uppercase">
            Hozircha hech qanday vazifa mavjud emas.
          </div>
        ) : (
          tasks.map(t => (
            <div 
              key={t.id} 
              className={`flex items-center justify-between p-2.5 rounded border transition-all ${
                t.completed 
                  ? 'bg-neutral-950/20 border-neutral-900/60 opacity-60' 
                  : 'bg-neutral-950 border-neutral-800'
              }`}
            >
              <div 
                onClick={() => toggleTask(t.id)}
                className="flex items-center gap-2.5 flex-1 cursor-pointer select-none"
              >
                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                  t.completed ? 'bg-white border-white text-black' : 'border-neutral-700 hover:border-neutral-500'
                }`}>
                  {t.completed && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span className={`text-xs font-mono font-sans ${t.completed ? 'line-through text-neutral-500' : 'text-neutral-300'}`}>
                  {t.text}
                </span>
              </div>
              
              <button
                onClick={() => deleteTask(t.id)}
                className="text-neutral-600 hover:text-white p-1 rounded transition-colors"
                title="O'chirish"
              >
                <Trash className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Task counter info */}
      <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-between items-center text-[9px] font-mono text-neutral-600 uppercase">
        <span>Barcha vazifalar: {tasks.length} ta</span>
        <span>Bajarildi: {tasks.filter(t => t.completed).length} ta</span>
      </div>
    </div>
  );
}
