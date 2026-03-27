import { Skin } from '../types';

export function drawCube(ctx: CanvasRenderingContext2D, size: number, skin: Skin) {
  const s = size;
  
  // Base background
  ctx.fillStyle = skin.color1;
  ctx.fillRect(-s / 2, -s / 2, s, s);
  
  // Base border
  ctx.strokeStyle = skin.color2;
  ctx.lineWidth = Math.max(2, s * 0.08);
  ctx.strokeRect(-s / 2, -s / 2, s, s);

  ctx.fillStyle = skin.color2;
  ctx.strokeStyle = skin.color2;

  switch (skin.pattern) {
    case 'classic':
      ctx.lineWidth = Math.max(2, s * 0.08);
      ctx.strokeRect(-s * 0.3, -s * 0.3, s * 0.6, s * 0.6);
      break;
      
    case 'cyclops':
      ctx.fillRect(-s * 0.25, -s * 0.25, s * 0.5, s * 0.5);
      ctx.fillStyle = skin.color1;
      ctx.fillRect(-s * 0.1, -s * 0.1, s * 0.2, s * 0.2);
      break;
      
    case 'ninja':
      ctx.fillStyle = '#00000099';
      ctx.fillRect(-s * 0.5, -s * 0.2, s, s * 0.4);
      ctx.fillStyle = skin.color2;
      ctx.fillRect(-s * 0.3, -s * 0.1, s * 0.2, s * 0.2);
      ctx.fillRect(s * 0.1, -s * 0.1, s * 0.2, s * 0.2);
      break;
      
    case 'cross':
      ctx.lineWidth = Math.max(2, s * 0.1);
      ctx.beginPath();
      ctx.moveTo(-s * 0.3, -s * 0.3);
      ctx.lineTo(s * 0.3, s * 0.3);
      ctx.moveTo(s * 0.3, -s * 0.3);
      ctx.lineTo(-s * 0.3, s * 0.3);
      ctx.stroke();
      break;
      
    case 'dots':
      const d = s * 0.15;
      ctx.fillRect(-s * 0.35, -s * 0.35, d, d);
      ctx.fillRect(s * 0.2, -s * 0.35, d, d);
      ctx.fillRect(-s * 0.35, s * 0.2, d, d);
      ctx.fillRect(s * 0.2, s * 0.2, d, d);
      break;
      
    case 'grid':
      ctx.lineWidth = Math.max(2, s * 0.08);
      ctx.beginPath();
      ctx.moveTo(-s * 0.16, -s * 0.5); ctx.lineTo(-s * 0.16, s * 0.5);
      ctx.moveTo(s * 0.16, -s * 0.5); ctx.lineTo(s * 0.16, s * 0.5);
      ctx.moveTo(-s * 0.5, -s * 0.16); ctx.lineTo(s * 0.5, -s * 0.16);
      ctx.moveTo(-s * 0.5, s * 0.16); ctx.lineTo(s * 0.5, s * 0.16);
      ctx.stroke();
      break;
      
    case 'smile':
      ctx.fillRect(-s * 0.25, -s * 0.25, s * 0.15, s * 0.15);
      ctx.fillRect(s * 0.1, -s * 0.25, s * 0.15, s * 0.15);
      ctx.lineWidth = Math.max(2, s * 0.08);
      ctx.beginPath();
      ctx.arc(0, s * 0.1, s * 0.25, 0, Math.PI, false);
      ctx.stroke();
      break;
      
    case 'demon':
      // Angry eyes
      ctx.lineWidth = Math.max(2, s * 0.1);
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, -s * 0.3); ctx.lineTo(-s * 0.1, -s * 0.1);
      ctx.moveTo(s * 0.4, -s * 0.3); ctx.lineTo(s * 0.1, -s * 0.1);
      ctx.stroke();
      // Horns
      ctx.fillStyle = skin.color2;
      ctx.beginPath();
      ctx.moveTo(-s * 0.3, -s * 0.5); ctx.lineTo(-s * 0.2, -s * 0.7); ctx.lineTo(-s * 0.1, -s * 0.5);
      ctx.moveTo(s * 0.3, -s * 0.5); ctx.lineTo(s * 0.2, -s * 0.7); ctx.lineTo(s * 0.1, -s * 0.5);
      ctx.fill();
      break;
      
    case 'robot':
      ctx.fillRect(-s * 0.4, -s * 0.15, s * 0.8, s * 0.3);
      ctx.fillStyle = skin.color1;
      ctx.fillRect(-s * 0.3, -s * 0.05, s * 0.6, s * 0.1);
      ctx.fillStyle = skin.color2;
      ctx.fillRect(-s * 0.05, -s * 0.05, s * 0.1, s * 0.1); // glowing eye
      break;
      
    case 'spiral':
      ctx.lineWidth = Math.max(2, s * 0.06);
      ctx.beginPath();
      ctx.moveTo(-s * 0.3, -s * 0.3); ctx.lineTo(s * 0.3, -s * 0.3);
      ctx.lineTo(s * 0.3, s * 0.3); ctx.lineTo(-s * 0.15, s * 0.3);
      ctx.lineTo(-s * 0.15, -s * 0.15); ctx.lineTo(s * 0.15, -s * 0.15);
      ctx.lineTo(s * 0.15, s * 0.15); ctx.lineTo(0, s * 0.15);
      ctx.stroke();
      break;
  }
}

export function drawBall(ctx: CanvasRenderingContext2D, size: number, skin: Skin, rotation: number) {
  ctx.save();
  ctx.rotate((rotation * Math.PI) / 180);
  
  const radius = size / 2;
  
  ctx.fillStyle = skin.color1;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(2, size * 0.05);
  ctx.stroke();
  
  ctx.fillStyle = skin.color2;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.6, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(radius * 0.3, -radius * 0.3, radius * 0.15, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
}

export function drawShip(ctx: CanvasRenderingContext2D, size: number, skin: Skin) {
  const s = size;
  ctx.fillStyle = skin.color1;
  ctx.strokeStyle = skin.color2;
  ctx.lineWidth = Math.max(2, s * 0.08);
  
  ctx.beginPath();
  // Basic ship shape (rocket-like)
  ctx.moveTo(-s * 0.6, -s * 0.2);
  ctx.lineTo(s * 0.3, -s * 0.2);
  ctx.lineTo(s * 0.6, 0);
  ctx.lineTo(s * 0.3, s * 0.2);
  ctx.lineTo(-s * 0.6, s * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Window
  ctx.fillStyle = '#a5f3fc';
  ctx.beginPath();
  ctx.arc(s * 0.1, 0, s * 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}
