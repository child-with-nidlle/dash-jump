import { LevelData, Obstacle } from '../types';

const createObstacleHelpers = (obstacles: Obstacle[]) => {
  let oid = 0;
  return {
    addSpike: (x: number, y: number = 0, inverted: boolean = false) => obstacles.push({ id: oid++, type: 'spike', x, y, w: 40, h: 40, inverted }),
    addBlock: (x: number, y: number, w: number = 40, h: number = 40) => obstacles.push({ id: oid++, type: 'block', x, y, w, h }),
    addPad: (x: number, y: number, inverted: boolean = false) => obstacles.push({ id: oid++, type: 'pad', x, y, w: 40, h: 10, inverted }),
    addOrb: (x: number, y: number) => obstacles.push({ id: oid++, type: 'orb', x, y, w: 40, h: 40 }),
    addPortalShip: (x: number, y: number = 0) => obstacles.push({ id: oid++, type: 'portal-ship', x, y, w: 40, h: 120 }),
    addPortalCube: (x: number, y: number = 0) => obstacles.push({ id: oid++, type: 'portal-cube', x, y, w: 40, h: 120 }),
    addPortalBall: (x: number, y: number = 0) => obstacles.push({ id: oid++, type: 'portal-ball', x, y, w: 40, h: 120 }),
    addPortalGravityUp: (x: number, y: number = 0) => obstacles.push({ id: oid++, type: 'portal-gravity-up', x, y, w: 40, h: 120 }),
    addPortalGravityDown: (x: number, y: number = 0) => obstacles.push({ id: oid++, type: 'portal-gravity-down', x, y, w: 40, h: 120 }),
    addPortalMini: (x: number, y: number = 0) => obstacles.push({ id: oid++, type: 'portal-mini', x, y, w: 40, h: 120 }),
    addPortalNormal: (x: number, y: number = 0) => obstacles.push({ id: oid++, type: 'portal-normal', x, y, w: 40, h: 120 }),
    addOrbGravity: (x: number, y: number) => obstacles.push({ id: oid++, type: 'orb-gravity', x, y, w: 40, h: 40 }),
    addPadGravity: (x: number, y: number, inverted: boolean = false) => obstacles.push({ id: oid++, type: 'pad-gravity', x, y, w: 40, h: 10, inverted }),
  };
};

function generateLevel1(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 12000) {
    addSpike(x);
    addBlock(x + 400, 0);
    addBlock(x + 440, 0);
    addSpike(x + 480, 40);
    addSpike(x + 800);
    addSpike(x + 840);
    addBlock(x + 1200, 0);
    addBlock(x + 1240, 40);
    addBlock(x + 1280, 80);
    x += 1800;
  }

  return { id: 'lvl1', name: 'Neon Beginnings', difficulty: 'Easy', bgColor: '#1a237e', groundColor: '#0d47a1', bgStyle: 'grid', particleColor: '#ffffff40', length: 12000, obstacles };
}

function generateLevel2(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPad } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 15000) {
    addBlock(x, 0);
    addPad(x, 40);
    addSpike(x + 250);
    addBlock(x + 600, 0);
    addBlock(x + 640, 40);
    addPad(x + 640, 80);
    addSpike(x + 900);
    addSpike(x + 940);
    x += 1400;
  }

  return { id: 'lvl2', name: 'Cosmic Bounce', difficulty: 'Normal', bgColor: '#4a148c', groundColor: '#311b92', bgStyle: 'stars', particleColor: '#ff00ff40', length: 15000, obstacles };
}

function generateLevel3(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPad, addOrb } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 18000) {
    addOrb(x, 80);
    addSpike(x + 100);
    addBlock(x + 400, 0);
    addPad(x + 400, 40);
    addOrb(x + 650, 120);
    addSpike(x + 800);
    addSpike(x + 840);
    addSpike(x + 880);
    x += 1300;
  }

  return { id: 'lvl3', name: 'Emerald Echoes', difficulty: 'Hard', bgColor: '#004d40', groundColor: '#00251a', bgStyle: 'stripes', particleColor: '#00ff0040', length: 18000, obstacles };
}

function generateLevel4(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPortalShip, addPortalCube } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 20000) {
    addSpike(x);
    addSpike(x + 40);
    addPortalShip(x + 400, 40);
    addSpike(x + 800, 0);
    addSpike(x + 800, 250);
    addBlock(x + 1200, 100, 40, 150);
    addPortalCube(x + 1600, 40);
    addBlock(x + 2000, 0);
    addBlock(x + 2040, 40);
    x += 2500;
  }

  return { id: 'lvl4', name: 'Crimson Flight', difficulty: 'Hard', bgColor: '#b71c1c', groundColor: '#7f0000', bgStyle: 'grid', particleColor: '#ff525240', length: 20000, obstacles };
}

function generateLevel5(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPad, addPortalShip, addPortalCube } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 22000) {
    addBlock(x, 0);
    addPad(x, 40);
    addPortalShip(x + 300, 80);
    addBlock(x + 700, 0, 40, 100);
    addBlock(x + 700, 200, 40, 100);
    addPortalCube(x + 1200, 40);
    addSpike(x + 1600);
    addSpike(x + 1640);
    addSpike(x + 1680);
    x += 2200;
  }

  return { id: 'lvl5', name: 'Toxic Tunnels', difficulty: 'Hard', bgColor: '#1b5e20', groundColor: '#003300', bgStyle: 'stars', particleColor: '#69f0ae40', length: 22000, obstacles };
}

function generateLevel6(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addOrb, addPortalShip, addPortalCube } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 25000) {
    addOrb(x, 100);
    addOrb(x + 250, 100);
    addPortalShip(x + 600, 40);
    addSpike(x + 1000, 0);
    addSpike(x + 1000, 250);
    addBlock(x + 1400, 80, 40, 150);
    addPortalCube(x + 1800, 40);
    addBlock(x + 2200, 0);
    addBlock(x + 2240, 40);
    addSpike(x + 2280, 80);
    x += 2800;
  }

  return { id: 'lvl6', name: 'Solar Flare', difficulty: 'Insane', bgColor: '#e65100', groundColor: '#bf360c', bgStyle: 'stripes', particleColor: '#ffab4040', length: 25000, obstacles };
}

function generateLevel7(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPad, addOrb, addPortalShip, addPortalCube } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 28000) {
    addPad(x, 0);
    addBlock(x + 200, 80);
    addOrb(x + 500, 120);
    addPortalShip(x + 900, 40);
    addBlock(x + 1300, 0, 40, 120);
    addBlock(x + 1300, 220, 40, 120);
    addPortalCube(x + 1800, 40);
    addSpike(x + 2200);
    addSpike(x + 2240);
    addPad(x + 2400, 0);
    x += 2900;
  }

  return { id: 'lvl7', name: 'Abyssal Ascent', difficulty: 'Insane', bgColor: '#01579b', groundColor: '#003c8f', bgStyle: 'grid', particleColor: '#40c4ff40', length: 28000, obstacles };
}

function generateLevel8(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPortalBall, addPortalCube } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 20000) {
    addSpike(x);
    addPortalBall(x + 400, 40);
    addBlock(x + 800, 0, 400, 40);
    addSpike(x + 1000, 40);
    addBlock(x + 1400, 400, 400, 40); // Ceiling block
    addSpike(x + 1600, 360, true); // Upside down spike
    addPortalCube(x + 2000, 40);
    addSpike(x + 2400);
    x += 2800;
  }

  return { id: 'lvl8', name: 'Rolling Thunder', difficulty: 'Hard', bgColor: '#e65100', groundColor: '#bf360c', bgStyle: 'stripes', particleColor: '#ff980040', length: 20000, obstacles };
}

function generateLevel9(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPortalGravityUp, addPortalGravityDown } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 22000) {
    addBlock(x, 0);
    addPortalGravityUp(x + 400, 40);
    addSpike(x + 800, 460, true); // Upside down spike (ceiling is at 500)
    addBlock(x + 1200, 460);
    addPortalGravityDown(x + 1600, 200);
    addSpike(x + 2000);
    x += 2400;
  }

  return { id: 'lvl9', name: 'Gravity Flip', difficulty: 'Hard', bgColor: '#006064', groundColor: '#004d40', bgStyle: 'grid', particleColor: '#00bcd440', length: 22000, obstacles };
}

function generateLevel10(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPortalMini, addPortalNormal } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 24000) {
    addPortalMini(x, 40);
    addBlock(x + 400, 0, 40, 160); // Tall block, mini can jump over? Wait, mini jumps lower.
    addBlock(x + 400, 0, 40, 40); // Just a small block
    addSpike(x + 440);
    addSpike(x + 460); // Tighter spikes
    addPortalNormal(x + 800, 40);
    addBlock(x + 1200, 0);
    addSpike(x + 1500);
    x += 1800;
  }

  return { id: 'lvl10', name: 'Micro Madness', difficulty: 'Insane', bgColor: '#880e4f', groundColor: '#4a148c', bgStyle: 'stars', particleColor: '#e040fb40', length: 24000, obstacles };
}

function generateLevel11(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addOrbGravity, addPadGravity } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 26000) {
    addBlock(x, 0);
    addOrbGravity(x + 400, 80);
    addSpike(x + 800, 460, true);
    addPadGravity(x + 1200, 490, true); // Pad on the ceiling
    addSpike(x + 1600);
    x += 2000;
  }

  return { id: 'lvl11', name: 'Orbital Shift', difficulty: 'Insane', bgColor: '#1a237e', groundColor: '#000000', bgStyle: 'stripes', particleColor: '#536dfe40', length: 26000, obstacles };
}

function generateLevel12(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPortalShip, addPortalMini, addPortalNormal, addPortalCube } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 28000) {
    addPortalShip(x, 40);
    addPortalMini(x + 200, 100);
    addBlock(x + 600, 0, 40, 200);
    addBlock(x + 600, 300, 40, 200); // Tight gap for mini ship
    addPortalNormal(x + 1200, 100);
    addPortalCube(x + 1600, 40);
    addSpike(x + 2000);
    x += 2400;
  }

  return { id: 'lvl12', name: 'Tiny Aviator', difficulty: 'Demon', bgColor: '#b71c1c', groundColor: '#212121', bgStyle: 'grid', particleColor: '#ff174440', length: 28000, obstacles };
}

function generateLevel13(): LevelData {
  const obstacles: Obstacle[] = [];
  const { addSpike, addBlock, addPortalBall, addPortalGravityUp, addPortalGravityDown, addPortalCube, addOrbGravity } = createObstacleHelpers(obstacles);
  
  let x = 800;
  while (x < 30000) {
    addPortalBall(x, 40);
    addBlock(x + 400, 0, 200, 40);
    addSpike(x + 500, 40);
    addBlock(x + 800, 460, 200, 40);
    addSpike(x + 900, 420);
    addPortalCube(x + 1200, 200);
    addOrbGravity(x + 1600, 100);
    addSpike(x + 2000, 460, true);
    addPortalGravityDown(x + 2400, 200);
    addSpike(x + 2800);
    x += 3200;
  }

  return { id: 'lvl13', name: 'The Ultimate Trial', difficulty: 'Demon', bgColor: '#000000', groundColor: '#111111', bgStyle: 'stars', particleColor: '#ffffff40', length: 30000, obstacles };
}

export const levels: LevelData[] = [
  generateLevel1(),
  generateLevel2(),
  generateLevel3(),
  generateLevel4(),
  generateLevel5(),
  generateLevel6(),
  generateLevel7(),
  generateLevel8(),
  generateLevel9(),
  generateLevel10(),
  generateLevel11(),
  generateLevel12(),
  generateLevel13()
];

