import { getClubColors } from '../../data/brand.js';
import { getInitials } from '../../data/brand.js';

function fitText(ctx, text, maxWidth, startSize, family, weight = '600') {
  let size = startSize;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 1;
  } while (size > 9);
  return size;
}

function drawPitch(ctx, x, y, width, height) {
  ctx.save();
  ctx.fillStyle = '#264936';
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = 'rgba(255, 252, 246, 0.035)';
  for (let i = 0; i < 10; i += 1) {
    if (i % 2 === 0) ctx.fillRect(x + (i * width) / 10, y, width / 10, height);
  }
  ctx.strokeStyle = 'rgba(255, 252, 246, 0.62)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 8, y + 8, width - 16, height - 16);
  ctx.beginPath();
  ctx.moveTo(x + 8, y + height / 2);
  ctx.lineTo(x + width - 8, y + height / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + width / 2, y + height / 2, width * 0.115, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + width / 2, y + height / 2, 3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 252, 246, 0.6)';
  ctx.fill();

  const boxWidth = width * 0.58;
  const boxHeight = height * 0.155;
  const sixWidth = width * 0.3;
  const sixHeight = height * 0.055;
  ctx.strokeRect(x + (width - boxWidth) / 2, y + 8, boxWidth, boxHeight);
  ctx.strokeRect(x + (width - sixWidth) / 2, y + 8, sixWidth, sixHeight);
  ctx.strokeRect(x + (width - boxWidth) / 2, y + height - boxHeight - 8, boxWidth, boxHeight);
  ctx.strokeRect(x + (width - sixWidth) / 2, y + height - sixHeight - 8, sixWidth, sixHeight);
  ctx.beginPath();
  ctx.arc(x + width / 2, y + 8 + boxHeight * 0.72, 4, 0, Math.PI * 2);
  ctx.arc(x + width / 2, y + height - 8 - boxHeight * 0.72, 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 252, 246, 0.6)';
  ctx.fill();
  ctx.restore();
}

export async function exportCultureLineup({ title, formation, slotDefs, playersBySlot }) {
  if (typeof document === 'undefined') return false;
  try {
    await document.fonts.ready;
  } catch {
    // Continue with fallbacks if the font API is unavailable.
  }

  const width = 1200;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  ctx.fillStyle = '#f4efe4';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#ae302b';
  ctx.fillRect(0, 0, width, 18);

  ctx.fillStyle = '#20221f';
  ctx.font = '700 34px Fraunces, Georgia, serif';
  ctx.fillText('FootyCompass', 78, 84);
  ctx.fillStyle = '#ae302b';
  ctx.font = '700 13px Archivo, Arial, sans-serif';
  ctx.fillText('THE TACTICS BOARD  /  FOOTBALL CULTURE', 80, 112);

  const titleSize = fitText(ctx, title || 'My Football Culture XI', 930, 62, 'Anton, Impact, sans-serif', '400');
  ctx.fillStyle = '#20221f';
  ctx.font = `400 ${titleSize}px Anton, Impact, sans-serif`;
  ctx.fillText(title || 'My Football Culture XI', 78, 182);
  ctx.fillStyle = '#5f5b52';
  ctx.font = '600 15px Archivo, Arial, sans-serif';
  ctx.fillText(`${formation}  ·  11/11 selected  ·  Built at footycompass.com`, 80, 214);

  const px = 130;
  const py = 248;
  const pw = 940;
  const ph = 1120;
  drawPitch(ctx, px, py, pw, ph);

  const selectedCount = Object.values(playersBySlot).filter(Boolean).length;
  ctx.fillStyle = '#fffcf6';
  ctx.font = '700 14px Archivo, Arial, sans-serif';
  ctx.fillText('FORMATION', px + 20, py + 36);
  ctx.font = '400 34px Anton, Impact, sans-serif';
  ctx.fillText(formation, px + 20, py + 72);
  ctx.font = '700 14px Archivo, Arial, sans-serif';
  ctx.fillText(`${selectedCount}/11`, px + pw - 64, py + 36);

  for (const slot of slotDefs) {
    const player = playersBySlot[slot.id];
    if (!player) continue;
    const cx = px + (slot.x / 100) * pw;
    const cy = py + (slot.y / 100) * ph;
    const club = player.lastClubId ? { id: player.lastClubId } : null;
    const colors = getClubColors(club || player.id);
    const initials = getInitials(player.name);
    const surname = player.name.split(' ').slice(-1)[0];

    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.fillStyle = '#fffcf6';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = colors.primary;
    ctx.stroke();
    ctx.fillStyle = '#20221f';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '400 22px Anton, Impact, sans-serif';
    ctx.fillText(initials, 0, -2);
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#fffcf6';
    ctx.font = '700 11px Archivo, Arial, sans-serif';
    const nameSize = fitText(ctx, surname, 112, 13, 'Archivo, Arial, sans-serif', '700');
    ctx.font = `700 ${nameSize}px Archivo, Arial, sans-serif`;
    ctx.fillText(surname, 0, 58);
    ctx.fillStyle = 'rgba(255, 252, 246, 0.82)';
    ctx.font = '600 9px Archivo, Arial, sans-serif';
    ctx.fillText(slot.label, 0, 73);
    ctx.restore();
  }

  ctx.fillStyle = '#20221f';
  ctx.fillRect(0, 1460, width, 2);
  ctx.fillStyle = '#5f5b52';
  ctx.font = '500 13px Archivo, Arial, sans-serif';
  ctx.fillText('A design reference from FootyCompass. Players and spells from the sourced dataset; no ratings or invented shirt numbers.', 80, 1502);
  ctx.fillStyle = '#ae302b';
  ctx.font = '700 12px Archivo, Arial, sans-serif';
  ctx.fillText('FOOTBALL CULTURE  /  THE TACTICS BOARD', 80, 1534);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${(title || 'footycompass-xi').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'footycompass-xi'}.png`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}
