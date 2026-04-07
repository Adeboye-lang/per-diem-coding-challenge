'use client';

import { CatalogItem } from "../types";
import { MenuItemCard } from "./MenuItemCard";
import { UtensilsCrossed } from "lucide-react";

interface MenuGridProps {
  items: CatalogItem[];
}

export function MenuGrid({ items }: MenuGridProps) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <UtensilsCrossed className="empty-icon" size={48} />
        <p className="empty-title">Nothing here yet</p>
        <p className="empty-message">Try a different category or search term</p>
      </div>
    );
  }

  return (
    <div className="menu-grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}