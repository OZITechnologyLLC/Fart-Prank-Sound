import { motion } from 'motion/react';
import { PlayCircle, Zap } from 'lucide-react';

interface HubProps {
  onSelectSound: (id: string) => void;
}

export default function Hub({ onSelectSound }: HubProps) {
  return (
    <div className="flex flex-col gap-6 pb-32">
      {/* Daily Double Hero */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[2rem] bg-secondary-container p-8 text-white shadow-xl cursor-pointer active:scale-[0.98] transition-transform"
        onClick={() => onSelectSound('1')}
      >
        <div className="relative z-10 space-y-2">
          <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-black tracking-widest backdrop-blur-sm">
            DAILY DOUBLE
          </span>
          <h2 className="text-4xl font-black tracking-tighter leading-tight">
            ULTRA <br />AIR HORN
          </h2>
          <p className="text-sm font-medium opacity-90 max-w-[200px]">
            Blast your friends with 120db of pure chaos!
          </p>
          <button className="mt-6 bg-white text-secondary-container font-black py-3 px-6 rounded-2xl flex items-center gap-2 btn-3d-white translate-y-0 active:top-[2px]">
            <PlayCircle className="w-5 h-5 fill-current" />
            POP NOW
          </button>
        </div>
        
        {/* Background Decal */}
        <div className="absolute -right-4 -bottom-4 opacity-20 rotate-12">
          <Zap className="w-48 h-48" />
        </div>
      </motion.section>

      {/* Categories Row */}
      <section className="flex gap-3 overflow-x-auto no-scrollbar py-2">
        {['NEW STUFF', 'POPULAR', 'ANIMALS', 'SPOOKY'].map((cat, i) => (
          <button 
            key={cat}
            className={`flex-none px-6 py-3 rounded-full font-black text-xs border-2 transition-all ${
              i === 0 
                ? 'bg-primary-container border-primary shadow-[0_3px_0_0_#d97706]' 
                : 'bg-white border-surface-container-highest text-slate-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Grid */}
      <section className="grid grid-cols-2 gap-4">
        <div 
          onClick={() => onSelectSound('1')}
          className="bento-card border-primary-container cursor-pointer active:scale-95"
        >
          <div className="bg-primary-container/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-3xl">
            📢
          </div>
          <h3 className="text-xl font-black leading-none mb-1">Air Horn</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase">8 SOUNDS</p>
        </div>

        <div 
          onClick={() => onSelectSound('2')}
          className="bento-card border-tertiary-container flex flex-col items-end text-right cursor-pointer active:scale-95"
        >
          <div className="bg-tertiary-container/40 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-3xl">
            💨
          </div>
          <h3 className="text-xl font-black leading-none mb-1">Fart Box</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase">12 SOUNDS</p>
        </div>

        <div className="col-span-2 bg-[#2d2a1e] p-6 rounded-3xl relative overflow-hidden flex items-center justify-between border-b-4 border-black/20 group">
          <div className="relative z-10">
            <h3 className="text-2xl font-black text-white">Hair Clipper</h3>
            <p className="text-sm text-slate-400">Realistic vibration effects!</p>
          </div>
          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
             <span className="text-3xl">✂️</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>

        <div className="bento-card border-error-container">
          <div className="bg-error-container/40 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-3xl">
            👻
          </div>
          <h3 className="text-xl font-black leading-none mb-1">Ghost</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase">5 SOUNDS</p>
        </div>

        <div className="bento-card border-secondary-container">
          <div className="bg-secondary-container/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-3xl">
            💎
          </div>
          <h3 className="text-xl font-black leading-none mb-1">Glass</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase">6 SOUNDS</p>
        </div>

        <div className="col-span-2 border-4 border-dashed border-surface-container-highest rounded-3xl p-8 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center mb-3 text-2xl font-bold text-slate-400">
                +
            </div>
            <h4 className="text-lg font-black italic">Submit Your Sound</h4>
            <p className="text-xs text-slate-400 max-w-[200px]">Pranksters around the world want to hear it!</p>
        </div>
      </section>
    </div>
  );
}
