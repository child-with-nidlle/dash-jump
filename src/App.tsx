/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import MainMenu from './components/MainMenu';
import LevelSelect from './components/LevelSelect';
import Garage from './components/Garage';
import Engine from './components/Engine';
import { SaveData } from './types';
import { levels } from './data/levels';
import { skins } from './data/skins';

const defaultSave: SaveData = {
  progress: {
    'lvl1': { normal: 0, practice: 0 },
    'lvl2': { normal: 0, practice: 0 },
    'lvl3': { normal: 0, practice: 0 },
    'lvl4': { normal: 0, practice: 0 },
    'lvl5': { normal: 0, practice: 0 },
    'lvl6': { normal: 0, practice: 0 },
    'lvl7': { normal: 0, practice: 0 },
    'lvl8': { normal: 0, practice: 0 },
    'lvl9': { normal: 0, practice: 0 },
    'lvl10': { normal: 0, practice: 0 },
    'lvl11': { normal: 0, practice: 0 },
    'lvl12': { normal: 0, practice: 0 },
    'lvl13': { normal: 0, practice: 0 },
  },
  unlockedSkins: ['default', 'default-ship'],
  equippedSkin: 'default',
  equippedShip: 'default-ship'
};

export default function App() {
  const [save, setSave] = useState<SaveData>(() => {
    const stored = localStorage.getItem('cubeDashSave');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (!parsed.equippedShip) parsed.equippedShip = 'default-ship';
      if (!parsed.unlockedSkins.includes('default-ship')) parsed.unlockedSkins.push('default-ship');
      return parsed;
    }
    return defaultSave;
  });
  const [view, setView] = useState<'menu' | 'select' | 'garage' | 'engine'>('menu');
  const [currentLevel, setCurrentLevel] = useState<string>('lvl1');
  const [currentMode, setCurrentMode] = useState<'normal' | 'practice'>('normal');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('cubeDashSave', JSON.stringify(save));
  }, [save]);

  const handleResetProgress = () => {
    setSave(defaultSave);
    setToast('Progres został zresetowany!');
    setTimeout(() => setToast(null), 3000);
  };

  const handleFinish = (percent: number) => {
    setSave(prev => {
      const newSave = { ...prev };
      if (!newSave.progress[currentLevel]) {
        newSave.progress[currentLevel] = { normal: 0, practice: 0 };
      }
      
      const oldBest = newSave.progress[currentLevel][currentMode] || 0;
      
      if (percent > oldBest) {
        newSave.progress[currentLevel][currentMode] = percent;
        
        // Check unlocks
        const newUnlocks = skins.filter(s => 
          s.requirement && 
          s.requirement.levelId === currentLevel && 
          s.requirement.mode === currentMode &&
          s.requirement.percent <= percent &&
          s.requirement.percent > oldBest &&
          !newSave.unlockedSkins.includes(s.id)
        );
        
        if (newUnlocks.length > 0) {
          newSave.unlockedSkins = [...newSave.unlockedSkins, ...newUnlocks.map(u => u.id)];
          setToast(`Odblokowano: ${newUnlocks.map(u => u.name).join(', ')}!`);
          setTimeout(() => setToast(null), 4000);
        }
      }
      return newSave;
    });
  };

  const levelData = levels.find(l => l.id === currentLevel) || levels[0];
  const skinData = skins.find(s => s.id === save.equippedSkin) || skins.find(s => s.id === 'default')!;
  const shipSkinData = skins.find(s => s.id === save.equippedShip) || skins.find(s => s.id === 'default-ship')!;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0f172a] text-white font-sans selection:bg-pink-500/30">
      {view === 'menu' && <MainMenu onPlay={() => setView('select')} onGarage={() => setView('garage')} onReset={handleResetProgress} />}
      {view === 'select' && (
        <LevelSelect 
          save={save} 
          onBack={() => setView('menu')} 
          onPlay={(lvl, mode) => {
            setCurrentLevel(lvl);
            setCurrentMode(mode);
            setView('engine');
          }} 
        />
      )}
      {view === 'garage' && (
        <Garage 
          save={save} 
          onEquip={(id, type) => setSave(p => ({ ...p, [type === 'cube' ? 'equippedSkin' : 'equippedShip']: id }))} 
          onBack={() => setView('menu')} 
        />
      )}
      {view === 'engine' && (
        <Engine 
          level={levelData} 
          mode={currentMode} 
          skin={skinData} 
          shipSkin={shipSkinData}
          onFinish={handleFinish} 
          onQuit={() => setView('select')} 
        />
      )}
      
      {/* Toast Notification */}
      {toast && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-pink-600 text-white px-6 py-3 rounded-full shadow-2xl z-50 animate-bounce font-bold border-2 border-white/20">
          {toast}
        </div>
      )}
    </div>
  );
}

