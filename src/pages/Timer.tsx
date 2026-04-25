import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { useState } from 'react';

export default function Timer() {
  const [selectedTime, setSelectedTime] = useState('30s');
  
  return (
    <div className="flex flex-col items-center gap-8 pb-32">
      {/* Timer Dial */}
      <section className="relative flex flex-col items-center mt-4">
        <div className="relative w-72 h-72 flex items-center justify-center">
          {/* Background Ring */}
          <div className="absolute inset-0 rounded-full border-[20px] border-surface-container shadow-inner"></div>
          
          {/* Progress Circle (Decorative) */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle 
              cx="50%" cy="50%" r="42%" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="20" 
              className="text-primary-container"
              strokeDasharray="280 1000"
              strokeLinecap="round"
            />
          </svg>

          {/* Center Dial */}
          <div className="relative z-10 w-52 h-52 bg-white rounded-full shadow-2xl border-4 border-primary-container flex flex-col items-center justify-center">
            <span className="text-5xl font-black text-primary leading-none">00:30</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Seconds</span>
          </div>

          {/* Handle */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full border-4 border-white shadow-lg cursor-grab active:cursor-grabbing hover:scale-110 transition-transform">
            <div className="w-2 h-2 bg-white rounded-full m-auto mt-2"></div>
          </div>
        </div>

        {/* Quick Selection */}
        <div className="flex gap-2 mt-8 overflow-x-auto w-full no-scrollbar px-4">
          {['10s', '30s', '1m', '5m', '10m'].map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`px-8 py-3 rounded-full font-black text-xs whitespace-nowrap border-b-4 transition-all ${
                selectedTime === time
                  ? 'bg-primary-container border-primary-shadow text-primary'
                  : 'bg-surface-container border-surface-container-highest text-slate-500'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </section>

      {/* Target Sound */}
      <section className="w-full flex justify-between items-end px-4">
        <h2 className="text-2xl font-black italic">Target Sound</h2>
        <button className="text-[10px] font-black text-secondary tracking-widest uppercase">View All</button>
      </section>

      <section className="grid grid-cols-2 gap-4 w-full px-4">
        {[
          { name: 'Classic Fart', emoji: '💨', active: true },
          { name: 'Jump Scare', emoji: '😱', active: false },
          { name: 'Air Horn', emoji: '📢', active: false },
          { name: 'Crickets', emoji: '🦗', active: false },
        ].map((sound) => (
          <button
            key={sound.name}
            className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-b-4 shadow-lg transition-all active:translate-y-1 active:border-b-0 ${
              sound.active 
                ? 'bg-secondary-container border-secondary-shadow text-white' 
                : 'bg-white border-surface-container-highest text-primary'
            }`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${sound.active ? 'bg-white/20' : 'bg-surface-container'}`}>
              {sound.emoji}
            </div>
            <span className="font-black text-sm">{sound.name}</span>
          </button>
        ))}
      </section>

      {/* Start Button */}
      <section className="w-full px-4 mt-4">
        <button className="w-full py-6 bg-primary-container text-primary rounded-2xl border-b-8 border-primary-shadow shadow-2xl flex items-center justify-center gap-3 active:translate-y-1 active:border-b-0 transition-all">
          <Play className="w-8 h-8 fill-current" />
          <span className="text-2xl font-black uppercase italic tracking-tighter">Start Timer</span>
        </button>
        <p className="text-center text-[10px] font-bold text-slate-400 mt-4 italic px-8">
          Pro tip: Lock your phone and leave it near your victim!
        </p>
      </section>

      {/* Background Stickers */}
      <div className="fixed top-40 -left-12 opacity-5 pointer-events-none -rotate-12">
        <Zap className="w-64 h-64" />
      </div>
    </div>
  );
}
