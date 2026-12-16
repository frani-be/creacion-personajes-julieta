import {
  ACCESSORY_PALETTE,
  BACKGROUND_PALETTE,
  BOTTOM_PALETTE,
  CATALOG_ITEMS,
  CATEGORY_META,
  HAIR_PALETTE,
  SHOES_PALETTE,
  SKIN_PALETTE,
  TOP_PALETTE,
} from '../data/catalog';
import type { CharacterSelection, ColorOption, LayerCategory } from '../types/character';
import { CharacterSvg } from './CharacterSvg';

interface ItemPickerProps {
  category: LayerCategory;
  selection: CharacterSelection;
  onSelectItem: (category: LayerCategory, itemId: string) => void;
  onSelectColor: (category: keyof CharacterSelection['colors'], hex: string) => void;
}

const PALETTES_BY_CATEGORY: Partial<Record<LayerCategory, ColorOption[]>> = {
  background: BACKGROUND_PALETTE,
  skin: SKIN_PALETTE,
  hair: HAIR_PALETTE,
  top: TOP_PALETTE,
  bottom: BOTTOM_PALETTE,
  shoes: SHOES_PALETTE,
  accessory: ACCESSORY_PALETTE,
};

export function ItemPicker({
  category,
  selection,
  onSelectItem,
  onSelectColor,
}: ItemPickerProps) {
  const items = CATALOG_ITEMS.filter((item) => item.category === category);
  const palette = PALETTES_BY_CATEGORY[category];
  const colorKey = palette ? (category as keyof CharacterSelection['colors']) : null;
  const activeColor = colorKey ? selection.colors[colorKey] : null;
  const categoryLabel = CATEGORY_META.find((c) => c.id === category)?.label ?? category;

  return (
    <div className="space-y-6">
      {palette && colorKey && (
        <div>
          <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
            Paleta de color
          </p>
          <div className="flex flex-wrap gap-2.5">
            {palette.map((color) => {
              const isSelected = activeColor === color.hex;
              return (
                <button
                  key={color.id}
                  type="button"
                  title={color.label}
                  aria-label={`Color ${color.label}`}
                  onClick={() => onSelectColor(colorKey, color.hex)}
                  className={`h-9 w-9 rounded-full border-2 transition cursor-pointer ${
                    isSelected
                      ? 'scale-110 border-[#2f2622] ring-2 ring-[#d96b52]/40'
                      : 'border-white shadow-xs hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </div>
      )}

      <div>
        <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#6e5f57] uppercase">
          Selección de {categoryLabel}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((item) => {
            const isSelected = selection.items[category] === item.id;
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
                className={`group flex flex-col items-center gap-2 rounded-2xl border p-2.5 transition cursor-pointer ${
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
