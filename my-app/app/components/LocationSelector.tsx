'use client';

import { Location } from "../types";
import { MapPin, ChevronDown } from "lucide-react";

interface LocationSelectorProps {
  locations: Location[];
  selectedLocationId: string | null;
  onSelect: (locationId: string) => void;
  disabled?: boolean;
}

export function LocationSelector({
  locations,
  selectedLocationId,
  onSelect,
  disabled = false,
}: LocationSelectorProps) {
  return (
    <div className="location-selector">
      <label htmlFor="location-select" className="selector-label">
        Location
      </label>
      <div className="location-selector-inner">
        <MapPin className="location-icon" size={18} />
        <ChevronDown className="location-chevron" size={16} />
        <select
          id="location-select"
          value={selectedLocationId || ''}
          onChange={(e) => onSelect(e.target.value)}
          disabled={disabled}
          className="selector-input"
          aria-label="Select a location"
        >
          <option value="">— Choose a location —</option>
          {locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}