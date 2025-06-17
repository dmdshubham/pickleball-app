import { ReactNode } from 'react';

export interface CourtsProps {
  searchedLocation: CourtLocation;
  locationChange?: (arg0: any) => void;
  refreshController?: () => void;
  searchText?: string;
  isUser?: boolean;
  setSliderValueToDropdown?: React.Dispatch<React.SetStateAction<number>>;
  hasPermission?: boolean | null;
}

export interface CourtAvailabilitiesProps {
  item: {
    day: string;
    start_time: string;
    end_time: string;
  };
}
export interface AmenitiesListProps {
  icon: ReactNode;
  title: string;
}

export interface SurfaceAndFeatureProps {
  ID?: number;
  court_type?: string;
  TypeOfSurface?: string;
  Status?: string;
  Description?: string;
  icon?: string;
}

export interface NetLinesProps {
  id?: number;
  name?: string;
  net_type?: string;
  game_type?: string;
  brand?: string;
  status?: string;
  icon_url?: string;
}

export interface CourtsInfoRouteParams {
  courtId?: number;
  isFavoriteCourt?: boolean;
}

export interface CourtLocation {
  latitude?: number;
  longitude?: number;
  latitudeDelta?: number;
  longitudeDelta?: number;
}

export interface CourtDetails {
  court_name?: string;
  badges?: string;
  photos_videos?: { photo_link: string }[];
  courts_availabilities?: any[];
  surface_features?: any[];
  net_lines?: any[];
  amenities?: any[];
  full_address?: string;
  latitude?: number;
  longitude?: number;
}
export interface CourtScheduleProps {
  courtId: number | string;
  setIsEditEnable: (value: boolean) => void;
  setIsShareEnable: (value: boolean) => void;
  activeTabId: string;
}
