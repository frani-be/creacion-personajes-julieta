import { Trash2 } from 'lucide-react';
import { CharacterSvg } from './CharacterSvg';
import type { SavedCharacter } from '../types/character';

interface SavedGalleryProps {
  characters: SavedCharacter[];
  onLoad: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SavedGallery({ characters, onLoad, onDelete }: SavedGalleryProps) {
  if (characters.length === 0) return null;

  return (
    <section className="sticker mt-8 rounded-3xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-[#1d1a1a]">
          Mis personajes guardados ({characters.length})
        </h2>
        <span className="text-xs text-[#5d5552]">Guardados en este navegador</span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {characters.map((entry) => (
          <div
            key={entry.id}
            className="group relative flex flex-col items-center rounded-2xl border border-[#ecd9d6] bg-[#fffdfa] p-2"
          >
            <button
              type="button"
              onClick={() => onLoad(entry.id)}
              className="w-full cursor-pointer text-center"
            >
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#ecd9d6]">
                <CharacterSvg selection={entry.selection} className="h-full w-full" />
              </div>
              <p className="mt-1.5 truncate text-xs font-medium text-[#1d1a1a]">
                {entry.selection.name}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onDelete(entry.id)}
              aria-label={`Eliminar ${entry.selection.name}`}
              className="absolute top-3 right-3 rounded-full bg-white/90 p-1.5 text-[#5d5552] opacity-80 shadow-xs transition hover:bg-[#fde8eb] hover:text-[#b80f2c] sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
