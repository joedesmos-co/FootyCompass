function loadImage(src) {
  if (!src) return Promise.resolve(null);
  return new Promise((resolve) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function wrap(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCover(ctx, image, x, y, width, height) {
  if (!image) return;
  const scale = Math.max(width / image.width, height / image.height);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  const sourceX = (image.width - sourceWidth) / 2;
  const sourceY = Math.max(0, (image.height - sourceHeight) * 0.15);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
  ctx.restore();
}

export async function renderShareCard(card) {
  if (typeof document === 'undefined') return null;
  await document.fonts?.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  const paper = '#F2EAD8';
  const muted = '#B9B2A3';
  const lime = '#D8FF5F';
  const red = '#B33228';

  ctx.fillStyle = '#12130F';
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = 'rgba(179,50,40,0.22)';
  ctx.beginPath();
  ctx.moveTo(760, 0);
  ctx.lineTo(1080, 0);
  ctx.lineTo(1080, 1350);
  ctx.lineTo(900, 1350);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lime;
  ctx.fillRect(72, 76, 10, 92);

  ctx.fillStyle = lime;
  ctx.font = '700 24px "Instrument Sans", system-ui, sans-serif';
  ctx.letterSpacing = '3px';
  ctx.fillText((card.eyebrow || 'FOOTYCOMPASS FLAIR').toUpperCase(), 106, 104);
  ctx.letterSpacing = '0px';

  const image = await loadImage(card.image);
  const hasImage = Boolean(image);
  const textWidth = hasImage ? 590 : 900;
  ctx.fillStyle = paper;
  ctx.font = '800 108px "Barlow Condensed", "Arial Narrow", sans-serif';
  const titleLines = wrap(ctx, card.title || 'FootyCompass', textWidth).slice(0, 3);
  let cursor = 220;
  for (const line of titleLines) {
    ctx.fillText(line, 72, cursor);
    cursor += 100;
  }

  ctx.fillStyle = muted;
  ctx.font = '500 32px "Instrument Sans", system-ui, sans-serif';
  const subtitleLines = wrap(ctx, card.subtitle || '', textWidth).slice(0, 3);
  for (const line of subtitleLines) {
    ctx.fillText(line, 72, cursor + 8);
    cursor += 42;
  }

  if (hasImage) {
    drawCover(ctx, image, 700, 190, 308, 390);
    ctx.strokeStyle = 'rgba(242,234,216,0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(700, 190, 308, 390);
  }

  if (card.big) {
    ctx.fillStyle = card.bigTone === 'red' ? '#FF9184' : paper;
    ctx.font = '800 168px "Barlow Condensed", "Arial Narrow", sans-serif';
    const bigLines = wrap(ctx, card.big, hasImage ? 590 : 900).slice(0, 2);
    let bigY = Math.max(cursor + 150, 560);
    for (const line of bigLines) {
      ctx.fillText(line, 72, bigY);
      bigY += 150;
    }
    cursor = bigY - 90;
  }

  if (card.marks) {
    ctx.fillStyle = lime;
    ctx.font = '600 54px "Barlow Condensed", monospace';
    ctx.fillText(card.marks, 72, cursor + 70);
    cursor += 110;
  }

  ctx.fillStyle = paper;
  ctx.font = '500 30px "Instrument Sans", system-ui, sans-serif';
  for (const line of (card.lines || []).slice(0, 8)) {
    ctx.fillStyle = red;
    ctx.fillRect(74, cursor + 10, 12, 12);
    ctx.fillStyle = paper;
    ctx.fillText(String(line), 102, cursor + 24);
    cursor += 48;
  }

  ctx.fillStyle = lime;
  ctx.fillRect(72, 1240, 936, 4);
  ctx.fillStyle = paper;
  ctx.font = '700 26px "Instrument Sans", system-ui, sans-serif';
  ctx.fillText('FOOTYCOMPASS FLAIR', 72, 1294);
  ctx.fillStyle = muted;
  ctx.font = '400 24px "Instrument Sans", system-ui, sans-serif';
  const footer = card.footer || 'footycompass.com/design-lab/flair';
  const footerWidth = ctx.measureText(footer).width;
  ctx.fillText(footer, 1008 - footerWidth, 1294);

  return canvas;
}

export async function downloadShareCard(card) {
  const canvas = await renderShareCard(card);
  if (!canvas) throw new Error('Canvas unavailable');
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Image encoding failed');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = card.filename || 'footycompass-share.png';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}
