import { Check } from 'lucide-react';
import {
  ACCESSORY_PALETTE,
  BACKGROUND_PALETTE,
  BOTTOM_PALETTE,
  CATALOG_ITEMS,
  CATEGORY_META,
  DEFAULT_DETAIL_COLORS,
  DETAIL_PALETTE,
  HAIR_PALETTE,
  LIPS_PALETTE,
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

const COLOR_LABELS: Partial<Record<LayerCategory, string>> = {
  top: 'Color del top',
  bottom: 'Color del bottom',
  shoes: 'Color de los zapatos',
  accessory: 'Color del accesorio',
  hair: 'Color de pelo',
  skin: 'Tono de piel',
  background: 'Color de fondo',
};

const DETAIL_COLOR_KEYS: Partial<Record<LayerCategory, keyof CharacterSelection['colors']>> = {
  top: 'topDetail',
  bottom: 'bottomDetail',
  shoes: 'shoesDetail',
  accessory: 'accessoryDetail',
};

const DETAIL_HELPERS: Partial<Record<LayerCategory, string>> = {
  top: 'Rayas, estampado, cuello o botones',
  bottom: 'Pretina, tirantes o botones',
  shoes: 'Suela o calcetines',
  accessory: 'Bolso, centro o nudo',
};

const FREE_COLOR_NAMES: Record<LayerCategory, string> = {
  top: 'el top',
  bottom: 'el bottom',
  shoes: 'los zapatos',
  accessory: 'el accesorio',
  hair: 'el pelo',
  eyes: 'la mirada',
  mouth: 'los labios',
  skin: 'la piel',
  background: 'el fondo',
};

export function ItemPicker({
  category,
  selection,
  onSelectItem,
  onSelectColor,
}: ItemPickerProps) {
  const items = CATALOG_ITEMS.filter((item) => item.category === category);
  const palette = category === 'mouth' ? LIPS_PALETTE : PALETTES_BY_CATEGORY[category];
  const colorKey =
    category === 'mouth'
      ? 'lips'
      : palette
        ? (category as keyof CharacterSelection['colors'])
        : null;
  const detailColorKey = DETAIL_COLOR_KEYS[category];
  const activeColor = colorKey ? getSelectionColor(selection, colorKey) : null;
  const categoryLabel = CATEGORY_META.find((c) => c.id === category)?.label ?? category;

  return (
    <div className="space-y-6">
      {palette && colorKey && (
        <PaletteSection
          title={category === 'mouth' ? 'Color de labios' : COLOR_LABELS[category] ?? 'Color'}
          palette={palette}
          currentColor={activeColor ?? '#fbf8f4'}
          colorName={FREE_COLOR_NAMES[category]}
          onSelect={(hex) => onSelectColor(colorKey, hex)}
        />
      )}

      {detailColorKey && (
        <PaletteSection
          title="Color del detalle"
          helper={DETAIL_HELPERS[category]}
          palette={DETAIL_PALETTE}
          currentColor={getSelectionColor(selection, detailColorKey)}
          colorName={FREE_COLOR_NAMES[category]}
          onSelect={(hex) => onSelectColor(detailColorKey, hex)}
        />
      )}

      <div>
        <p className="mb-2.5 font-hand text-lg leading-none text-[#e3173a]">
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
                className={`group flex flex-col items-center gap-2 rounded-2xl border-2 p-2.5 transition cursor-pointer ${
                  isSelected
                    ? 'border-[#1d1a1a] bg-[#fde8eb] shadow-[4px_4px_0_#e3173a]'
                    : 'border-[#ecd9d6] bg-[#fffdfa] hover:border-[#1d1a1a] hover:bg-[#fdf0f1]'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#ecd9d6] bg-[#fffdfa]">
                  <CharacterSvg selection={previewSelection} className="h-full w-full" />
                </div>
                <span className="text-xs font-medium text-[#1d1a1a]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PaletteSection({
  title,
  helper,
  palette,
  currentColor,
  colorName,
  onSelect,
}: {
  title: string;
  helper?: string;
  palette: ColorOption[];
  currentColor: string;
  colorName: string;
  onSelect: (hex: string) => void;
}) {
  const isPresetColor = palette.some((color) => color.hex.toLowerCase() === currentColor.toLowerCase());

  return (
    <div>
      <p className="mb-2.5 font-hand text-lg leading-none text-[#e3173a]">{title}</p>
      {helper && <p className="mb-2 text-xs text-[#5d5552]">{helper}</p>}
      <div className="flex flex-wrap gap-2">
        {palette.map((color) => {
          const isSelected = currentColor.toLowerCase() === color.hex.toLowerCase();
          return (
            <ColorSwatch
              key={color.id}
              color={color.hex}
              label={color.label}
              selected={isSelected}
              onSelect={() => onSelect(color.hex)}
            />
          );
        })}
        <label
          title="Elige tu tono"
          aria-label={`Elegir tono libre para ${colorName}`}
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center"
        >
          <span
            className={`relative grid h-9 w-9 place-items-center rounded-full border-2 border-[#1d1a1a] transition ${
              !isPresetColor
                ? 'shadow-[0_0_0_3px_#fffdfa,0_0_0_6px_#e3173a]'
                : 'hover:scale-105'
            }`}
            style={{
              background: isPresetColor
                ? 'conic-gradient(#e3173a, #f39bb0, #e2b14d, #88a487, #8fb3dc, #9b8cc4, #e3173a)'
                : currentColor,
            }}
          >
            {!isPresetColor && (
              <Check className={`h-4 w-4 ${isLight(currentColor) ? 'text-[#1d1a1a]' : 'text-white'}`} />
            )}
          </span>
          <input
            type="color"
            value={currentColor}
            onChange={(event) => onSelect(event.target.value)}
            aria-label={`Elegir tono libre para ${colorName}`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
      </div>
    </div>
  );
}

function ColorSwatch({
  color,
  label,
  selected,
  onSelect,
}: {
  color: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={`Color ${label}`}
      aria-pressed={selected}
      onClick={onSelect}
      className="flex h-10 w-10 cursor-pointer items-center justify-center"
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-full border-2 border-[#1d1a1a] transition ${
          selected ? 'shadow-[0_0_0_3px_#fffdfa,0_0_0_6px_#e3173a]' : 'hover:scale-105'
        }`}
        style={{ backgroundColor: color }}
      >
        {selected && (
          <Check className={`h-4 w-4 ${isLight(color) ? 'text-[#1d1a1a]' : 'text-white'}`} />
        )}
      </span>
    </button>
  );
}

function getSelectionColor(selection: CharacterSelection, key: keyof CharacterSelection['colors']) {
  const color = selection.colors[key];
  if (color) return color;
  if (key in DEFAULT_DETAIL_COLORS) {
    return DEFAULT_DETAIL_COLORS[key as keyof typeof DEFAULT_DETAIL_COLORS];
  }
  return '#fbf8f4';
}

function isLight(hex: string) {
  const value = hex.replace('#', '');
  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);
  return (red * 299 + green * 587 + blue * 114) / 1000 > 155;
}
