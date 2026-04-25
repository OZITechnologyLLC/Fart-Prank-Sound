/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/layout/Header';
import BottomNav from './components/layout/BottomNav';
import Hub from './pages/Hub';
import Timer from './pages/Timer';
import Saved from './pages/Saved';
import SoundDetail from './pages/SoundDetail';
import { SOUNDS } from './constants';

export default function App() {
  const [currentTab, setCurrentTab] = useState('hub');
  const [selectedSoundId, setSelectedSoundId] = useState<string | null>(null);

  const renderContent = () => {
    if (selectedSoundId) {
      const sound = SOUNDS.find(s => s.id === selectedSoundId) || SOUNDS[0];
      return <SoundDetail sound={sound} onBack={() => setSelectedSoundId(null)} />;
    }

    switch (currentTab) {
      case 'hub':
        return <Hub onSelectSound={setSelectedSoundId} />;
      case 'timer':
        return <Timer />;
      case 'saved':
        return <Saved onSelectSound={setSelectedSoundId} />;
      default:
        return <Hub onSelectSound={setSelectedSoundId} />;
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      <main className="max-w-md mx-auto px-6 pt-6">
        {renderContent()}
      </main>
      
      {!selectedSoundId && (
        <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
      )}

      {/* Persistent Back Button for Detail View */}
      {selectedSoundId && (
        <button 
          onClick={() => setSelectedSoundId(null)}
          className="fixed left-6 bottom-32 w-14 h-14 bg-white border-4 border-surface-container-highest rounded-full shadow-xl flex items-center justify-center z-50 active:scale-90 transition-transform"
        >
          <span className="text-xl">🔙</span>
        </button>
      )}
    </div>
  );
}
