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
    canvas.width = 1080;
    canvas.height = isStory ? 1920 : 1080;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    if (isStory) {
      ctx.fillStyle = backgroundHex;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Marco tipo pagina de agenda en formato historia 9:16
      ctx.drawImage(img, 0, 380, 1080, 1080);

      ctx.fillStyle = '#352824';
      ctx.textAlign = 'center';
      ctx.font = '700 54px Georgia, serif';
      ctx.fillText(characterName.trim() || 'Mi personaje', 540, 250);

      if (moodPhrase.trim()) {
        ctx.fillStyle = '#8a5d4b';
        ctx.font = 'italic 500 34px Georgia, serif';
        ctx.fillText(`"${moodPhrase.trim()}"`, 540, 1570);
      }

      ctx.fillStyle = '#6e5f57';
      ctx.font = '500 30px system-ui, sans-serif';
      ctx.fillText('Universo Julieta · Florencia Olivos', 540, 1740);
    } else {
      ctx.drawImage(img, 0, 0, 1080, 1080);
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
