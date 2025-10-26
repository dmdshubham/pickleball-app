export interface LocationFilterProps {
  handleLocationSelect?: (location: string) => void; 
  toggleFilter: React.Dispatch<React.SetStateAction<boolean>>;
  isFilterOpen?: boolean;
  toggleListOrMapView: React.Dispatch<React.SetStateAction<boolean>>;
  isListView?: boolean;
  placeholder?:string
  setSearchText?: React.Dispatch<React.SetStateAction<string>>;
  setIsLocationSelected: React.Dispatch<React.SetStateAction<boolean>>;
  isShowToggle?:boolean;
  onClearSearch?: () => void;
  handleLocationClear?: () => void;
  onSearchActive?: (isActive: boolean) => void;
  setIsDropdownOpen?: React.Dispatch<React.SetStateAction<boolean>>;
}