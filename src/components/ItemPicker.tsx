import { CATALOG_ITEMS, CATEGORIES } from '../data/catalog';
import { CharacterSvg } from './CharacterSvg';
import type { CharacterSelection, LayerCategory } from '../types/character';

interface ItemPickerProps {
  category: LayerCategory;
  selection: CharacterSelection;
  onSelectItem: (category: LayerCategory, itemId: string) => void;
  onSelectColor: (category: keyof CharacterSelection['colors'], hex: string) => void;
}

export function ItemPicker({
  category,
  selection,
  onSelectItem,
  onSelectColor,
}: ItemPickerProps) {
  const meta = CATEGORIES.find((c) => c.id === category);
  const items = CATALOG_ITEMS.filter((item) => item.category === category);
  const selectedItemId = selection.items[category];
  const colorKey = meta?.supportsColor
    ? (category as keyof CharacterSelection['colors'])
    : null;

  return (
    <div className="space-y-5">
      {colorKey && meta?.palette && (
        <div>
          <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
            Paleta de color
          </p>
          <div className="flex flex-wrap gap-2.5">
            {meta.palette.map((swatch) => {
              const isSelected = selection.colors[colorKey] === swatch.hex;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  title={swatch.label}
                  aria-label={`Color ${swatch.label}`}
                  onClick={() => onSelectColor(colorKey, swatch.hex)}
                  className={`h-9 w-9 rounded-full border-2 transition cursor-pointer ${
                    isSelected
                      ? 'scale-110 border-[#2f2622] ring-2 ring-[#d96b52]/40'
                      : 'border-[#e0d4c5] hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>
        </div>
      )}

      <div>
        <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
          Opciones de {meta?.label.toLowerCase()}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((item) => {
            const isSelected = item.id === selectedItemId;
            const previewSelection: CharacterSelection = {
              ...selection,
              items: {
                ...selection.items,
                [category]: item.id,
              },
            };

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(category, item.id)}
                className={`group flex flex-col items-center gap-2 rounded-2xl border p-2.5 text-center transition cursor-pointer ${
                  isSelected
                    ? 'border-[#d96b52] bg-[#fdf2ee] shadow-xs ring-1 ring-[#d96b52]'
                    : 'border-[#e9dfd2] bg-[#fffdf9] hover:border-[#d4c3b0] hover:bg-[#faf4ea]'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#eee5d9] bg-[#fbf7f1]">
                  <CharacterSvg selection={previewSelection} className="h-full w-full" />
                </div>
                <span className="text-xs font-medium text-[#3b2f29]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
