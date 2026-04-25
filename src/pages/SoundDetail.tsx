import { ArrowLeft, Settings, Volume2, Repeat, Heart, Share2, PlayCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Sound } from '../types';

interface SoundDetailProps {
  sound: Sound;
  onBack: () => void;
}

export default function SoundDetail({ sound, onBack }: SoundDetailProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] pb-12"
    >
      <div className="w-full text-center mb-10">
        <span className="bg-tertiary-container text-tertiary font-black px-6 py-2 rounded-full text-xs uppercase tracking-widest border-2 border-tertiary/10">
          Funny Category
        </span>
        <h2 className="text-5xl font-black text-primary mt-6 tracking-tighter italic uppercase">{sound.name}</h2>
      </div>

      {/* Main Trigger Button */}
      <div className="relative group">
        <div className="absolute -inset-8 bg-primary-container/20 rounded-full blur-3xl group-hover:bg-primary-container/40 transition-all"></div>
        <button className="relative w-64 h-64 md:w-80 md:h-80 bg-primary-container border-4 border-primary-shadow rounded-3xl shadow-[0_12px_full_#d97706] flex flex-col items-center justify-center overflow-hidden transition-all active:translate-y-2 active:shadow-[0_4px_full_#d97706]">
          {/* User the hotlinked image from the user's HTML prompt */}
          <img 
            alt="Cute Character" 
            className="w-48 h-48 object-contain mb-2" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDevjTRX1jaR2XTyP4wg2yCNEIvsHIZmRv6kOag6_CQ11CIuaSkf3y0X_WzHWS3rW1rGNy_3z77rFF0l6z_rVEJGH8kw1gt5j6QG00M5GHvtvy0czusCW3mrkPIgrvI2Hd2j6i2YnpSGIBt-3q_eh7RYkRV78Mchc8u8DgpqV1-eWHy0TKsE143lASD6EwGz7xInzXzM7GrRLTadeJxCa_X-pfmu0DEbQLSCF_ywBYfB6vRjy3Jo55mqMMtfTTQSd7ongM0WOq6cA"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-30 pointer-events-none">
            <PlayCircle className="w-32 h-32 text-primary" />
          </div>
        </button>
      </div>

      <div className="w-full mt-12 space-y-6">
        {/* Volume Slider */}
        <div className="bg-white rounded-3xl p-6 border-b-4 border-surface-container-highest shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-primary" />
              <span className="font-black text-xs">VOLUME</span>
            </div>
            <span className="font-black text-xs text-primary">85%</span>
          </div>
          <input 
            type="range" 
            className="w-full h-3 bg-surface-container rounded-full appearance-none cursor-pointer accent-primary" 
            defaultValue="85"
          />
        </div>

        {/* Controls Row */}
        <div className="flex gap-4">
          <div className="flex-1 bg-white rounded-3xl p-6 border-b-4 border-surface-container-highest shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Repeat className="w-5 h-5 text-secondary" />
              <span className="font-black text-xs">LOOP</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-14 h-8 bg-surface-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-secondary"></div>
            </label>
          </div>
          
          <button className="p-6 bg-white rounded-3xl border-b-4 border-surface-container-highest shadow-sm hover:bg-surface-container-low transition-colors active:translate-y-1 active:border-b-0">
            <Heart className="w-6 h-6 text-error fill-current" />
          </button>
        </div>

        {/* Share Button */}
        <button className="w-full bg-secondary text-white font-black py-6 rounded-3xl uppercase tracking-[0.2em] shadow-[0_8px_0_0_#004880] active:translate-y-2 active:shadow-none transition-all flex items-center justify-center gap-3">
          <Share2 className="w-6 h-6" />
          Share Sound
        </button>
      </div>
    </motion.div>
  );
}
