import { LayoutGrid, Timer, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'hub', label: 'Hub', icon: LayoutGrid },
    { id: 'timer', label: 'Timer', icon: Timer },
    { id: 'saved', label: 'Saved', icon: Heart },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white rounded-t-[2.5rem] border-t-4 border-primary-container shadow-[0_-8px_20px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all ${
              isActive 
                ? 'bg-primary-container text-primary rounded-full px-8 py-2 shadow-[0_4px_0_0_#d97706] -translate-y-1' 
                : 'text-slate-400 px-4 py-2 hover:bg-surface-container rounded-full'
            }`}
          >
            <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
            <span className="text-[10px] font-black uppercase mt-1 tracking-wider">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
