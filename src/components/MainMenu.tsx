import React from 'react';
import { Play, Settings, Box, Trash2 } from 'lucide-react';

interface MainMenuProps {
  onPlay: () => void;
  onGarage: () => void;
  onReset: () => void;
}

export default function MainMenu({ onPlay, onGarage, onReset }: MainMenuProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-[#0f172a]">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/geometry/1920/1080?blur=10')] opacity-20 bg-cover bg-center mix-blend-overlay pointer-events-none" />
      
      <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-orange-500 mb-12 tracking-widest uppercase drop-shadow-[0_0_20px_rgba(234,179,8,0.5)] text-center">
        Cube Dash
      </h1>
      
      <div className="flex flex-col md:flex-row gap-6 z-10">
        <button 
          onClick={onPlay}
          className="flex items-center justify-center gap-3 bg-gradient-to-b from-green-400 to-green-600 hover:from-green-300 hover:to-green-500 text-white text-3xl font-black px-12 py-6 rounded-2xl shadow-[0_10px_0_#166534] hover:shadow-[0_5px_0_#166534] hover:translate-y-1 transition-all uppercase tracking-wider"
        >
          <Play size={40} fill="currentColor" />
          Graj
        </button>
        
        <button 
          onClick={onGarage}
          className="flex items-center justify-center gap-3 bg-gradient-to-b from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 text-white text-3xl font-black px-12 py-6 rounded-2xl shadow-[0_10px_0_#1e3a8a] hover:shadow-[0_5px_0_#1e3a8a] hover:translate-y-1 transition-all uppercase tracking-wider"
        >
          <Box size={40} />
          Garaż
        </button>
      </div>

      <button 
        onClick={() => {
          if (window.confirm('Czy na pewno chcesz zresetować cały progres? Tej operacji nie można cofnąć.')) {
            onReset();
          }
        }}
        className="absolute bottom-8 flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors uppercase font-bold tracking-wider"
      >
        <Trash2 size={20} />
        Zresetuj postępy
      </button>
    </div>
  );
}

