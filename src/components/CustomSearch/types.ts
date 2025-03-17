export interface LocationFilterProps {
  handleLocationSelect?: (location: string) => void; 
  toggleFilter?: () => void;
  isFilterOpen?: boolean;
  toggleListOrMapView?: () => void;
  isListOrMapView?: boolean;
}