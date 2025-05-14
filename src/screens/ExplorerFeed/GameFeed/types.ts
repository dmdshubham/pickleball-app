import { CourtLocation } from "../Courts/types";

export interface GamesProps {
  searchedLocation: CourtLocation,
  isFilterOpen?:boolean
};

export interface NearByGameProps {
  setSliderValueToDropdown: React.Dispatch<React.SetStateAction<number>>;
}