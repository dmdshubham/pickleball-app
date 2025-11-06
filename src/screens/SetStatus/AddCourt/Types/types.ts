interface ItemProps {
  city?: string;
  count_friends_playing?: number;
  court_id: string;
  court_name: string;
  flags?: string[];
  full_address?: string;
  is_favorite?: boolean;
  latitude: number;
  location_id: number;
  longitude: number;
  state?: string;
  total_courts: number;
  zipcode?: string;
  country_abbreviation?: string;
  state_abbreviation?: string;
}

export interface CourtTypeProps {
  city: string;
  court_id: string;
  court_name: string;
  flags: string[];
  full_address: string;
  is_favorite: boolean;
  latitude: number;
  location_id: number;
  longitude: number;
  state: string;
  total_courts: number;
  zipcode: string;
}
export interface ListItemProps {
  item: ItemProps;
  screen?: string;
  handleSelectCourt: (arg0: object) => void;
  selectedCourts: CourtTypeProps[];
}
export interface CourtListingProps {
  handleClose?: () => void;
  listData?: Array<object>;
  favcourts?: Array<object>;
  recentCourts?: Array<object>;
  onSaveCourts?: (courts: CourtTypeProps[]) => void;
  singleSelectCourt?: (val: CourtTypeProps) => void;
  selectedLocation?: CourtTypeProps[];
  routeFromName?: string;
  autoSearch?: boolean;
}

export interface EmptyListComponentProps {
  loading: boolean;
}

export interface CombineCourtLocationProps {
  court_id: string;
  court_name: string;
  location_id: number;
  latitude: number;
  longitude: number;
  total_courts: number;
  full_address?: string;
  is_favorite?: boolean;
  city?: string;
  state?: string;
  zipcode?: string;
  flags?: string[];
  count_friends_playing?: number;
  state_abbreviation?: string;
  country_abbreviation?: string;
}
