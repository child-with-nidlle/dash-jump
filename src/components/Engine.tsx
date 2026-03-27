import React, { useEffect, useRef, useState } from 'react';
import { LevelData, Skin } from '../types';
import { audio } from '../utils/audio';
import { drawCube, drawShip, drawBall } from '../utils/drawCube';
import { Flag, Trash2, Pause, Play, Home, RotateCcw } from 'lucide-react';

interface EngineProps {
  level: LevelData;
  mode: 'normal' | 'practice';
  skin: Skin;
  shipSkin: Skin;
  onFinish: (percent: number) => void;
  onQuit: () => void;
}

interface Checkpoint {
  x: number;
  y: number;
  vy: number;
  rotation: number;
  gameMode: 'cube' | 'ship' | 'ball';
  cameraX: number;
  usedOrbs: Set<number>;
  gravity: number;
  isMini: boolean;
}

interface Particle {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
}

export default function Engine({ level, mode, skin, shipSkin, onFinish, onQuit }: EngineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [gameOver, setGameOver] = useState<'crashed' | 'won' | null>(null);
  const [progress, setProgress] = useState(0);
  const [checkpoints, setCheckpoints] = useState<number>(0);

  // Refs for mutable game state to avoid re-renders
  const state = useRef({
    player: { x: 150, y: 0, size: 40, vy: 0, rotation: 0, isGrounded: false, gameMode: 'cube' as 'cube' | 'ship' | 'ball', gravity: 1, isMini: false },
    cameraX: 0,
    isHoldingJump: false,
    ballSwitched: false,
    isGameOver: false,
    winState: false,
    checkpoints: [] as Checkpoint[],
    usedOrbs: new Set<number>(),
    particles: [] as Particle[],
    bgParticles: Array.from({ length: 50 }).map(() => ({
      x: Math.random() * 2000,
      y: Math.random() * 1000,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 0.5 + 0.1
    })),
    percent: 0,
    doReset: (full: boolean) => {}
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    audio.init();
    audio.playMusic(level.id === 'lvl1' ? 0 : level.id === 'lvl2' ? 1 : 2);

    let animationFrameId: number;
    const GRAVITY = -0.8;
    const JUMP_POWER = 12.5;
    const SPEED = 7;
    const GROUND_HEIGHT = 100;

    const reset = (full: boolean = false) => {
      const s = state.current;
      s.isGameOver = false;
      s.winState = false;
      setGameOver(null);

      if (full) {
        s.player.x = 150;
        s.player.y = 0;
        s.player.vy = 0;
        s.player.rotation = 0;
        s.player.gameMode = 'cube';
        s.player.gravity = 1;
        s.player.isMini = false;
        s.cameraX = 0;
        s.usedOrbs.clear();
        s.checkpoints = [];
        s.ballSwitched = false;
        setCheckpoints(0);
      } else if (mode === 'practice' && s.checkpoints.length > 0) {
        const cp = s.checkpoints[s.checkpoints.length - 1];
        s.player.x = cp.x;
        s.player.y = cp.y;
        s.player.vy = cp.vy;
        s.player.rotation = cp.rotation;
        s.player.gameMode = cp.gameMode;
        s.player.gravity = cp.gravity;
        s.player.isMini = cp.isMini;
        s.cameraX = cp.cameraX;
        s.usedOrbs = new Set(cp.usedOrbs);
        s.ballSwitched = false;
      } else {
        s.player.x = 150;
        s.player.y = 0;
        s.player.vy = 0;
        s.player.rotation = 0;
        s.player.gameMode = 'cube';
        s.player.gravity = 1;
        s.player.isMini = false;
        s.cameraX = 0;
        s.usedOrbs.clear();
        s.ballSwitched = false;
      }
      s.particles = [];
    };
    state.current.doReset = reset;

    const die = () => {
      state.current.isGameOver = true;
      state.current.winState = false;
      audio.playCrash();
      setGameOver('crashed');
      onFinish(state.current.percent);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        state.current.isHoldingJump = true;
        if (state.current.isGameOver && !state.current.winState) state.current.doReset(false);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        state.current.isHoldingJump = false;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Ignore UI clicks
      if ((e.target as HTMLElement).closest('.ui-overlay')) return;
      e.preventDefault();
      state.current.isHoldingJump = true;
      if (state.current.isGameOver && !state.current.winState) state.current.doReset(false);
    };

    const handlePointerUp = (e: PointerEvent) => {
      e.preventDefault();
      state.current.isHoldingJump = false;
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp, { passive: false });
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('pointerdown', handlePointerDown, { passive: false });
    canvas.addEventListener('pointerup', handlePointerUp, { passive: false });

    handleResize();
    reset(true);

    const update = () => {
      const s = state.current;
      if (s.isGameOver || isPaused) return;

      const CEILING_Y = 500;
      const baseSize = s.player.isMini ? 20 : 40;
      s.player.size = baseSize;
      const currentGravity = GRAVITY * (s.player.isMini ? 1.2 : 1) * s.player.gravity;
      const currentJump = JUMP_POWER * (s.player.isMini ? 0.85 : 1) * s.player.gravity;

      if (s.player.gameMode === 'ship') {
        const shipUp = (s.player.isMini ? 1.2 : 1.0) * s.player.gravity;
        const shipDown = (s.player.isMini ? 0.96 : 0.8) * s.player.gravity;
        if (s.isHoldingJump) {
          s.player.vy += shipUp;
        } else {
          s.player.vy -= shipDown;
        }
        s.player.vy *= 0.92; // Damping
        s.player.x += SPEED;
        s.player.y += s.player.vy;

        // Ceiling
        if (s.player.y > CEILING_Y - s.player.size) {
          s.player.y = CEILING_Y - s.player.size;
          s.player.vy = 0;
        }
        // Floor
        if (s.player.y <= 0) {
          s.player.y = 0;
          s.player.vy = 0;
          s.player.isGrounded = true;
        } else {
          s.player.isGrounded = false;
        }

        s.player.rotation = -s.player.vy * 3 * s.player.gravity;
        s.player.rotation = Math.max(-30, Math.min(30, s.player.rotation));
      } else {
        // Cube and Ball Physics
        s.player.vy += currentGravity;
        s.player.x += SPEED;
        s.player.y += s.player.vy;

        s.player.isGrounded = false;

        if (s.player.gravity === 1) {
          if (s.player.y <= 0) {
            s.player.y = 0;
            s.player.vy = 0;
            s.player.isGrounded = true;
          }
        } else {
          if (s.player.y >= CEILING_Y - s.player.size) {
            s.player.y = CEILING_Y - s.player.size;
            s.player.vy = 0;
            s.player.isGrounded = true;
          }
        }
      }

      s.cameraX = s.player.x - 150;

      s.percent = Math.min(100, Math.floor((s.player.x / level.length) * 100));
      setProgress(s.percent);

      if (s.player.x >= level.length) {
        s.isGameOver = true;
        s.winState = true;
        setGameOver('won');
        onFinish(100);
        return;
      }

      if (!s.player.isGrounded) {
        // Player trail particles
        if (Math.random() > 0.5) {
          s.particles.push({
            x: s.player.x + Math.random() * s.player.size,
            y: s.player.y + Math.random() * s.player.size,
            life: 20,
            maxLife: 20,
            color: s.player.gameMode === 'ship' ? shipSkin.color2 : skin.color2,
            size: Math.random() * 6 + 2,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2
          });
        }
      }

      // Update particles
      s.particles.forEach(p => {
        p.life--;
        p.x += p.vx;
        p.y += p.vy;
      });
      s.particles = s.particles.filter(p => p.life > 0);

      // Collisions
      for (const obs of level.obstacles) {
        if (obs.x + obs.w < s.player.x - 100) continue;
        if (obs.x > s.player.x + 800) break;

        const margin = obs.type === 'spike' ? 12 : 0;
        const hitX = s.player.x + s.player.size - margin > obs.x + margin && s.player.x + margin < obs.x + obs.w - margin;
        const hitY = s.player.y + s.player.size - margin > obs.y + margin && s.player.y + margin < obs.y + obs.h - margin;

        if (hitX && hitY) {
          if (obs.type === 'spike') {
            die();
          } else if (obs.type === 'block') {
            if (s.player.gravity === 1) {
              const prevBottom = s.player.y - s.player.vy;
              if (prevBottom >= obs.y + obs.h - 15 && s.player.vy <= 0) {
                s.player.y = obs.y + obs.h;
                s.player.vy = 0;
                s.player.isGrounded = true;
              } else {
                die();
              }
            } else {
              const prevTop = s.player.y + s.player.size - s.player.vy;
              if (prevTop <= obs.y + 15 && s.player.vy >= 0) {
                s.player.y = obs.y - s.player.size;
                s.player.vy = 0;
                s.player.isGrounded = true;
              } else {
                die();
              }
            }
          } else if (obs.type === 'pad') {
            if (!s.usedOrbs.has(obs.id)) {
              s.player.vy = currentJump * 1.3;
              s.player.isGrounded = false;
              s.usedOrbs.add(obs.id);
              audio.playJump();
            }
          } else if (obs.type === 'pad-gravity') {
            if (!s.usedOrbs.has(obs.id)) {
              s.player.gravity *= -1;
              s.player.vy = currentJump * 0.5;
              s.player.isGrounded = false;
              s.usedOrbs.add(obs.id);
              audio.playJump();
            }
          } else if (obs.type === 'portal-ship') {
            s.player.gameMode = 'ship';
          } else if (obs.type === 'portal-cube') {
            s.player.gameMode = 'cube';
          } else if (obs.type === 'portal-ball') {
            s.player.gameMode = 'ball';
          } else if (obs.type === 'portal-gravity-up') {
            s.player.gravity = -1;
          } else if (obs.type === 'portal-gravity-down') {
            s.player.gravity = 1;
          } else if (obs.type === 'portal-mini') {
            s.player.isMini = true;
          } else if (obs.type === 'portal-normal') {
            s.player.isMini = false;
          }
        }

        if (obs.type === 'orb' || obs.type === 'orb-gravity') {
          const dx = (s.player.x + s.player.size/2) - (obs.x + obs.w/2);
          const dy = (s.player.y + s.player.size/2) - (obs.y + obs.h/2);
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 60 && s.isHoldingJump && !s.usedOrbs.has(obs.id)) {
            if (obs.type === 'orb') {
              s.player.vy = currentJump;
            } else {
              s.player.gravity *= -1;
              s.player.vy = currentJump * 0.5;
            }
            s.usedOrbs.add(obs.id);
            s.player.isGrounded = false;
            audio.playJump();
          }
        }
      }

      // Handle jump and rotation after collisions
      if (s.player.isGrounded && s.player.gameMode === 'cube') {
        const remainder = s.player.rotation % 90;
        if (remainder !== 0) s.player.rotation = Math.round(s.player.rotation / 90) * 90;
      }

      if (s.player.gameMode === 'cube') {
        if (s.isHoldingJump && s.player.isGrounded) {
          s.player.vy = currentJump;
          s.player.isGrounded = false;
          audio.playJump();
        }

        if (!s.player.isGrounded) {
          s.player.rotation += 6 * s.player.gravity;
        }
      } else if (s.player.gameMode === 'ball') {
        if (s.isHoldingJump && s.player.isGrounded && !s.ballSwitched) {
          s.player.gravity *= -1;
          s.player.isGrounded = false;
          s.ballSwitched = true;
          audio.playJump();
        }
        if (!s.isHoldingJump) {
          s.ballSwitched = false;
        }
        s.player.rotation += 8 * s.player.gravity * (s.player.isMini ? 1.5 : 1);
      }
    };

    const draw = () => {
      const s = state.current;
      
      // BG
      ctx.fillStyle = level.bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw dynamic background based on level style
      ctx.save();
      if (level.bgStyle === 'grid') {
        ctx.strokeStyle = level.particleColor;
        ctx.lineWidth = 2;
        const gridSize = 100;
        const offsetX = -(s.cameraX * 0.2) % gridSize;
        ctx.beginPath();
        for (let x = offsetX; x < canvas.width; x += gridSize) {
          ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height);
        }
        for (let y = 0; y < canvas.height; y += gridSize) {
          ctx.moveTo(0, y); ctx.lineTo(canvas.width, y);
        }
        ctx.stroke();
      } else if (level.bgStyle === 'stars') {
        ctx.fillStyle = level.particleColor;
        s.bgParticles.forEach(p => {
          const px = (p.x - s.cameraX * p.speed) % canvas.width;
          const finalX = px < 0 ? px + canvas.width : px;
          ctx.beginPath();
          ctx.arc(finalX, p.y % canvas.height, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (level.bgStyle === 'stripes') {
        ctx.fillStyle = level.particleColor;
        const stripeWidth = 60;
        const offsetX = -(s.cameraX * 0.5) % (stripeWidth * 2);
        for (let x = offsetX - canvas.height; x < canvas.width + canvas.height; x += stripeWidth * 2) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x + stripeWidth, 0);
          ctx.lineTo(x - canvas.height + stripeWidth, canvas.height);
          ctx.lineTo(x - canvas.height, canvas.height);
          ctx.fill();
        }
      }
      ctx.restore();

      // Ground
      const groundY = canvas.height - GROUND_HEIGHT;
      ctx.fillStyle = level.groundColor;
      ctx.fillRect(0, groundY, canvas.width, GROUND_HEIGHT);
      
      ctx.strokeStyle = '#ffffff20';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(canvas.width, groundY);
      ctx.stroke();

      // Ceiling
      const CEILING_Y = 500;
      const ceilingCanvasY = groundY - CEILING_Y;
      if (ceilingCanvasY > 0) {
        ctx.fillStyle = level.groundColor;
        ctx.fillRect(0, 0, canvas.width, ceilingCanvasY);
        ctx.strokeStyle = '#ffffff20';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, ceilingCanvasY);
        ctx.lineTo(canvas.width, ceilingCanvasY);
        ctx.stroke();
      }

      // Draw Particles
      s.particles.forEach(p => {
        ctx.globalAlpha = p.life / p.maxLife;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - s.cameraX, groundY - p.y - p.size, p.size, p.size);
      });
      ctx.globalAlpha = 1;

      // Draw Checkpoint Flags
      if (mode === 'practice') {
        s.checkpoints.forEach(cp => {
          const drawX = cp.x - s.cameraX + s.player.size / 2;
          const drawY = groundY - cp.y - s.player.size;
          
          if (drawX < -50 || drawX > canvas.width + 50) return;

          // Pole
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(drawX, drawY, 4, s.player.size + 10);
          
          // Flag cloth
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.moveTo(drawX + 4, drawY);
          ctx.lineTo(drawX + 24, drawY + 12);
          ctx.lineTo(drawX + 4, drawY + 24);
          ctx.fill();
        });
      }

      // Obstacles
      level.obstacles.forEach(obs => {
        const drawX = obs.x - s.cameraX;
        const drawY = groundY - obs.y - obs.h;
        
        if (drawX < -100 || drawX > canvas.width + 100) return;

        if (obs.type === 'spike') {
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          if (obs.inverted) {
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(drawX + obs.w, drawY);
            ctx.lineTo(drawX + obs.w/2, drawY + obs.h);
          } else {
            ctx.moveTo(drawX + obs.w/2, drawY);
            ctx.lineTo(drawX + obs.w, drawY + obs.h);
            ctx.lineTo(drawX, drawY + obs.h);
          }
          ctx.fill();
        } else if (obs.type === 'block') {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(drawX, drawY, obs.w, obs.h);
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 2;
          ctx.strokeRect(drawX, drawY, obs.w, obs.h);
        } else if (obs.type === 'pad' || obs.type === 'pad-gravity') {
          ctx.fillStyle = obs.type === 'pad' ? '#eab308' : '#00bcd4';
          if (obs.inverted) {
            ctx.fillRect(drawX, drawY, obs.w, 10);
          } else {
            ctx.fillRect(drawX, drawY + obs.h - 10, obs.w, 10);
          }
        } else if (obs.type === 'orb' || obs.type === 'orb-gravity') {
          ctx.fillStyle = s.usedOrbs.has(obs.id) ? '#475569' : (obs.type === 'orb' ? '#eab308' : '#00bcd4');
          ctx.beginPath();
          ctx.arc(drawX + obs.w/2, drawY + obs.h/2, obs.w/2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.stroke();
        } else if (obs.type.startsWith('portal-')) {
          let color = '#ffffff';
          if (obs.type === 'portal-ship') color = '#ec4899';
          if (obs.type === 'portal-cube') color = '#22c55e';
          if (obs.type === 'portal-ball') color = '#f97316';
          if (obs.type === 'portal-gravity-up') color = '#00bcd4';
          if (obs.type === 'portal-gravity-down') color = '#3b82f6';
          if (obs.type === 'portal-mini') color = '#d946ef';
          if (obs.type === 'portal-normal') color = '#10b981';

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.ellipse(drawX + obs.w/2, drawY + obs.h/2, obs.w/2, obs.h/2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4;
          ctx.stroke();
        }
      });

      // Player
      const pDrawX = s.player.x - s.cameraX;
      const pDrawY = groundY - s.player.y - s.player.size;

      ctx.save();
      ctx.translate(pDrawX + s.player.size / 2, pDrawY + s.player.size / 2);
      ctx.rotate((s.player.rotation * Math.PI) / 180);
      
      if (s.player.gameMode === 'ship') {
        drawShip(ctx, s.player.size, shipSkin);
      } else if (s.player.gameMode === 'ball') {
        drawBall(ctx, s.player.size, skin, 0); // Rotation is handled by translate/rotate above
      } else {
        drawCube(ctx, s.player.size, skin);
      }
      
      ctx.restore();
    };

    const loop = () => {
      update();
      draw();
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointerup', handlePointerUp);
      audio.stopMusic();
    };
  }, [level, mode, skin, shipSkin, isPaused]); // Re-bind if these change

  const addCheckpoint = () => {
    const s = state.current;
    if (s.player.isGrounded && !s.isGameOver) {
      s.checkpoints.push({
        x: s.player.x,
        y: s.player.y,
        vy: s.player.vy,
        rotation: s.player.rotation,
        gameMode: s.player.gameMode,
        cameraX: s.cameraX,
        usedOrbs: new Set(s.usedOrbs),
        gravity: s.player.gravity,
        isMini: s.player.isMini
      });
      setCheckpoints(s.checkpoints.length);
    }
  };

  const removeCheckpoint = () => {
    state.current.checkpoints.pop();
    setCheckpoints(state.current.checkpoints.length);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white font-sans selection:bg-pink-500/30">
      <canvas 
        ref={canvasRef} 
        className="block w-full h-full cursor-pointer"
        style={{ touchAction: 'none' }}
      />
      
      {/* Top UI */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none ui-overlay">
        <div className="flex items-center gap-4 pointer-events-auto">
          <button onClick={() => setIsPaused(p => !p)} className="p-3 bg-slate-900/80 backdrop-blur rounded-xl hover:bg-slate-800 transition-colors">
            {isPaused ? <Play size={24} /> : <Pause size={24} />}
          </button>
          <div className="w-48 md:w-96 h-4 bg-slate-900/80 rounded-full overflow-hidden backdrop-blur">
            <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <span className="font-mono font-bold text-xl drop-shadow-md">{progress}%</span>
        </div>
      </div>

      {/* Practice Mode UI */}
      {mode === 'practice' && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 pointer-events-auto ui-overlay">
          <button 
            onClick={removeCheckpoint}
            disabled={checkpoints === 0}
            className="p-4 bg-red-500/80 hover:bg-red-500 disabled:opacity-50 disabled:hover:bg-red-500/80 backdrop-blur rounded-2xl shadow-lg transition-all"
          >
            <Trash2 size={32} />
          </button>
          <button 
            onClick={addCheckpoint}
            className="p-4 bg-green-500/80 hover:bg-green-500 backdrop-blur rounded-2xl shadow-lg transition-all"
          >
            <Flag size={32} />
          </button>
        </div>
      )}

      {/* Pause / Game Over Menu */}
      {(isPaused || gameOver) && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-50 pointer-events-auto ui-overlay">
          <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-wider uppercase drop-shadow-2xl">
            {gameOver === 'won' ? 'Ukończono!' : gameOver === 'crashed' ? 'Rozbity!' : 'Pauza'}
          </h2>
          
          <div className="flex gap-6">
            <button 
              onClick={onQuit}
              className="flex flex-col items-center gap-2 p-6 bg-slate-800 hover:bg-slate-700 rounded-2xl transition-all"
            >
              <Home size={48} />
              <span className="font-bold uppercase">Menu</span>
            </button>
            
            <button 
              onClick={() => {
                state.current.doReset(true);
                setIsPaused(false);
              }}
              className="flex flex-col items-center gap-2 p-6 bg-blue-600 hover:bg-blue-500 rounded-2xl transition-all"
            >
              <RotateCcw size={48} />
              <span className="font-bold uppercase">Od nowa</span>
            </button>

            {!gameOver && (
              <button 
                onClick={() => setIsPaused(false)}
                className="flex flex-col items-center gap-2 p-6 bg-green-600 hover:bg-green-500 rounded-2xl transition-all"
              >
                <Play size={48} />
                <span className="font-bold uppercase">Wznów</span>
              </button>
            )}
          </div>
          
          {gameOver === 'crashed' && (
            <p className="mt-8 text-slate-400 font-medium animate-pulse">
              {mode === 'practice' ? 'Naciśnij Spację aby wznowić od punktu kontrolnego' : 'Naciśnij Spację aby spróbować ponownie'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
