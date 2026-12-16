import { CATEGORY_META } from '../data/catalog';
import type { LayerCategory } from '../types/character';

interface CategoryTabsProps {
  active: LayerCategory;
  onSelect: (category: LayerCategory) => void;
}

export function CategoryTabs({ active, onSelect }: CategoryTabsProps) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1"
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
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition cursor-pointer ${
              isActive
                ? 'border-[#d96b52] bg-[#d96b52] text-white shadow-xs'
                : 'border-[#e9dfd2] bg-[#fffdf9] text-[#52433c] hover:border-[#d4c3b0] hover:bg-[#f6efe4]'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
