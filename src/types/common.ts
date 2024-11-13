import { ReactNode } from 'react';
import { ModalProps, ViewProps, ViewStyle } from 'react-native';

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
  style?: ViewStyle;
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
  goBack?: () => void;
  url: string;
}

export interface RenderHelpSupportSettingsProps {
  item: itemProps;
}
export interface itemProps {
  icon: any;
  itemName: string;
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
  onPressEventCard: () => void;
}

export interface CalendarEventsItemProps {
  date: string;
  events: GameEventProps[];
}
export interface BottomTabBarIconProps {
  focused: boolean;
  TabIcon: React.ElementType;
}

export interface AdObject {
  accompanied_html?: string;
  accupixel_url?: string;
  alt_text?: string;
  banner_id?: string;
  body?: string;
  eligible_url?: string;
  height?: string;
  image_url?: string;
  placement_id?: string;
  rcb?: string;
  rct?: string;
  redirect_url?: string;
  refresh_time?: string;
  refresh_url?: string;
  target?: string;
  tracking_pixel?: string;
  user_frequency_expiry?: string;
  user_frequency_start?: string;
  user_frequency_views?: string;
  viewable_url?: string;
  width?: string;
}
export interface CountryCodeProps {
  name: string;
  dial_code: string;
  code: string;
}
export interface CountryCodePickerProps {
  isVisible: boolean;
  onDismiss?: ModalProps['onDismiss'];
  onRequestClose?: ModalProps['onRequestClose'];
  selectedCountryCode: (val:string) => void;
}
export interface ModalViewProps extends ModalProps {
  transparent?: ModalProps['transparent'];
  visible?: ModalProps['visible'];
  children?: ReactNode;
  fromSignup?: boolean;
}

export interface GameDirectoryTypeProps {
  players_types: {
    id: number;
    player_type: string;
  }[];
  game_formats: {
    id: number;
    game_format: string;
  }[];
}

export interface LocationValidation {
  locations: Array<{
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
    flags?: Array<string>;
  }>;
}
export interface UserDataTypeProps {
  created_at: string;
  display_age_consent: boolean;
  dob: string;
  email: string;
  first_name: string;
  gender: string;
  handle: null;
  last_name: string;
  paddles: null;
  phone: string;
  profile_image: string;
  profile_step: number;
  ratings: {
    default_rating: string;
    doubles: number;
    doubles_provisional: false;
    doubles_verified: number;
    dupr_id: string;
    id: number;
    refresh_token: string;
    singles: number;
    singles_provisional: false;
    singles_verified: number;
    user_token: string;
    uuid: string;
  };
  student_email: string;
  updated_at: string;
  uuid: string;
  zip: string;
}

export interface FriendListTypes {
  name: string;
  profileUrl?: string;
  inviteAccepted?: boolean;
  userId: string | number;
}
