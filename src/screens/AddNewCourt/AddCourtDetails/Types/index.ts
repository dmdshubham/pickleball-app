export interface ItemProps {
    name: string;
    isChecked: boolean;
}

export interface ListItemProps {
    item: ItemProps;
    title: string;
    onSelectionChange: () => void
}

export interface courtAmenitiesListProps {
    courtAmenitiesList: Array<ItemProps>;
}

export interface CourtDetails {
  locationName: string;
  availabilities: {
    day: string;
    start_time: string;
    end_time: string;
    description: string;
    play_type: string;
  }[];
  amenity_ids: number[];
  netline_ids: number[];
  surface_feature_ids: number[];
  number_of_outdoor_courts: number;
  number_of_indoor_courts: number;
  total_courts: number,
  longitude: number;
  latitude: number;
  description: string;
  location_owner: string;
  type: string;
  website: string;
  phone: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  street_address: string;
  full_address: string;
  court_name: string;
  photos_videos: {
    photo_link: string;
    video_link: string;
    isPhotoUploaded: boolean;
    isVideoUploaded: boolean;
  }[];
  is_club?:boolean
  court_type_ids:number[],
  badges: string;
  accepts_reservations:boolean
}

export interface Item {
  id?: string;
  isClub?: boolean;
  toString?: () => string;
}

export interface AddCourtDetailsProps {
  onDetailsChange: (details: Partial<CourtDetails>) => void;
  courtDetails: CourtDetails;
  selectedCountry: string;
  setSelectedCountry?: React.Dispatch<React.SetStateAction<string>>;
  isLocationSavedPopup: boolean;
  setIsLocationSavedPopup: React.Dispatch<React.SetStateAction<boolean>>;
  isEdit: boolean;
  handleYes: () => void;
  handleNo: () => void;
}