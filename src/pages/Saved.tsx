import { Search, Play, Heart, Mic } from 'lucide-react';
import { motion } from 'motion/react';
import { SOUNDS } from '../constants';

interface SavedProps {
  onSelectSound: (id: string) => void;
}

export default function Saved({ onSelectSound }: SavedProps) {
  return (
    <div className="flex flex-col gap-6 pb-32">
      <header>
        <h2 className="text-5xl font-black tracking-tighter leading-tight italic">My Favorites</h2>
        <p className="text-slate-500 font-bold ml-1">Your top-tier chaos collection</p>
      </header>

      {/* Search */}
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search your pranks..." 
          className="w-full pl-14 pr-6 py-5 rounded-full border-b-4 border-surface-container-highest bg-white text-primary font-bold placeholder:text-slate-300 focus:outline-none focus:border-primary-container transition-all"
        />
      </div>

      {/* List */}
      <div className="flex flex-col gap-4">
        {SOUNDS.map((sound) => (
          <motion.div 
            key={sound.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => onSelectSound(sound.id)}
            className="group bg-surface-container p-4 rounded-3xl flex items-center gap-4 border-b-4 border-surface-container-highest shadow-sm hover:-translate-y-1 transition-all cursor-pointer"
          >
            <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center text-3xl shadow-[0_4px_0_0_#d97706]">
              {sound.emoji}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-black tracking-tight leading-none">{sound.name}</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase mt-1">{sound.category}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-12 h-12 rounded-full border-2 border-surface-container-highest flex items-center justify-center text-error hover:bg-error-container transition-colors active:scale-90">
                <Heart className="w-5 h-5 fill-current" />
              </button>
              <button className="h-12 px-6 rounded-full bg-secondary text-white font-black text-xs flex items-center gap-1 shadow-[0_4px_0_0_#004880] active:translate-y-1 active:shadow-none transition-all">
                <Play className="w-4 h-4 fill-current" />
                PLAY
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Action */}
      <button className="fixed right-6 bottom-32 w-16 h-16 bg-primary-container text-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all border-b-4 border-primary-shadow z-40">
        <Mic className="w-8 h-8" />
      </button>
    </div>
  );
}
