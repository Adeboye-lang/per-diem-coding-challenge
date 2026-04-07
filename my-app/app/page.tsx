'use client';

import { useEffect, useState, useMemo } from 'react';
import { MapPin } from 'lucide-react';
import { LocationSelector } from './components/LocationSelector';
import { CategoryTabs } from './components/CategoryTabs';
import { MenuGrid } from './components/MenuGrid';
import { SearchBar } from './components/SearchBar';
import { ErrorState } from './components/ErrorBoundary';
import {
  LocationSkeleton,
  CategoryTabsSkeleton,
  MenuGridSkeleton,
} from './components/LoadingSkeletons';
import { useLocations } from './hooks/useLocations';
import { useSelectedLocation } from './hooks/useSelectedLocation';
import { useMenu } from './hooks/useMenu';
import { useSearch } from './hooks/useSearch';
import { ApiClient } from './api/client';
import { Category } from './types';

export default function Page() {
  const { locations, loading: locationsLoading, error: locationsError } = useLocations();
  const { selectedLocationId, selectLocation, isHydrated } = useSelectedLocation();
  const { data: menuData, loading: menuLoading, error: menuError, retry: retryMenu } = useMenu(
    selectedLocationId,
    isHydrated
  );
  const allItems = useMemo(() => {
    return menuData ? Object.values(menuData).flat() : [];
  }, [menuData]);

  const { searchQuery, setSearchQuery, filteredItems } = useSearch(allItems);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  useEffect(() => {
    if (!selectedLocationId || !isHydrated) {
      setCategories([]);
      setActiveCategory(null);
      return;
    }

    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        const data = await ApiClient.getCategories(selectedLocationId);
        setCategories(data);
        if (data.length > 0) {
          setActiveCategory(data[0].id);
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        setCategories([]);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, [selectedLocationId, isHydrated]);

  const activeCategoryName = categories.find(c => c.id === activeCategory)?.name;

  const displayItems =
    activeCategory && filteredItems && activeCategoryName
      ? filteredItems.filter((item) => item.category === activeCategoryName)
      : [];

  const handleLocationSelect = (locationId: string) => {
    selectLocation(locationId);
    setActiveCategory(null);
  };

  const selectedLocation = locations.find(l => l.id === selectedLocationId);

  if (!isHydrated) {
    return (
      <>
        <div className="hero-strip">
          <h1 className="hero-title">Explore the <span>Menu</span></h1>
          <p className="hero-sub">Choose a location to browse today&apos;s offerings</p>
        </div>
        <div className="controls-row">
          <LocationSkeleton />
          <div className="search-bar">
            <div className="skeleton skeleton-select" style={{ width: '100%', minHeight: 48 }} />
          </div>
        </div>
        <CategoryTabsSkeleton />
        <MenuGridSkeleton />
      </>
    );
  }

  return (
    <>
      {/* Hero */}
      <div className="hero-strip">
        <h1 className="hero-title">Explore the <span>Menu</span></h1>
        <p className="hero-sub">
          {selectedLocation
            ? `Browsing ${selectedLocation.name}`
            : 'Choose a location to browse today\'s offerings'}
        </p>
      </div>

      {/* Controls Row */}
      <div className="controls-row">
        {locationsLoading ? (
          <LocationSkeleton />
        ) : locationsError ? (
          <ErrorState error={locationsError} />
        ) : (
          <LocationSelector
            locations={locations}
            selectedLocationId={selectedLocationId}
            onSelect={handleLocationSelect}
          />
        )}

        {selectedLocationId && (
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            disabled={menuLoading}
          />
        )}
      </div>

      {/* No location chosen */}
      {!selectedLocationId && !locationsLoading && !locationsError && (
        <div className="no-location-state">
          <MapPin className="no-location-icon" size={48} />
          <p className="no-location-title">No location selected</p>
          <p className="no-location-sub">Use the dropdown above to pick a restaurant location</p>
        </div>
      )}

      {selectedLocationId && (
        <>
          {/* Category Tabs */}
          {categoriesLoading ? (
            <CategoryTabsSkeleton />
          ) : (
            <CategoryTabs
              categories={categories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />
          )}

          {/* Section header */}
          {!menuLoading && !menuError && displayItems.length > 0 && (
            <div className="section-header">
              <h2 className="section-title">
                {categories.find(c => c.id === activeCategory)?.name ?? 'Items'}
              </h2>
              <span className="item-count-badge">{displayItems.length} items</span>
            </div>
          )}

          {/* Menu Grid */}
          {menuError ? (
            <ErrorState error={menuError} onRetry={retryMenu} />
          ) : menuLoading ? (
            <MenuGridSkeleton />
          ) : (
            <MenuGrid items={displayItems} />
          )}
        </>
      )}
    </>
  );
}