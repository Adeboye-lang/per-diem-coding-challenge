'use client';

export function LocationSkeleton() {
  return (
    <div className="location-selector">
      <div className="skeleton" style={{ height: 12, width: 70, marginBottom: 6, borderRadius: 4 }} />
      <div className="skeleton skeleton-select" />
    </div>
  );
}

export function CategoryTabsSkeleton() {
  return (
    <div className="skeleton-tabs">
      {[120, 90, 100, 80, 110].map((w, i) => (
        <div
          key={i}
          className="skeleton skeleton-tab"
          style={{ width: w }}
        />
      ))}
    </div>
  );
}

export function MenuItemCardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-card-body">
        <div className="skeleton skeleton-title" style={{ width: '70%' }} />
        <div className="skeleton skeleton-text" style={{ marginTop: 8 }} />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text" style={{ width: '55%' }} />
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
          <div className="skeleton skeleton-price" />
        </div>
      </div>
    </div>
  );
}

export function MenuGridSkeleton() {
  return (
    <div className="menu-grid">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <MenuItemCardSkeleton key={i} />
      ))}
    </div>
  );
}