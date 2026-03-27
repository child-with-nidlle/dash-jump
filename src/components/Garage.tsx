import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Lock } from 'lucide-react';
import { skins } from '../data/skins';
import { SaveData, Skin } from '../types';
import { drawCube, drawShip } from '../utils/drawCube';

interface GarageProps {
  save: SaveData;
  onEquip: (id: string, type: 'cube' | 'ship') => void;
  onBack: () => void;
}

function SkinCanvas({ skin, unlocked }: { skin: Skin, unlocked: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    
    if (!unlocked) {
      ctx.globalAlpha = 0.3;
    }
    
    if (skin.type === 'ship') {
      drawShip(ctx, 48, skin as any);
    } else {
      drawCube(ctx, 48, skin as any);
    }
    ctx.restore();
  }, [skin, unlocked]);

  return <canvas ref={canvasRef} width={64} height={64} className="rounded-md mb-4" />;
}

export default function Garage({ save, onEquip, onBack }: GarageProps) {
  const [tab, setTab] = useState<'cube' | 'ship'>('cube');
  
  const filteredSkins = skins.filter(s => s.type === tab);

  return (
    <div className="flex flex-col w-full h-full bg-[#0f172a] overflow-y-auto">
      <div className="sticky top-0 bg-[#0f172a]/90 backdrop-blur-md p-6 flex items-center gap-6 z-10 border-b border-slate-800">
        <button onClick={onBack} className="text-white hover:text-pink-400 transition-colors">
          <ChevronLeft size={48} />
        </button>
        <h1 className="text-4xl font-black text-white uppercase tracking-widest">Garaż</h1>
        
        <div className="ml-auto flex gap-4">
          <button 
            onClick={() => setTab('cube')}
            className={`px-6 py-2 rounded-full font-bold uppercase tracking-wider transition-colors ${tab === 'cube' ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            Kostki
          </button>
          <button 
            onClick={() => setTab('ship')}
            className={`px-6 py-2 rounded-full font-bold uppercase tracking-wider transition-colors ${tab === 'ship' ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            Statki
          </button>
        </div>
      </div>

      <div className="p-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-7xl mx-auto">
        {filteredSkins.map(skin => {
          const unlocked = save.unlockedSkins.includes(skin.id);
          const equipped = tab === 'cube' ? save.equippedSkin === skin.id : save.equippedShip === skin.id;

          return (
            <button
              key={skin.id}
              disabled={!unlocked}
              onClick={() => onEquip(skin.id, tab)}
              className={`relative flex flex-col items-center p-4 rounded-2xl border-4 transition-all ${
                equipped ? 'border-green-500 bg-green-500/10 scale-105' : 
                unlocked ? 'border-slate-700 hover:border-slate-500 bg-slate-800/50 hover:bg-slate-800' : 
                'border-slate-800 bg-slate-900/50 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="relative">
                <SkinCanvas skin={skin} unlocked={unlocked} />
                {!unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-md mb-4">
                    <Lock size={24} className="text-white" />
                  </div>
                )}
              </div>
              
              <div className="text-center">
                <p className="text-white font-bold text-sm mb-1">{skin.name}</p>
                {!unlocked && (
                  <p className="text-xs text-slate-400 font-medium leading-tight">{skin.req}</p>
                )}
                {equipped && (
                  <p className="text-xs text-green-400 font-bold uppercase mt-1">Wyposażono</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
