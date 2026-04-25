import { Settings, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b-4 border-primary-container shadow-lg sticky top-0 z-50">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-md mx-auto">
        <button className="text-primary-container/80 hover:scale-110 transition-transform active:translate-y-0.5">
          <Menu className="w-6 h-6 text-primary" />
        </button>
        <h1 className="font-sans font-black uppercase tracking-tighter text-2xl text-primary-container italic drop-shadow-[0_2px_0_rgba(217,119,6,1)]">
          PRANK POP
        </h1>
        <button className="text-primary-container/80 hover:scale-110 transition-transform active:translate-y-0.5">
          <Settings className="w-6 h-6 text-primary" />
        </button>
      </div>
    </header>
  );
}
