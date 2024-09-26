import { ViewProps } from 'react-native';

interface CourtAvailability {
  ID: number;
  location_id: number;
  court_id: number;
  day: string;
  start_time: string;
  end_time: string;
  description: string;
  play_type: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Court {
  location_id: number;
  court_name: string;
  surface_features: [];
  net_lines: [];
  amenities: [];
  photos_videos: null;
  created_by: number;
  court_id: string;
  custom_paddle: string;
  phone: string;
  full_address: string;
  street_address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  website: string;
  total_courts: number;
  badges: string;
  latitude: number;
  longitude: number;
  timezone: string;
  number_of_indoor_courts: number;
  number_of_outdoor_courts: number;
  surface_and_features: string;
  nets: string;
  lines: string;
  courts_availabilities: CourtAvailability[];
  LocationAvailabilities: null;
  parent_location_id: number;
  modified_by: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Location {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface CustomMapProps {
  location: Location;
  radius?: number;
  courts?: Court[];
  showBottomSheet?: boolean;
  marker?: object;
  favCourtIds?: Array<string>;
  isFullScreenMap: boolean;
}

export interface DropDownListProps {
  dataList: Array<object>;
  firstItem: string;
  fromEditProfile?: boolean;
}
export interface ItemProps {
  item: ItemDataProps;
}

export interface ItemDataProps {
  label: string;
  value: string;
}

export interface RenderSelectTimeProps {
  handleBackPress: () => void;
  saveAvailableTime: (time: string) => void;
}

export interface AvailabilityProps {
  fromAddAvailability?: boolean;
  handleClose?: () => void;
}

export interface AlertBoxProps {
  title: string;
  message: string;
  cancel?: boolean;
  onOkClick?: () => void;
}

export interface WebPageComponentProps {
  title: string;
  goBack: () => void;
  url: string;
}

export interface RenderHelpSupportSettingsProps {
  item: itemProps;
}
export interface itemProps {
  icon: any;
  itemName: string;
}

export interface HelpAndSupportProps {
  title: string;
  handleGoBack: () => void;
}
export interface GameEventProps {
  id: number;
  uuid: string;
  is_private: boolean;
  location: string;
  start_date: string;
  players_type_id: number;
  game_format_id: number;
  players_type: {
    id: number;
    player_type: string;
  };
  game_format: {
    id: number;
    game_format: string;
    game_level: string;
    game_time: string;
  };
  location_id: number;
}
export interface CalendarDateEvents {
  [key: string]: GameEventProps[];
}
export interface EventCardProps {
  onPressShare: () => void;
  eventType: string;
  eventTime: string;
  eventLocation: string;
  participants: number;
  status: string;
  gameLevel: string;
  style?: ViewProps['style'];
}

export interface CalendarEventsItemProps {
  date: string;
  events: GameEventProps[];
}
export interface BottomTabBarIconProps {
  focused: boolean;
  TabIcon: React.ElementType;
}
