import { Skin, CubePattern, ShipPattern } from '../types';

export const skins: Skin[] = [
  { id: 'default', type: 'cube', name: 'Classic Cube', color1: '#e94560', color2: '#ffffff', pattern: 'classic', req: 'Domyślna' },
  { id: 'default-ship', type: 'ship', name: 'Classic Ship', color1: '#e94560', color2: '#ffffff', pattern: 'classic', req: 'Domyślna' }
];

const thresholds = [20, 25, 40, 51, 67, 80, 90, 100];
const levels = ['lvl1', 'lvl2', 'lvl3', 'lvl4', 'lvl5', 'lvl6', 'lvl7', 'lvl8', 'lvl9', 'lvl10', 'lvl11', 'lvl12', 'lvl13'];
const modes = ['normal', 'practice'];

const colors = [
  '#f44336', '#e91e63', '#9c27b0', '#673ab7', 
  '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', 
  '#009688', '#4caf50', '#8bc34a', '#cddc39', 
  '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'
];

const patterns: CubePattern[] = [
  'classic', 'cyclops', 'ninja', 'cross', 'dots', 
  'grid', 'smile', 'demon', 'robot', 'spiral'
];

const shipPatterns: ShipPattern[] = ['classic', 'rocket', 'ufo', 'bird', 'jet'];

let cIdx = 0;
levels.forEach((lvl, lIdx) => {
  modes.forEach(mode => {
    thresholds.forEach(t => {
      skins.push({
        id: `${lvl}_${mode}_${t}_cube`,
        type: 'cube',
        name: `Cube ${lIdx + 1}-${mode.charAt(0).toUpperCase()}-${t}`,
        color1: colors[cIdx % colors.length],
        color2: colors[(cIdx + 5) % colors.length],
        pattern: patterns[cIdx % patterns.length],
        req: `Osiągnij ${t}% w Poziomie ${lIdx + 1} (${mode})`,
        requirement: { levelId: lvl, mode: mode as any, percent: t }
      });
      skins.push({
        id: `${lvl}_${mode}_${t}_ship`,
        type: 'ship',
        name: `Ship ${lIdx + 1}-${mode.charAt(0).toUpperCase()}-${t}`,
        color1: colors[(cIdx + 3) % colors.length],
        color2: colors[(cIdx + 8) % colors.length],
        pattern: shipPatterns[cIdx % shipPatterns.length],
        req: `Osiągnij ${t}% w Poziomie ${lIdx + 1} (${mode})`,
        requirement: { levelId: lvl, mode: mode as any, percent: t }
      });
      cIdx++;
    });
  });
});

