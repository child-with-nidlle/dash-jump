export type ObstacleType = 'spike' | 'block' | 'orb' | 'pad' | 'portal-ship' | 'portal-cube' | 'portal-ball' | 'portal-gravity-up' | 'portal-gravity-down' | 'portal-mini' | 'portal-normal' | 'orb-gravity' | 'pad-gravity';

export type CubePattern = 'classic' | 'cyclops' | 'ninja' | 'cross' | 'dots' | 'grid' | 'smile' | 'demon' | 'robot' | 'spiral';
export type ShipPattern = 'classic' | 'rocket' | 'ufo' | 'bird' | 'jet';

export interface Obstacle {
  id: number;
  type: ObstacleType;
  x: number;
  y: number;
  w: number;
  h: number;
  used?: boolean; // For orbs
  inverted?: boolean;
}

export interface LevelData {
  id: string;
  name: string;
  difficulty: string;
  bgColor: string;
  groundColor: string;
  bgStyle: 'grid' | 'stars' | 'stripes';
  particleColor: string;
  length: number;
  obstacles: Obstacle[];
}

export interface SkinRequirement {
  levelId: string;
  mode: 'normal' | 'practice';
  percent: number;
}

export interface Skin {
  id: string;
  type: 'cube' | 'ship';
  name: string;
  color1: string;
  color2: string;
  pattern: CubePattern | ShipPattern;
  req: string;
  requirement?: SkinRequirement;
}

export interface SaveData {
  progress: Record<string, { normal: number; practice: number }>;
  unlockedSkins: string[];
  equippedSkin: string;
  equippedShip: string;
}

