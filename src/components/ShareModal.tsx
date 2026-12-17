import { useEffect, useState } from 'react';
import { Check, Copy, Download, Instagram, MessageCircle, Share2, X } from 'lucide-react';
import type { ExportFormat } from '../types/character';
import {
  canShareFiles,
  renderCharacterPng,
  triggerPngDownload,
  type RenderedCharacterPng,
} from '../utils/exportPng';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  svgRef: React.RefObject<SVGSVGElement | null>;
  characterName: string;
  moodPhrase: string;
  backgroundHex: string;
}

export function ShareModal({
  open,
  onClose,
  svgRef,
  characterName,
  moodPhrase,
  backgroundHex,
}: ShareModalProps) {
  const [format, setFormat] = useState<ExportFormat>('story');
  const [rendered, setRendered] = useState<RenderedCharacterPng | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const displayName = characterName.trim() || 'Mi personaje';
  const shareText = moodPhrase.trim()
    ? `Creé a ${displayName} ("${moodPhrase.trim()}") en el creador de personajes del Universo Julieta de Florencia Olivos.`
    : `Creé a ${displayName} en el creador de personajes del Universo Julieta de Florencia Olivos.`;

  useEffect(() => {
    if (!open || !svgRef.current) return;
    let cancelled = false;
    setIsLoading(true);
    setStatusMessage('');

    renderCharacterPng(svgRef.current, characterName, moodPhrase, format, backgroundHex)
      .then((result) => {
        if (!cancelled) setRendered(result);
      })
      .catch(() => {
        if (!cancelled) setStatusMessage('No pudimos preparar la imagen. Intenta nuevamente.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, format, svgRef, characterName, moodPhrase, backgroundHex]);

  if (!open) return null;

  const nativeFileShareSupported = rendered ? canShareFiles(rendered.file) : false;

  const handleNativeShare = async (channelLabel?: string) => {
    if (!rendered) return;
    if (nativeFileShareSupported && navigator.share) {
      try {
        await navigator.share({
          files: [rendered.file],
          title: `${displayName} | Universo Julieta`,
          text: shareText,
        });
        setStatusMessage('Listo para compartir desde tu dispositivo.');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    // Fallback en escritorio o navegadores sin Web Share API con archivos
    triggerPngDownload(rendered.dataUrl, rendered.fileName);
    setStatusMessage(
      channelLabel === 'instagram'
        ? 'Descargamos tu imagen 9:16. Súbela a tu Historia de Instagram y etiqueta a Florencia Olivos.'
        : 'Descargamos tu imagen PNG para que la subas directo a tu red favorita.'
    );
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage('No pudimos copiar al portapapeles.');
    }
  };

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`;
  const xShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(pageUrl)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1d1a1a]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto sticker rounded-3xl p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="share-modal-title" className="font-display text-xl font-bold text-[#1d1a1a]">
              Comparte tu look
            </h2>
            <p className="mt-0.5 text-xs text-[#5d5552]">
              Elige el formato y compártelo en tu Historia de Instagram o tu red favorita.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="rounded-full border border-[#ecd9d6] bg-[#fffdfa] p-2 text-[#3d3735] transition hover:bg-[#fdf0f1] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Selector de formato */}
        <div className="mb-4 grid grid-cols-3 gap-1.5 rounded-2xl border-2 border-[#1d1a1a] bg-white p-1">
          <button
            type="button"
            onClick={() => setFormat('story')}
            className={`rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
              format === 'story'
                ? 'bg-[#e3173a] text-white shadow-[2px_2px_0_#1d1a1a]'
                : 'text-[#3d3735] hover:bg-[#fdf0f1]'
            }`}
          >
            Historia (9:16)
          </button>
          <button
            type="button"
            onClick={() => setFormat('avatar')}
            className={`rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
              format === 'avatar'
                ? 'bg-[#e3173a] text-white shadow-[2px_2px_0_#1d1a1a]'
                : 'text-[#3d3735] hover:bg-[#fdf0f1]'
            }`}
          >
            Post (1:1)
          </button>
          <button
            type="button"
            onClick={() => setFormat('print')}
            className={`rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
              format === 'print'
                ? 'bg-[#e3173a] text-white shadow-[2px_2px_0_#1d1a1a]'
                : 'text-[#3d3735] hover:bg-[#fdf0f1]'
            }`}
          >
            Postal (4:5)
          </button>
        </div>

        {/* Vista previa de la imagen generada */}
        <div className="mb-4 flex flex-col items-center rounded-2xl border border-[#ecd9d6] paper-grid p-3">
          {isLoading || !rendered ? (
            <div className="flex h-64 items-center justify-center text-xs text-[#5d5552]">
              Preparando imagen...
            </div>
          ) : (
            <>
              <img
                src={rendered.dataUrl}
                alt={`Vista previa de ${displayName}`}
                className={`rounded-xl border border-[#ecd9d6] shadow-xs ${
                  format === 'story' ? 'max-h-72 w-auto' : 'max-h-60 w-auto'
                }`}
              />
              <p className="mt-2 text-center text-[11px] text-[#5d5552]">
                En móvil también puedes mantener presionada la imagen para guardarla en Fotos.
              </p>
            </>
          )}
        </div>

        {/* Acciones principales */}
        <div className="space-y-2.5">
          <button
            type="button"
            disabled={!rendered || isLoading}
            onClick={() => handleNativeShare('instagram')}
            className="inline-flex w-full items-center justify-center gap-2 sticker-sm press rounded-xl bg-[#e3173a] px-4 py-3.5 text-sm font-bold text-white disabled:opacity-50 cursor-pointer"
          >
            <Instagram className="h-4 w-4" />
            {nativeFileShareSupported
              ? 'Compartir en Historia de Instagram / RRSS'
              : 'Descargar para Historia de Instagram'}
          </button>

          <div className="grid grid-cols-2 gap-2">
            {nativeFileShareSupported ? (
              <button
                type="button"
                disabled={!rendered}
                onClick={() => handleNativeShare()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ecd9d6] bg-[#fffdfa] px-3 py-2.5 text-xs font-medium text-[#1d1a1a] transition hover:bg-[#fdf0f1] cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                Más apps
              </button>
            ) : (
              <button
                type="button"
                disabled={!rendered}
                onClick={() => rendered && triggerPngDownload(rendered.dataUrl, rendered.fileName)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ecd9d6] bg-[#fffdfa] px-3 py-2.5 text-xs font-medium text-[#1d1a1a] transition hover:bg-[#fdf0f1] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Descargar PNG
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyCaption}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ecd9d6] bg-[#fffdfa] px-3 py-2.5 text-xs font-medium text-[#1d1a1a] transition hover:bg-[#fdf0f1] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#4f7f52]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Texto copiado' : 'Copiar texto'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ecd9d6] bg-[#fffdfa] px-3 py-2.5 text-xs font-medium text-[#1d1a1a] transition hover:bg-[#fdf0f1]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#4f8a5b]" />
              WhatsApp
            </a>
            <a
              href={xShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ecd9d6] bg-[#fffdfa] px-3 py-2.5 text-xs font-medium text-[#1d1a1a] transition hover:bg-[#fdf0f1]"
            >
              <Share2 className="h-3.5 w-3.5 text-[#1d1a1a]" />
              Compartir en X
            </a>
          </div>
        </div>

        {statusMessage && (
          <p className="mt-3 rounded-xl border border-[#ebd7cc] bg-[#fde8eb] px-3 py-2 text-center text-xs text-[#9c422f]">
            {statusMessage}
          </p>
        )}
      </div>
    </div>
  );
}
