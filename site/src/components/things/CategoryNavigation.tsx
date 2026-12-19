import React from 'react';
import { ThingCategory } from '../../data/hundredThings';

interface CategoryNavigationProps {
  categories: ThingCategory[];
  activeCategoryId: string;
  onSelect: (categoryId: string) => void;
  getCounts: (categoryId: string) => { total: number; opened: number };
}

export const CategoryNavigation: React.FC<CategoryNavigationProps> = ({
  categories,
  activeCategoryId,
  onSelect,
  getCounts,
}) => {
  return (
    <nav aria-label="100 Things categories" className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = cat.id === activeCategoryId;
        const { total, opened } = getCounts(cat.id);

        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelect(cat.id)}
            aria-pressed={isActive}
            className={`universe-focus flex items-center gap-2 rounded-sm border px-3.5 py-2 text-left text-xs transition-all sm:text-sm ${
              isActive
                ? 'border-diary-wine bg-diary-wine text-diary-paper shadow-sm'
                : 'border-diary-sand/90 bg-diary-cream text-diary-ink hover:border-diary-mocha hover:bg-diary-paper'
            }`}
          >
            <span className="font-handwriting text-base leading-none opacity-80">
              {cat.number}.
            </span>
            <span className="font-medium">{cat.title}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                isActive ? 'bg-diary-paper/20 text-diary-paper' : 'bg-diary-paper text-diary-mocha'
              }`}
            >
              {opened}/{total}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
