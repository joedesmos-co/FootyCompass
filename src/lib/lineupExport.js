import { getClub } from './football.js';
import { getClubColors, getContrastInk, getInitials } from '../data/brand.js';

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fitFont(ctx, text, maxWidth, startSize, family, weight = '600') {
  let size = startSize;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 1;
  } while (size > 10);
  return size;
}

function drawCompass(ctx, x, y, size) {
  const r = size / 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = 'rgba(244,244,237,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#C4FA62';
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.22, -r * 0.2);
  ctx.lineTo(0, 0);
  ctx.lineTo(-r * 0.22, -r * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(244,244,237,0.6)';
  ctx.beginPath();
  ctx.moveTo(0, r); ctx.lineTo(r * 0.22, r * 0.2); ctx.lineTo(0, 0); ctx.lineTo(-r * 0.22, r * 0.2); ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = '#F4F4ED';
  ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawPitch(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#172417';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(244,244,237,0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, w * 0.0915 * 1.05, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(244,244,237,0.5)'; ctx.fill();
  const boxW = w * 0.6; const boxH = h * 0.165; const sixW = w * 0.3; const sixH = h * 0.055;
  ctx.strokeRect(x + (w - boxW) / 2, y, boxW, boxH);
  ctx.strokeRect(x + (w - sixW) / 2, y, sixW, sixH);
  ctx.strokeRect(x + (w - boxW) / 2, y + h - boxH, boxW, boxH);
  ctx.strokeRect(x + (w - sixW) / 2, y + h - sixH, sixW, sixH);
  ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.115, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.885, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export async function exportLineupPng({ title, formation, slotDefs, playersBySlot }) {
  if (typeof document === 'undefined') return false;
  try {
    await document.fonts.ready;
  } catch {
    // continue with fallback fonts
  }

  const width = 1200;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Background
  ctx.fillStyle = '#101410';
  ctx.fillRect(0, 0, width, height);

  // Header
  drawCompass(ctx, 92, 95, 58);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F4F4ED';
  ctx.font = '800 28px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('FOOTY', 136, 86);
  const footyWidth = ctx.measureText('FOOTY').width;
  ctx.font = '300 28px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('COMPASS', 136 + footyWidth + 10, 86);
  ctx.fillStyle = '#8D9990';
  ctx.font = '400 17px "Instrument Sans", Helvetica Neue, Arial, sans-serif';
  ctx.fillText('FOOTBALL DISCOVERY', 136, 116);

  ctx.textAlign = 'left';
  const titleSize = fitFont(ctx, title || 'My FootyCompass XI', 1030, 64, 'Archivo, Helvetica Neue, Arial, sans-serif', '800');
  ctx.fillStyle = '#F4F4ED';
  ctx.font = `800 ${titleSize}px Archivo, Helvetica Neue, Arial, sans-serif`;
  ctx.fillText(title || 'My FootyCompass XI', 84, 208);
  ctx.fillStyle = '#C4FA62';
  ctx.font = '600 18px "Instrument Sans", Helvetica Neue, Arial, sans-serif';
  ctx.fillText(`${formation} · ${Object.values(playersBySlot).filter(Boolean).length}/11 selected`, 84, 250);

  // Pitch
  const px = 180;
  const py = 286;
  const pw = 840;
  const ph = 1180;
  drawPitch(ctx, px, py, pw, ph);

  const slotW = 82;
  for (const slot of slotDefs) {
    const player = playersBySlot[slot.id];
    const cx = px + (slot.x / 100) * pw;
    const cy = py + (slot.y / 100) * ph;
    ctx.save();
    ctx.translate(cx, cy);
    if (player) {
      const club = player.lastClubId ? getClub(player.lastClubId) : null;
      const { primary, secondary } = getClubColors(club || player.id);
      const ink = getContrastInk(primary);
      roundRect(ctx, -slotW / 2, -slotW / 2, slotW, slotW, 4);
      ctx.fillStyle = primary;
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(slotW / 2, -slotW / 2);
      ctx.lineTo(slotW / 2, slotW / 2);
      ctx.lineTo(-slotW / 2, slotW / 2);
      ctx.closePath();
      ctx.fillStyle = secondary;
      ctx.globalAlpha = 0.95;
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(244,244,237,0.38)';
      ctx.lineWidth = 1.5;
      roundRect(ctx, -slotW / 2, -slotW / 2, slotW, slotW, 4);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const initials = getInitials(player.name);
      const plateW = Math.min(slotW - 12, 14 + initials.length * 13);
      ctx.fillStyle = ink;
      roundRect(ctx, -plateW / 2, -13, plateW, 26, 2);
      ctx.fill();
      ctx.fillStyle = primary;
      ctx.font = '800 16px Archivo, Helvetica Neue, Arial, sans-serif';
      ctx.fillText(initials, 0, 0);
      ctx.fillStyle = ink;
      ctx.font = '700 9px "Instrument Sans", Helvetica Neue, Arial, sans-serif';
      ctx.fillText(slot.label, 0, slotW / 2 - 10);
      ctx.fillStyle = '#F4F4ED';
      const nameSize = fitFont(ctx, player.name, 180, 17, '"Instrument Sans", Helvetica Neue, Arial, sans-serif', '600');
      ctx.font = `600 ${nameSize}px "Instrument Sans", Helvetica Neue, Arial, sans-serif`;
      ctx.fillText(player.name, 0, slotW / 2 + 20);
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -16); ctx.lineTo(16, 0); ctx.lineTo(0, 16); ctx.lineTo(-16, 0); ctx.closePath();
      ctx.strokeStyle = 'rgba(244,244,237,0.42)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(244,244,237,0.5)';
      ctx.font = '700 11px "Instrument Sans", Helvetica Neue, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(slot.label, 0, 32);
    }
    ctx.restore();
  }

  // Footer
  ctx.strokeStyle = 'rgba(244,244,237,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(84, 1516); ctx.lineTo(1116, 1516); ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#C4FA62';
  ctx.font = '700 18px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('FOOTYCOMPASS.COM', 84, 1554);
  ctx.fillStyle = '#8D9990';
  ctx.font = '400 16px "Instrument Sans", Helvetica Neue, Arial, sans-serif';
  ctx.fillText('Built with sourced career data · original marks · no official crests or player photos', 84, 1580);
  ctx.textAlign = 'right';
  ctx.fillText('29 Nov 2026', 1116, 1554);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(false);
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const slug = (title || 'footycompass-xi').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'footycompass-xi';
      link.href = url;
      link.download = `${slug}-${formation.replace(/[^a-z0-9]+/gi, '-')}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve(true);
    }, 'image/png');
  });
}
