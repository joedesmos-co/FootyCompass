import { getClub } from './football.js';
import { getClubColors, getInitials } from '../data/brand.js';

const NAME_PARTICLES = new Set(['van', 'von', 'de', 'der', 'den', 'di', 'da', 'dos', 'del', 'la', 'le', 'bin', 'al', 'el']);
const EXPORT_NAME_OVERRIDES = {
  'ronaldo-nazario': 'Ronaldo',
  'vinicius-junior': 'Vinícius Jr',
  'son-heung-min': 'Son',
  'mohamed-salah': 'Salah',
  'kevin-de-bruyne': 'De Bruyne',
  'virgil-van-dijk': 'Van Dijk',
  'ruud-van-nistelrooy': 'Van Nistelrooy',
  'raphael-varane': 'Varane',
};

function exportName(player) {
  if (EXPORT_NAME_OVERRIDES[player.id]) return EXPORT_NAME_OVERRIDES[player.id];
  const tokens = player.name.split(' ').filter(Boolean);
  if (tokens.length >= 2 && NAME_PARTICLES.has(tokens[tokens.length - 2].toLowerCase())) {
    return tokens.slice(-2).join(' ');
  }
  return tokens[tokens.length - 1] || player.name;
}

const PALETTE = {
  paper: '#fcfaf5',
  surface: '#f0ece3',
  ink: '#202923',
  muted: '#686b64',
  accent: '#a82c28',
  pitch: '#274a37',
  line: '#e3dfd6',
  cream: '#fcfaf5',
};

function fitFont(ctx, text, maxWidth, startSize, family, weight = '600') {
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
  ctx.fillStyle = PALETTE.pitch;
  ctx.fillRect(x, y, width, height);
  ctx.fillStyle = 'rgba(252,250,245,0.04)';
  for (let i = 0; i < 10; i += 2) ctx.fillRect(x + (i * width) / 10, y, width / 10, height);
  ctx.strokeStyle = 'rgba(252,250,245,0.62)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 8, y + 8, width - 16, height - 16);
  ctx.beginPath(); ctx.moveTo(x + 8, y + height / 2); ctx.lineTo(x + width - 8, y + height / 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + width / 2, y + height / 2, width * 0.115, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + width / 2, y + height / 2, 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(252,250,245,0.7)'; ctx.fill();
  const boxW = width * 0.58; const boxH = height * 0.155; const sixW = width * 0.3; const sixH = height * 0.055;
  ctx.strokeRect(x + (width - boxW) / 2, y + 8, boxW, boxH);
  ctx.strokeRect(x + (width - sixW) / 2, y + 8, sixW, sixH);
  ctx.strokeRect(x + (width - boxW) / 2, y + height - boxH - 8, boxW, boxH);
  ctx.strokeRect(x + (width - sixW) / 2, y + height - sixH - 8, sixW, sixH);
  ctx.restore();
}

function drawCompass(ctx, x, y, size) {
  const r = size / 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.75); ctx.lineTo(r * 0.2, -r * 0.16); ctx.lineTo(0, 0); ctx.lineTo(-r * 0.2, -r * 0.16); ctx.closePath();
  ctx.fillStyle = PALETTE.accent; ctx.fill();
  ctx.strokeStyle = 'rgba(32,41,35,0.3)';
  ctx.beginPath();
  ctx.moveTo(0, r * 0.75); ctx.lineTo(r * 0.2, r * 0.16); ctx.lineTo(0, 0); ctx.lineTo(-r * 0.2, r * 0.16); ctx.closePath(); ctx.stroke();
  ctx.restore();
}

export async function exportLineupPng({ title, formation, slotDefs, playersBySlot }) {
  if (typeof document === 'undefined') return false;
  try { await document.fonts.ready; } catch { /* fallback fonts */ }

  const width = 1200;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = PALETTE.accent;
  ctx.fillRect(0, 0, width, 12);

  drawCompass(ctx, 82, 82, 42);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '800 30px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('FootyCompass', 118, 84);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = '700 12px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('THE TACTICS BOARD  /  STARTING XI', 118, 106);

  const titleSize = fitFont(ctx, title || 'My FootyCompass XI', 1020, 56, 'Archivo, Helvetica Neue, Arial, sans-serif', '800');
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 ${titleSize}px Archivo, Helvetica Neue, Arial, sans-serif`;
  ctx.fillText(title || 'My FootyCompass XI', 80, 190);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '600 15px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText(`${formation}  ·  ${Object.values(playersBySlot).filter(Boolean).length}/11 selected  ·  Built at footycompass.com`, 82, 220);

  const px = 130;
  const py = 254;
  const pw = 940;
  const ph = 1120;
  drawPitch(ctx, px, py, pw, ph);

  ctx.fillStyle = PALETTE.cream;
  ctx.font = '700 12px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('FORMATION', px + 22, py + 34);
  ctx.font = '800 30px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText(formation, px + 22, py + 68);
  ctx.textAlign = 'right';
  ctx.fillText(`${Object.values(playersBySlot).filter(Boolean).length}/11`, px + pw - 22, py + 42);
  ctx.textAlign = 'left';

  for (const slot of slotDefs) {
    const player = playersBySlot[slot.id];
    const cx = px + (slot.x / 100) * pw;
    const cy = py + (slot.y / 100) * ph;
    if (!player) continue;
    const club = player.lastClubId ? getClub(player.lastClubId) : null;
    const { primary } = getClubColors(club || player.id);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.cream; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = primary; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '800 18px Archivo, Helvetica Neue, Arial, sans-serif';
    ctx.fillText(getInitials(player.name), 0, 0);
    ctx.textBaseline = 'alphabetic';
    const surname = exportName(player);
    ctx.fillStyle = PALETTE.cream;
    const surnameSize = fitFont(ctx, surname, 96, 12, 'Archivo, Helvetica Neue, Arial, sans-serif', '700');
    ctx.font = `700 ${surnameSize}px Archivo, Helvetica Neue, Arial, sans-serif`;
    ctx.fillText(surname, 0, 54);
    ctx.fillStyle = 'rgba(252,250,245,0.76)';
    ctx.font = '600 9px Archivo, Helvetica Neue, Arial, sans-serif';
    ctx.fillText(slot.label, 0, 68);
    ctx.restore();
  }

  ctx.strokeStyle = PALETTE.line;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(80, 1460); ctx.lineTo(1120, 1460); ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 13px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('Sourced player records · original FootyCompass marks · no official crests', 80, 1498);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '500 12px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('A design reference from FootyCompass. The exported XI is a user selection, not a sourced lineup.', 80, 1522);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = '700 11px Archivo, Helvetica Neue, Arial, sans-serif';
  ctx.fillText('FOOTBALL, PROPERLY RECORDED.', 80, 1554);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) { resolve(false); return; }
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
