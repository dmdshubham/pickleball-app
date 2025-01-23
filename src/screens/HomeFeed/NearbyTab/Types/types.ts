export interface FriendsPlayingListProps {
  data: Array<ItemsProps>;
  total_count: number;
  total_pages: number;
}

export interface ItemsProps {
  uuid: string;
  profile_image: string;
  first_name: string;
  last_name: string;
  handle: string | null;
  location_id: number;
  court_name: string;
  court_id: string;
  full_address: string;
  street_address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  total_courts: number;
  latitude: number;
  longitude: number;
  distance_from_user_loc: number;
  timezone: string;
  number_of_indoor_courts: number;
  number_of_outdoor_courts: number;
  open_play_count: number;
  type: string;
  flags: unknown | null;
  is_favorite: boolean;
  channel_url: string;
}
