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
    <section className="mt-8 rounded-3xl border border-[#e9dfd2] bg-[#fffdf9] p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-[#2f2622]">
          Mis personajes guardados ({characters.length})
        </h2>
        <span className="text-xs text-[#6e5f57]">Guardados en este navegador</span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {characters.map((entry) => (
          <div
            key={entry.id}
            className="group relative flex flex-col items-center rounded-2xl border border-[#eee5d9] bg-[#fbf7f1] p-2"
          >
            <button
              type="button"
              onClick={() => onLoad(entry.id)}
              className="w-full cursor-pointer text-center"
            >
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#e9dfd2]">
                <CharacterSvg selection={entry.selection} className="h-full w-full" />
              </div>
              <p className="mt-1.5 truncate text-xs font-medium text-[#2f2622]">
                {entry.selection.name}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onDelete(entry.id)}
              aria-label={`Eliminar ${entry.selection.name}`}
              className="absolute top-3 right-3 rounded-full bg-white/90 p-1.5 text-[#8a6d62] opacity-80 shadow-xs transition hover:bg-[#fde8e4] hover:text-[#c94a38] sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
