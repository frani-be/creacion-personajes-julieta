import type { ExportFormat } from '../types/character';

export interface RenderedCharacterPng {
  blob: Blob;
  dataUrl: string;
  file: File;
  fileName: string;
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'mi-julieta'
  );
}

const RED = '#e3173a';
const INK = '#1d1a1a';
const PAPER = '#fffdfa';
const SCRIPT = "'Caveat Brush', 'Comic Sans MS', cursive";
const HAND = "'Patrick Hand', 'Comic Sans MS', cursive";
const DISPLAY = "'Playfair Display', Georgia, serif";
const CREDIT = 'Universo Julieta · Florencia Olivos';

async function loadBrandFonts(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load(`120px ${SCRIPT}`),
      document.fonts.load(`40px ${HAND}`),
      document.fonts.load(`800 60px ${DISPLAY}`),
    ]);
  } catch {
    // Si las fuentes no cargan usamos las alternativas del sistema
  }
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, rotate = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = INK;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}

function drawGrid(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, step: number, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let gx = x + step; gx < x + w; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  for (let gy = y + step; gy < y + h; gy += step) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTag(ctx: CanvasRenderingContext2D, x: number, y: number, label: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.06);
  ctx.fillStyle = INK;
  ctx.fillRect(8, 8, 250, 76);
  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, 250, 76);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 250, 76);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = `58px ${SCRIPT}`;
  ctx.fillText(label, 125, 58);
  ctx.restore();
}

/** Historia 9:16 como tapa de agenda Julieta: rojo, papel cuadriculado, elástico negro */
function drawStory(ctx: CanvasRenderingContext2D, img: HTMLImageElement, name: string, mood: string) {
  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, 1080, 1920);

  // Elástico negro de la agenda
  ctx.fillStyle = INK;
  ctx.fillRect(1004, 0, 34, 1920);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = `168px ${SCRIPT}`;
  ctx.fillText('Julieta', 520, 215);
  ctx.font = `46px ${HAND}`;
  ctx.fillText('mi look del día', 520, 285);

  // Página de agenda inclinada
  ctx.save();
  ctx.translate(520, 930);
  ctx.rotate(-0.025);
  ctx.fillStyle = INK;
  ctx.fillRect(-430 + 16, -560 + 16, 860, 1180);
  ctx.fillStyle = PAPER;
  ctx.fillRect(-430, -560, 860, 1180);
  drawGrid(ctx, -430, -560, 860, 1180, 34, '#f3d3d7');
  ctx.drawImage(img, -400, -530, 800, 800);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.strokeRect(-400, -530, 800, 800);
  ctx.strokeRect(-430, -560, 860, 1180);
  ctx.fillStyle = INK;
  ctx.font = `800 68px ${DISPLAY}`;
  ctx.fillText(name, 0, 372);
  if (mood) {
    ctx.fillStyle = RED;
    ctx.font = `52px ${HAND}`;
    ctx.fillText(`"${mood}"`, 0, 452);
  }
  ctx.fillStyle = '#5d5552';
  ctx.font = `34px ${HAND}`;
  ctx.fillText('hoy me vestí así', 0, 540);
  ctx.restore();

  drawStar(ctx, 110, 380, 44, '#ffffff', -14);
  drawStar(ctx, 950, 470, 30, INK, 12);
  drawStar(ctx, 96, 1560, 34, INK, 8);
  drawStar(ctx, 930, 1600, 46, '#ffffff', -10);

  ctx.fillStyle = '#ffffff';
  ctx.font = `40px ${HAND}`;
  ctx.fillText(CREDIT, 520, 1810);
}

/** Postal 4:5 imprimible con marco rojo y papel de agenda */
function drawPostcard(ctx: CanvasRenderingContext2D, img: HTMLImageElement, name: string, mood: string) {
  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, 1200, 1500);
  ctx.fillStyle = PAPER;
  ctx.fillRect(36, 36, 1128, 1428);
  drawGrid(ctx, 36, 36, 1128, 1428, 36, '#f3d3d7');
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.strokeRect(36, 36, 1128, 1428);

  ctx.fillStyle = INK;
  ctx.fillRect(112, 112, 976, 976);
  ctx.drawImage(img, 100, 100, 976, 976);
  ctx.strokeRect(100, 100, 976, 976);

  ctx.textAlign = 'left';
  ctx.fillStyle = RED;
  ctx.font = `120px ${SCRIPT}`;
  ctx.fillText('Julieta', 100, 1235);

  ctx.fillStyle = INK;
  ctx.font = `800 54px ${DISPLAY}`;
  ctx.fillText(name, 100, 1315);
  if (mood) {
    ctx.fillStyle = RED;
    ctx.font = `44px ${HAND}`;
    ctx.fillText(`"${mood}"`, 100, 1380);
  }

  // Sello de edición
  ctx.save();
  ctx.translate(960, 1250);
  ctx.rotate(-0.18);
  ctx.beginPath();
  ctx.arc(0, 0, 112, 0, Math.PI * 2);
  ctx.fillStyle = RED;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 92, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = `34px ${HAND}`;
  ctx.fillText('Edición', 0, -14);
  ctx.font = `52px ${SCRIPT}`;
  ctx.fillText('Moda', 0, 38);
  ctx.restore();

  ctx.textAlign = 'right';
  ctx.fillStyle = '#5d5552';
  ctx.font = `30px ${HAND}`;
  ctx.fillText(CREDIT, 1100, 1432);
  drawStar(ctx, 1110, 92, 34, INK, 14);
}

export async function renderCharacterPng(
  svgEl: SVGSVGElement,
  characterName: string,
  moodPhrase: string,
  format: ExportFormat,
  backgroundHex: string
): Promise<RenderedCharacterPng> {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('width', '1080');
  clone.setAttribute('height', '1080');

  const serializer = new XMLSerializer();
  const svgMarkup = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    const isStory = format === 'story';
    const isPrint = format === 'print';
    canvas.width = isPrint ? 1200 : 1080;
    canvas.height = isStory ? 1920 : isPrint ? 1500 : 1080;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    await loadBrandFonts();
    const name = characterName.trim() || 'Mi look';
    const mood = moodPhrase.trim();

    if (isStory) {
      drawStory(ctx, img, name, mood);
    } else if (isPrint) {
      drawPostcard(ctx, img, name, mood);
    } else {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, 1080, 1080);
      ctx.drawImage(img, 0, 0, 1080, 1080);
      drawTag(ctx, 1080 - 300, 1080 - 112, 'Julieta');
    }

    const fileName = `${slugify(characterName)}-${format}.png`;
    const dataUrl = canvas.toDataURL('image/png');
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error('Failed to create PNG blob'));
      }, 'image/png');
    });
    const file = new File([blob], fileName, { type: 'image/png' });

    return { blob, dataUrl, file, fileName };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function triggerPngDownload(dataUrl: string, fileName: string): void {
  const link = document.createElement('a');
  link.download = fileName;
  link.href = dataUrl;
  link.click();
}

export async function exportCharacterPng(
  svgEl: SVGSVGElement,
  characterName: string,
  moodPhrase: string,
  format: ExportFormat,
  backgroundHex: string
): Promise<void> {
  const rendered = await renderCharacterPng(
    svgEl,
    characterName,
    moodPhrase,
    format,
    backgroundHex
  );
  triggerPngDownload(rendered.dataUrl, rendered.fileName);
}

export function canShareFiles(file: File): boolean {
  if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
    return false;
  }
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}
