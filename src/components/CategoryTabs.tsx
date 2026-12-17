import { CATEGORY_META } from '../data/catalog';
import type { LayerCategory } from '../types/character';

interface CategoryTabsProps {
  active: LayerCategory;
  onSelect: (category: LayerCategory) => void;
}

export function CategoryTabs({ active, onSelect }: CategoryTabsProps) {
  return (
    <div
      className="flex gap-2 no-scrollbar overflow-x-auto pb-1"
      role="tablist"
      aria-label="Categorías de personalización"
    >
      {CATEGORY_META.map((cat) => {
        const isActive = cat.id === active;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat.id)}
            className={`shrink-0 rounded-full border-2 px-4 py-2 text-sm font-medium transition cursor-pointer ${
              isActive
                ? 'border-[#1d1a1a] bg-[#e3173a] text-white shadow-[2px_2px_0_#1d1a1a]'
                : 'border-[#ecd9d6] bg-[#fffdfa] text-[#3d3735] hover:border-[#1d1a1a] hover:bg-[#fdf0f1]'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
