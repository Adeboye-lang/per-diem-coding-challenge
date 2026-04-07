'use client';

import { CatalogItem } from "../types";
import { useState } from "react";
import Image from "next/image";
import { Image as ImageIcon, Plus } from "lucide-react";

interface MenuItemCardProps {
  item: CatalogItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const [expanded, setExpanded] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price / 100);
  };

  const MAX_LEN = 90;
  const isLong = item.description && item.description.length > MAX_LEN;
  const displayDesc = expanded || !isLong
    ? item.description
    : item.description?.slice(0, MAX_LEN) + '…';

  return (
    <div className="menu-item-card">
      {/* Image */}
      <div className="item-image">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            loading="lazy"
            width={400}
            height={240}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div className="placeholder-image">
            <ImageIcon className="placeholder-icon" size={32} />
            <span className="placeholder-text">No image</span>
          </div>
        )}
        <button 
          className="add-to-order-btn" 
          title="Add to Order"
          onClick={(e) => { e.stopPropagation(); }}
          aria-label="Add to Order"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="item-content">
        <div className="item-header">
          <h3 className="item-name">{item.name}</h3>
          {item.variations && item.variations.length === 1 && (
            <span className="single-price">
              {formatPrice(item.variations[0].priceMoney)}
            </span>
          )}
        </div>

        {item.description && (
          <p className="item-description">
            {displayDesc}
            {isLong && (
              <button
                className="read-more-btn"
                onClick={() => setExpanded(!expanded)}
                aria-label={expanded ? 'Show less' : 'Read more'}
              >
                {expanded ? ' less' : ' more'}
              </button>
            )}
          </p>
        )}

        {/* Variations / Prices */}
        {item.variations && item.variations.length > 1 && (
          <div className="item-footer">
            <p className="variations-inline">
              {item.variations.map(v => `${v.name || 'Regular'} ${formatPrice(v.priceMoney)}`).join(' · ')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}