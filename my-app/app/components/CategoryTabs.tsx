'use client';

import { Category } from "../types";

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: string | null;
  onSelect: (categoryId: string) => void;
}

export function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
}: CategoryTabsProps) {
  if (categories.length === 0) return null;

  return (
    <div className="category-tabs-wrapper">
      <div className="category-tabs" role="tablist">
        {categories.map((category) => (
          <button
            key={category.id}
            role="tab"
            aria-selected={activeCategory === category.id}
            onClick={() => onSelect(category.id)}
            className={`category-tab${activeCategory === category.id ? ' active' : ''}`}
          >
            <span className="category-name">{category.name}</span>
            <span className="item-count">{category.itemCount}</span>
          </button>
        ))}
      </div>
    </div>
  );
}