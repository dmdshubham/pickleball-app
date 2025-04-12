export interface LocationFilterProps {
  handleLocationSelect?: (location: string) => void; 
  toggleFilter?: () => void;
  isFilterOpen?: boolean;
  toggleListOrMapView?: () => void;
  isListView?: boolean;
  placeholder?:string
  setSearchText?:()=>void;
}