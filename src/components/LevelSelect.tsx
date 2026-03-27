import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Flag } from 'lucide-react';
import { levels } from '../data/levels';
import { SaveData } from '../types';

interface LevelSelectProps {
  save: SaveData;
  onBack: () => void;
  onPlay: (levelId: string, mode: 'normal' | 'practice') => void;
}

export default function LevelSelect({ save, onBack, onPlay }: LevelSelectProps) {
  const [idx, setIdx] = useState(0);
  const level = levels[idx];
  const progress = save.progress[level.id] || { normal: 0, practice: 0 };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-[#0f172a]" style={{ backgroundColor: level.bgColor }}>
      <button onClick={onBack} className="absolute top-6 left-6 text-white hover:text-pink-400 transition-colors">
        <ChevronLeft size={48} />
      </button>

      <div className="flex items-center justify-between w-full max-w-4xl px-4">
        <button 
          onClick={() => setIdx(i => Math.max(0, i - 1))}
          className={`text-white transition-opacity ${idx === 0 ? 'opacity-30' : 'hover:text-pink-400'}`}
          disabled={idx === 0}
        >
          <ChevronLeft size={64} />
        </button>

        <div className="flex flex-col items-center text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-2 uppercase tracking-widest drop-shadow-lg">
            {level.name}
          </h2>
          <p className="text-xl md:text-2xl font-bold text-yellow-400 mb-8 uppercase tracking-wider">
            {level.difficulty}
          </p>

          <div className="flex flex-col gap-4 mb-12 w-full max-w-md">
            <div className="bg-black/40 rounded-xl p-4 border border-white/10">
              <div className="flex justify-between mb-2">
                <span className="text-slate-300 font-bold uppercase">Normal</span>
                <span className="text-green-400 font-bold">{progress.normal}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden">
                <div className="bg-green-500 h-full transition-all" style={{ width: `${progress.normal}%` }} />
              </div>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/10">
              <div className="flex justify-between mb-2">
                <span className="text-slate-300 font-bold uppercase">Practice</span>
                <span className="text-blue-400 font-bold">{progress.practice}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden">
                <div className="bg-blue-500 h-full transition-all" style={{ width: `${progress.practice}%` }} />
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <button 
              onClick={() => onPlay(level.id, 'normal')}
              className="flex items-center gap-2 bg-gradient-to-b from-green-400 to-green-600 hover:from-green-300 hover:to-green-500 text-white text-2xl font-black px-8 py-4 rounded-xl shadow-[0_8px_0_#166534] hover:shadow-[0_4px_0_#166534] hover:translate-y-1 transition-all uppercase"
            >
              <Play size={32} fill="currentColor" />
              Normal
            </button>
            <button 
              onClick={() => onPlay(level.id, 'practice')}
              className="flex items-center gap-2 bg-gradient-to-b from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 text-white text-2xl font-black px-8 py-4 rounded-xl shadow-[0_8px_0_#1e3a8a] hover:shadow-[0_4px_0_#1e3a8a] hover:translate-y-1 transition-all uppercase"
            >
              <Flag size={32} fill="currentColor" />
              Practice
            </button>
          </div>
        </div>

        <button 
          onClick={() => setIdx(i => Math.min(levels.length - 1, i + 1))}
          className={`text-white transition-opacity ${idx === levels.length - 1 ? 'opacity-30' : 'hover:text-pink-400'}`}
          disabled={idx === levels.length - 1}
        >
          <ChevronRight size={64} />
        </button>
      </div>
    </div>
  );
}
