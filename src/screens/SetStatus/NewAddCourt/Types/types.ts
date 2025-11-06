interface ItemProps {
  name: string;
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
  selectedCourts: Array<string>;
}
export interface CourtListingProps {
  handleClose?: () => void;
  listData?: Array<object>;
  favcourts?: Array<object>;
  recentCourts?: Array<object>;
  onSaveCourts?: () => void;
  singleSelectCourt?: (val: CourtTypeProps) => void;
  selectedLocation?: CourtTypeProps[];
  searchPlaceholder?: string;
}

export interface EmptyListComponentProps {
  loading: boolean;
}
