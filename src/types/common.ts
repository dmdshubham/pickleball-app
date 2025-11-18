import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import { MyGroupItemProps } from '@components/MyGroupCard/Types';
import { NavigatorScreenParams } from '@react-navigation/native';
import { InvitedListUserProps } from '@screens/BracketBuilder/Invite/ManageInvites/Types';
import { GameDayTypeProps } from '@screens/BracketBuilder/types';
import { GroupProps } from '@screens/GameInvite/types';
import { ReactNode, RefObject } from 'react';
import { ModalProps, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { CalendarProps } from 'react-native-calendars';
import MapView, { LongPressEvent, MapViewProps } from 'react-native-maps';

export interface TourneyState {
  tourneyList: EventTourneyItemProps[];
  leaguesList: EventTourneyItemProps[];
  loading: boolean;
  error: object | null;
}

export interface InvitedListState {
  invitedList: InvitedListUserProps[];
  loading: boolean;
  error: object | null;
  onEndReached: boolean;
  page: number;
  totalCount: number;
}

export interface TierGroupListState {
  groupList: GroupProps[];
  loading: boolean;
  error: object | null;
  onEndReached: boolean;
  page: number;
  totalCount: number;
  deleteGroupData: { success: boolean };
}

export interface MyGroupsState {
  myGroupsList: MyGroupItemProps[];
  filteredList: MyGroupItemProps[];
  loading: boolean;
  error: object | null;
}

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
  location_owner: string;
  type: string;
  joiningCode: string;
  channel_url: string;
  state_abbreviation: string;
  country_abbreviation: string;
  is_favorite: boolean;
  is_club?: boolean;
}

export interface Location {
  latitude: number;
  longitude: number;
  latitudeDelta?: number;
  longitudeDelta?: number;
}

export interface CustomMapProps extends MapViewProps {
  location: Location;
  radius: number;
  courts?: Court[];
  showBottomSheet?: boolean;
  marker?: object;
  favCourtIds?: Array<string>;
  isFullScreenMap: boolean;
  style?: ViewStyle;
  resetToMaxZoom?: boolean;
  resetSliderValue?: (val: number) => void;
  mapRef?: RefObject<MapView>;
  handleLongPress: (event: LongPressEvent) => void;
  maintainZoomOnLongPress?: boolean;
  isCourtIconAsMarker?: boolean;
  isFavoriteCourt?: boolean;
  isCurrentLocationMarker?: boolean;
  handlePlusRedirect?: () => void;
  isPlusButton?: boolean;
  setLocation?: () => void;
  handleLocationSelect?: () => void;
  type?: string;
  mapStyle?: MapViewProps['style'];
}

export interface DropDownListProps {
  title?: string;
  dataList: Array<object> | Array<string>;
  firstItem: string;
  fromEditProfile?: boolean;
  scrollEnabled?: boolean;
  onSelect?: (val: string) => void;
  objectKey?: string;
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
  description: string;
  is_private: boolean;
  start_date: string;
  end_date: string;
  players_type_id: number;
  game_format_id: number;
  players_type: {
    id: number;
    player_type: string;
  };
  game_format: {
    id: number;
    game_format: string;
  };
  location_id: number;
  max_players: number;
  skill_min_level: number;
  skill_max_level: number;
  joining_code: string;
  require_dupr_account: boolean;
  require_dupr_submit: boolean;
  allow_invite_others: boolean;
  allow_private_message_admin: boolean;
  location_details: {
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
    is_favorite: boolean;
    timezone: string;
    number_of_indoor_courts: number;
    number_of_outdoor_courts: number;
    open_play_count: number;
    type: string;
    flags: null;
  };
  channel_url: string;
  how_many_joined: number;
  num_of_games: number;
}
export interface CalendarDateEvents {
  date: string;
  games: GameEventProps[];
}
export interface EventCardProps {
  onPressShare: () => void;
  eventType: string;
  eventTime: string;
  eventLocation: string;
  participants: string;
  status: string;
  gameLevel: string;
  style?: ViewProps['style'];
  onPressEventCard: () => void;
  gameFormatId: number;
  playersTypeId: number;
}

export interface CalendarEventsItemProps {
  date: string;
  games: GameEventProps[];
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

export interface CountryCodeListProps {
  abbreviation: string;
  id: string;
  international_country_calling_code: string;
  title: string;
  state_title: string;
  zip_code_title: string;
  system_text_number_id: string;
  abbreviation_2_digit: string;
  display_order: string;
  is_enabled: boolean;
  region_type: string;
}
export interface CountryCodePickerProps {
  isVisible: boolean;
  onDismiss?: ModalProps['onDismiss'];
  onRequestClose?: () => void;
  selectedCountryCode: (val: CountryCodeListProps) => void;
  countryData: CountryCodeListProps[];
}
export interface ModalViewProps extends ModalProps {
  transparent?: ModalProps['transparent'];
  visible?: ModalProps['visible'];
  children?: ReactNode;
  fromSignup?: boolean;
  animation?: ModalProps['animationType'];
  onRequestClose?: () => void;
  isSwipable?: boolean;
  showBlurBackground?: boolean;
  style?: ViewProps['style'];
  containerStyle?: ViewProps['style'];
  blurValue?: number;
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
    count_friends_playing?: number;
    state_abbreviation: string;
    country_abbreviation: string;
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
  phone_country_id: number;
}

export interface FriendListTypes {
  name: string;
  profileUrl?: string;
  inviteAccepted?: boolean;
  userId: string | number;
}
export type DiscoverGroupList = {
  id: number;
  created_by_uuid: string;
  group_name: string;
  group_description: string;
  skill_min_level: number;
  skill_max_level: number;
  is_private: boolean;
  joining_code: string;
  group_image: string;
  created_at: string;
  updated_at: string;
  locations: null;
  channel_url: string;
  is_member: boolean;
  total_member: number;
  is_trending: boolean;
};

export interface ProfileInfoProps {
  memberId: string;
  profilePicture: string;
  isAdmin: boolean;
  joinedAt: string;
  firstName: string;
  lastName: string;
  handle?: string | null;
}

type SetStatusNavigatorParams = {
  SET_STATUS: { fromActionButton: boolean }; // Params for the SetStatus screen
};

// Extend the navigator props
export type RootStackParamList = {
  SetStatusNavigator: NavigatorScreenParams<SetStatusNavigatorParams>;
};

export type ThemeMode = 'light' | 'dark' | 'system';

export interface MapLocationEventProps {
  addressDetails: {
    address: string;
    city: string;
    zip: string;
    country: string;
    state: string;
  };
  geometry: {
    latitude: number;
    longitude: number;
  };
}

export interface GeoAddressComponentType {
  long_name: string;
  short_name: string;
  types: string[];
}

export interface CalendarDateSelectTypeProps {
  isVisible: boolean;
  onPressClose: () => void;
  minDate?: string | number;
  maxDate?: string | number;
  markedDates?: CalendarProps['markedDates'];
  theme?: CalendarProps['theme'];
  onDayPress?: CalendarProps['onDayPress'];
  initialDate?: CalendarProps['initialDate'];
  isTimeSelect?: boolean;
  selectedTime?: (val: number) => void;
  mode?: string;
  timeValue?: Date;
}
export type ToastType =
  | 'success'
  | 'error'
  | 'info'
  | 'warning'
  | 'notice'
  | 'empty'
  | 'appUpdate';
export interface ToastMessage {
  message: string;
  type?: ToastType;
  duration?: number;
  renderAs?: 'toast' | 'modal';
  isGoBack?: boolean;
  onHide?: () => void;
}

export interface ToastContextType {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
}

export interface ToastProviderProps {
  children: ReactNode;
}

export interface IDraggableProps {
  index: number;
  position?: IDraggablePositionStyle;
  movingDraggable: IDraggablePosition;
  onMovingDraggable: (movingDraggablePosition: IDraggablePosition) => void;
  releaseDraggable: IDraggablePosition;
  onReleaseDraggable: (releaseDraggableP: IDraggablePosition) => void;
  swap: (index1: number, index2: number) => void;
  renderChild: (isMovedOver: boolean) => React.ReactNode;
  isDragItem?: boolean;
}
export type IDraggablePosition = {
  index: number;
  pageX: number;
  pageY: number;
} | null;

export type IDraggablePositionStyle = ViewStyle | null | undefined;

export interface ShareQRCodeProps {
  qrValue: string;
  isVisible: boolean;
  onPressButton: () => void;
  joinToDescription?: string;
  qrTitle: string;
  buttonTitle: string;
  leftIconComponent?: ReactNode;
  titleStyle?: TextStyle;
  onRequestClose?: () => void;
  showCloseIcon?: boolean;
  additionalDescription?: string;
  joinToDescriptionStyle?: TextStyle;
}
type Member = any;
type GameFormat = Record<string, any>;
type LocationDetail = Record<string, any>;
type PlayerType = Record<string, any>;

export interface Game {
  Members: Member[];
  allow_invite_others: boolean;
  allow_private_message_admin: boolean;
  channel_url: string;
  description: string;
  end_date: string;
  game_format: GameFormat[];
  game_format_id: number;
  id: number;
  is_private: boolean;
  joining_code: string;
  location_details: LocationDetail[];
  location_id: number;
  max_players: number;
  players_type: PlayerType[];
  players_type_id: number;
  require_dupr_account: boolean;
  require_dupr_submit: boolean;
  skill_max_level: number;
  skill_min_level: number;
  start_date: string;
  uuid: string;
}

export interface GetPickupGameTypes {
  age_range_from: number;
  age_range_to: number;
  allow_players_to_invite_others: boolean;
  bracket_format_id: number;
  count_in_dupr_ratings: boolean;
  custom_number_of_days: number;
  date_time_end: string;
  date_time_start: string;
  end_repeated: string;
  end_repeated_time: string;
  format_id: number;
  gender: string;
  location_description: string;
  max_players: number;
  name: string;
  playoff_format: boolean;
  playoff_format_type: number;
  rating_range_from: number;
  rating_range_to: number;
  repeated: string;
  score_format_id: number;
  set_private: boolean;
  specify_how_many_per_group_move_on: number;
  system_location_id: number;
  use_waiting_list: boolean;
  uuid: string;
  stop_automation_prior_to_start: string;
  game_format_id: number;
  allow_players_to_enter_score: boolean;
  category_id: number;
  timezone_id: number | string;
  custom_latitude: number;
  custom_longitude: number;
  custom_address: string;
  stop_recurring: boolean
}

export interface PickupGameDaysTypes {
  uuid: string;
  pickup_game_uuid: string;
  start_time: string;
  end_time: string;
  status: string;
}

export interface GetPickupGameResponseTypes {
  pickup_game: GetPickupGameTypes;
  pickup_game_days: PickupGameDaysTypes[] | null;
  is_Delete_enabled: boolean;
  organizer: {
    organizer_uuid: string;
    organizer_game_id: string;
    organizer_email: string;
    organizer_first_name: string;
    organizer_last_name: string;
    organizer_handle: null | string;
    organizer_profile_image: string;
  };
  upcoming_game_days: {
    uuid: string;
    start_time: string;
    status: string;
    user_status: string;
    is_waiting: boolean;
  }[];
  past_game_days: {
    uuid: string;
    start_time: string;
    status: string;
    user_status: string;
    is_waiting: boolean;
  }[];
  location_details: GroupLocation;
  custom_latitude: number;
  custom_longitude: number;
  custom_address: string;
}

export interface EditPickupGameSuccessTypes {
  status: string;
  message: string;
  results: {
    pickup_game: GetPickupGameTypes;
    pickup_game_days: null;
    upcoming_game_days: {
      uuid: string;
      start_time: string;
      status: string;
      user_status: string;
    }[];
    past_game_days: {
      uuid: string;
      start_time: string;
      status: string;
      user_status: string;
    }[];
    organizer: {
      organizer_uuid: string;
      organizer_game_id: string;
      organizer_email: string;
      organizer_first_name: string;
      organizer_last_name: string;
      organizer_handle: null | string;
      organizer_profile_image: string;
    };
    is_Delete_enabled: true;
    location_details: GroupLocation;
  };
}

export interface DeletePickupGameSuccessTypes {
  message: string;
}

export interface GetPickupOptimalGroupResponseTypes {
  optimal_groups: optimalGroupsType[];
}
export interface optimalGroupsType {
  groups_x: number;
  groups_y: number;
  group_size_x: number;
  group_size_y: number;
  max_courts: number;
  display_text: string;
}

export interface optimalModifyGroupsType {
  groups_x: number;
  groups_y: number;
  group_size_x: number;
  group_size_y: number;
  max_courts: number;
  label: string;
  value: string;
}

export type AddFriendsToInviteProps = {
  game_uid: string;
  friends_invited: {
    uuid: string;
    email: string;
    first_name: string;
    last_name: string;
    handle: string | null;
    profile_image: string;
    phone: string;
    phone_full: string;
    is_followed: boolean;
  }[];
};
export interface GroupLocation {
  badges: string;
  channel_url: string;
  city: string;
  country: string;
  court_id: string;
  court_name: string;
  distance_from_user_loc: number;
  flags: string[];
  full_address: string;
  is_favorite: boolean;
  latitude: number;
  location_id: number;
  longitude: number;
  number_of_indoor_courts: number;
  number_of_outdoor_courts: number;
  open_play_count: number;
  state: string;
  street_address: string;
  timezone: string;
  total_courts: number;
  type: string;
  zipcode: string;
}

export interface LocationValidation {
  location: GroupLocation[];
}

export interface MatchesPoolsIdPropsType {
  pools: {
    pool_id: string;
    team_size: number;
    title: string;
    is_bench?: boolean;
  }[];
  total_remaining_matches: number;
}
export interface PoolMatchesPropTypes {
  total_records: number;
  remaining_matches: number;
  current_page: number;
  page_size: number;
  next_page: string | number;
  prev_page: string | number;
  results: {
    system_matches_info: SystemMatchesInfoProps[];
  };
}

export interface SystemMatchesInfoProps {
  match_uuid: string;
  pool_uuid: string;
  server: number;
  match_status: number;
  match_completed_type: number;
  winner: number;
  current_game: number;
  team_one_game_one_score: number;
  team_one_game_two_score: number;
  team_one_game_three_score: number;
  team_one_game_four_score: number;
  team_one_game_five_score: number;
  team_two_game_one_score: number;
  team_two_game_two_score: number;
  team_two_game_three_score: number;
  team_two_game_four_score: number;
  team_two_game_five_score: number;
  bracket_format_title: string;
  format_title: string;
  team_one_player_one_uuid: string;
  team_one_player_two_uuid: string;
  team_two_player_one_uuid: string;
  team_two_player_two_uuid: string;
  game_one_status: number;
  game_two_status: number;
  game_three_status: number;
  game_four_status: number;
  game_five_status: number;
  game_one_end_date: null;
  game_two_end_date: null;
  game_three_end_date: null;
  game_four_end_date: null;
  game_five_end_date: null;
  score_format_uuid: string;
  team_one_player_one_country: string;
  team_one_player_two_country: string;
  team_two_player_one_country: string;
  team_two_player_two_country: string;
  team_one_player_one_first_name: string;
  team_one_player_two_first_name: string;
  team_two_player_one_first_name: string;
  team_two_player_two_first_name: string;
  team_one_player_one_last_name: string;
  team_one_player_two_last_name: string;
  team_two_player_one_last_name: string;
  team_two_player_two_last_name: string;
  team_one_player_one_picture: string;
  team_one_player_two_picture: string;
  team_two_player_one_picture: string;
  team_two_player_two_picture: string;
  team_one_uuid: string;
  team_two_uuid: string;
  team_one_b_uuid: string;
  team_two_b_uuid: string;
  match_number: number;
  display_match_number: number;
  bye_players: {
    uuid: string;
    name: string;
    profile_image: string;
    serial_number: number;
  }[];
}

export interface UpdatedMatchesType {
  match_uuid: string;
  server: string;
  pool_id: string;
  match_status: string;
  match_completed_type: string;
  winner: string;
  current_game: string;
  scores: {
    team_one_game_1_score: number;
    team_one_game_2_score: number;
    team_one_game_3_score: number;
    team_one_game_4_score: number;
    team_one_game_5_score: number;
    team_two_game_1_score: number;
    team_two_game_2_score: number;
    team_two_game_3_score: number;
    team_two_game_4_score: number;
    team_two_game_5_score: number;
  };
  bracket_format_title: string;
  format_title: string;
  game_one_status: number;
  game_two_status: number;
  game_three_status: number;
  game_four_status: number;
  game_five_status: number;
  game_one_end_date: null;
  game_two_end_date: null;
  game_three_end_date: null;
  game_four_end_date: null;
  game_five_end_date: null;
  score_format_uuid: string;
  team_one_uuid: string;
  team_two_uuid: string;
  team_one_b_uuid: string;
  team_two_b_uuid: string;
  player_one_info: {
    name: string;
    profile: string;
    country: string;
    uuid: string;
  };
  player_two_info: {
    name: string;
    profile: string;
    country: string;
    uuid: string;
  };
  player_three_info: {
    name: string;
    profile: string;
    country: string;
    uuid: string;
  };
  player_four_info: {
    name: string;
    profile: string;
    country: string;
    uuid: string;
  };
  match_number: number;
  display_match_number: number;
  playersIds: string[];
  bye_players: {
    uuid: string;
    name: string;
    profile_image: string;
    serial_number: number;
  }[];
}

export interface JWTIdTokenPayload {
  at_hash: string;
  aud: string[];
  auth_time: number;
  email: string;
  exp: number;
  iat: number;
  iss: string;
  jti: string;
  rat: number;
  sid: string;
  sub: string;
}

export interface JWTAccessTokenPayload {
  aud: string[];
  client_id: string;
  exp: number;
  ext: {
    pb_user_token: string;
  };
  iat: number;
  iss: string;
  jti: string;
  nbf: number;
  scp: string[];
  sub: string;
}

export interface JWTPayload {
  idToken: JWTIdTokenPayload;
  accessToken: JWTAccessTokenPayload;
}

export interface GameInvitationsTypeProps {
  response: {
    player_status: {
      playing: {
        list: GameInvitationPlayerInfo[];
        count: number;
      };
      not_playing: {
        list: GameInvitationPlayerInfo[];
        count: number;
      };
      waitlist: {
        list: GameInvitationPlayerInfo[];
        count: number;
      };
      no_reply: {
        list: GameInvitationPlayerInfo[];
        count: number;
      };
    };
    is_waiting: boolean;
  };
  params: {
    gameDayId: string;
    gameId: string;
  };
}

export interface GameInvitationPlayerInfo {
  uuid: string;
  email: string;
  first_name: string;
  last_name: string;
  handle: string | null;
  profile_image: string;
  status: string;
}

export interface FinalStandingsDataProps {
  total_records: number;
  current_page: number;
  page_size: number;
  next_page: string;
  prev_page: string;
  results: {
    system_standings_final: {
      id: number;
      wins: number;
      losses: number;
      match_wins: number;
      match_losses: number;
      points_earned: number;
      points_against: number;
      points_differential: number;
      team_uuid: string;
      standing: number;
      is_tied: boolean;
      head_to_head_points_differential: number;
      head_to_head_wins: number;
      team_league_season_division_uuid: string | null;
      pickup_games_game_day_uuid: string;
      points: number;
      team_name: string;
      team_slug: string;
      team_dupr: number;
      division_name: string;
      player_one_name: string;
      player_two_name: string;
      player_one_uuid: string;
      player_two_uuid: string;
      system_logo: any[];
      withdrawn_or_forfeited: boolean;
      player_one_pic: string;
      player_two_pic: string;
      pool_name: number;
      w_percent: number;
      ea: number;
      wl: number;
      viewable: boolean;
    }[];
  };
}

export interface leaderBoardPlayerDataTypeProps {
  standing?: {
    id: number;
    playerName: string;
    playerProfile: string;
    stat1: number;
    stat2: number;
    stat3: number | string;
    stat4: number;
    stat5: number;
  }[];
}

export interface GetFilteredTabsPropsTypes {
  activeGameDayData?: GameDayTypeProps;
  tabsArray: {
    id: string;
    label: string;
    icon?: ReactNode;
  }[];
  isOrganizer: boolean;
}

export interface ScanQrResponseTypes {
  status: string;
  repeated: string;
  next_game_day: {
    UUID: string;
    PickupGameUUID: string;
    StartTime: string;
    Status: string;
    PoolMaxCourt: number;
    PoolSize: string;
    player_count: number;
    user_status: string;
    is_waiting: boolean;
  };
  max_player: number;
  first_name: string;
  last_name: string;
}

export interface RecordResultMatchListPropsTypes {
  total_records: number;
  current_page: number;
  page_size: number;
  next_page: number | string;
  prev_page: number | string;
  results: {
    uuid: string;
    title: string;
    date_time: string;
    system_location_id: number;
    location_description: string;
    status: string;
    recording_game_matches: {
      uuid: string;
      match_status: number;
      match_completed_type: number;
      date_started: string;
      date_completed: null | number;
      team_one_game_one_score: null | number;
      team_one_game_two_score: null | number;
      team_one_game_three_score: null | number;
      team_one_game_four_score: null | number;
      team_one_game_five_score: null | number;
      team_two_game_one_score: null | number;
      team_two_game_two_score: null | number;
      team_two_game_three_score: null | number;
      team_two_game_four_score: null | number;
      team_two_game_five_score: null | number;
      format_id: number;
      score_format_id: number;
      player_group_id: number;
      module_for: number;
      team_one_player_one_uuid: string | null;
      team_one_player_two_uuid: string | null;
      team_two_player_one_uuid: null | string;
      team_two_player_two_uuid: null | string;
      game_one_status: number;
      game_two_status: null | number;
      game_three_status: null | number;
      game_four_status: null | number;
      game_five_status: null | number;
      game_one_end_date: null | number;
      game_two_end_date: null | number;
      game_three_end_date: null | number;
      game_four_end_date: null | number;
      game_five_end_date: null | number;
      score_format_max_games: number;
      score_format_game_best: number;
      score_format_game_best_out_of: number;
      score_format_game1_max: number;
      score_format_game1_win_by: number;
      score_format_game2_max: number;
      score_format_game2_win_by: number;
      score_format_game3_max: number;
      score_format_game3_win_by: number;
      score_format_game4_max: number;
      score_format_game4_win_by: number;
      score_format_game5_max: number;
      score_format_game5_win_by: number;
      team_one_player_one_first_name: string;
      team_one_player_two_first_name: null | string;
      team_two_player_one_first_name: null | string;
      team_two_player_two_first_name: null | string;
      team_one_player_one_last_name: string;
      team_one_player_two_last_name: null | string;
      team_two_player_one_last_name: null | string;
      team_two_player_two_last_name: null | string;
      team_one_player_one_picture: string;
      team_one_player_two_picture: null | string;
      team_two_player_one_picture: null | string;
      team_two_player_two_picture: null | string;
      skip_send_to_dupr: boolean;
      recording_game_uuid: string;
      team_one_player_one_confirmed_status: string;
      team_one_player_two_confirmed_status: string;
      team_two_player_one_confirmed_status: string;
      team_two_player_two_confirmed_status: string;
      team_one_player_one_confirmation_date: null | string;
      team_one_player_two_confirmation_date: null | string;
      team_two_player_one_confirmation_date: null | string;
      team_two_player_two_confirmation_date: null | string;
    }[];
  };
}

export interface RecordMatchUpdateProps {
  match_uuid: string;
  record_game_uuid: string;
  match_status: number;
  match_completed_type: number;
  scores: {
    team_one_game_1_score: number;
    team_one_game_2_score: number;
    team_one_game_3_score: number;
    team_one_game_4_score: number;
    team_one_game_5_score: number;
    team_two_game_1_score: number;
    team_two_game_2_score: number;
    team_two_game_3_score: number;
    team_two_game_4_score: number;
    team_two_game_5_score: number;
  };
  format_id: number;
  score_format_id: number;
  game_one_status: string;
  game_two_status: string;
  game_three_status: string;
  game_four_status: string;
  game_five_status: string;
  game_one_end_date: string;
  game_two_end_date: string;
  game_three_end_date: string;
  game_four_end_date: string;
  game_five_end_date: string;
  player_one_info: {
    name: string;
    profile: string;
    uuid: string;
    fixed: boolean;
  };
  player_two_info: {
    name: string;
    profile: string;
    uuid: string;
    fixed: boolean;
  };
  player_three_info: {
    name: string;
    profile: string;
    uuid: string;
    fixed: boolean;
  };
  player_four_info: {
    name: string;
    profile: string;
    uuid: string;
    fixed: boolean;
  };
  match_players_uuid: string[];
}
export interface PendingResultDataProps {
  date_time: string;
  score_format_id: string;
  recording_game_system_location_Desc: string;
  recording_game_matches: RecordingGameMatch[];
}

export interface RecordingGameMatch {
  uuid: string;
  format_id: string;
  team_one_player_one_uuid: string;
  team_one_player_two_uuid: string;
  team_two_player_one_uuid: string;
  team_two_player_two_uuid: string;
  team_one_player_one_first_name: string;
  team_one_player_two_first_name: string;
  team_two_player_one_first_name: string;
  team_two_player_two_first_name: string;
  team_one_player_one_last_name: string;
  team_one_player_two_last_name: string;
  team_two_player_one_last_name: string;
  team_two_player_two_last_name: string;
  team_one_player_one_picture: string;
  team_one_player_two_picture: string;
  team_two_player_one_picture: string;
  team_two_player_two_picture: string;
  team_one_game_one_score: number;
  team_one_game_two_score: number;
  team_one_game_three_score: number;
  team_one_game_four_score: number;
  team_one_game_five_score: number;
  team_two_game_one_score: number;
  team_two_game_two_score: number;
  team_two_game_three_score: number;
  team_two_game_four_score: number;
  team_two_game_five_score: number;
  team_one_player_one_confirmed_status: number;
  team_one_player_two_confirmed_status: number;
  team_two_player_one_confirmed_status: number;
  team_two_player_two_confirmed_status: number;
  score_format_id: number;
}

export interface PlayerStatus {
  userId: string;
  status: number;
}

export interface TeamPlayer {
  name: string;
  profileUrl: string;
  confirmed: number;
}

export interface PendingResultMatchModalItem {
  date_time: string;
  format_id: string | number;
  matchUUID: string;
  locationName: string;
  score_format_id: string;
  allPlayerStatus: PlayerStatus[];
  scores: number[][];
  team1: TeamPlayer[];
  team2: TeamPlayer[];
}

export interface KotcAndDuprMatchesResponseProps {
  total_records: number;
  remaining_matches: number;
  current_page: number;
  page_size: number;
  next_page: string;
  prev_page: string;
  results: {
    round_matches: {
      string: KotcDuprMatchListProps[];
    };
    round_bench: KotcDuprBenchPlayerProps;
  };
}

export interface KotcDuprMatchListProps {
  match_uuid: string;
  server: number;
  match_status: number;
  match_completed_type: number;
  winner: number;
  current_game: number;
  team_one_game_one_score: number;
  team_one_game_two_score: number;
  team_one_game_three_score: number;
  team_one_game_four_score: number;
  team_one_game_five_score: number;
  team_two_game_one_score: number;
  team_two_game_two_score: number;
  team_two_game_three_score: number;
  team_two_game_four_score: number;
  team_two_game_five_score: number;
  bracket_format_title: string;
  match_number: number;
  round_number: number;
  format_title: string;
  team_one_player_one_uuid: string;
  team_one_player_two_uuid: string;
  team_two_player_one_uuid: string;
  team_two_player_two_uuid: string;
  game_one_status: number;
  game_two_status: number;
  game_three_status: number;
  game_four_status: number;
  game_five_status: number;
  game_one_end_date: null | string;
  game_two_end_date: null | string;
  game_three_end_date: null | string;
  game_four_end_date: null | string;
  game_five_end_date: null | string;
  score_format_uuid: string;
  team_one_player_one_country: string;
  team_one_player_two_country: string;
  team_two_player_one_country: string;
  team_two_player_two_country: string;
  team_one_player_one_first_name: string;
  team_one_player_two_first_name: string;
  team_two_player_one_first_name: string;
  team_two_player_two_first_name: string;
  team_one_player_one_last_name: string;
  team_one_player_two_last_name: string;
  team_two_player_one_last_name: string;
  team_two_player_two_last_name: string;
  team_one_player_one_picture: string;
  team_one_player_two_picture: string;
  team_two_player_one_picture: string;
  team_two_player_two_picture: string;
  team_one_uuid: string;
  team_two_uuid: string;
  team_one_b_uuid: string;
  team_two_b_uuid: string;
}
export interface KotcDuprPoolItemProps {
  uuid: string;
  title: string;
  format_id: number;
  score_format_id: number;
  bracket_format_id: number;
  bracket_level_id: number;
  player_group_id: number;
  pickup_games_game_day_uuid: string;
  event_uuid: string;
  league_session_uuid: string;
  team_league_season_division_uuid: string;
  pool_weight: number;
  num_players_moving_forward: number;
  num_consolidation_teams: null;
  est_min_per_match: null;
  timeouts_per_match: null;
  timeout_length_in_min: null;
  rotate_after_points_score: false;
  is_bench: true;
  is_playoff: false;
  is_consolidation: false;
  is_rally_scoring: false;
  player_count: number;
  seq_no: number;
  system_teams: {
    system_teams: KotcDuprBenchPlayerProps[];
  };
}
export interface KotcDuprBenchPlayerProps {
  uuid: string;
  player_one_uuid: string;
  player_two_uuid: string;
  ranking: string;
  rating: number;
  seed: number;
  player_one_rank: number;
  player_one_rating: number;
  player_two_rank: number;
  player_two_rating: number;
  event_uuid: string;
  tournament_uuid: string;
  platform_id: string;
  player_one_number_of_played_games: number;
  player_two_number_of_played_games: number;
  rating_games_played: number;
  attendee_event_id_1: string;
  attendee_event_id_2: string;
  override_display_seed_number: number;
  league_session_uuid: string;
  pickup_games_game_day_uuid: string;
  team_league_team_uuid: string;
  player_one_profile_image: string;
  player_one_first_name: string;
  player_one_last_name: string;
  player_one_handle: string;
  player_two_profile_image: string;
  player_two_first_name: string;
  player_two_last_name: string;
  player_two_handle: string;
  is_opt_out: boolean;
}

export interface PickupGamePlayerListProps {
  is_waiting: boolean;
  list: {
    dupr_id: string;
    email: string;
    first_name: string;
    last_name: string;
    name_suffix: string;
    profile_image: string;
    rating_doubles: number;
    rating_singles: number;
    rating_skinny_singles: number;
    status: string;
    uuid: string;
    viewable: boolean;
    city: string;
    state_abbreviation: string;
    country_abbreviation: string;
    phone: string;
    source?: 'phone' | 'manual';
    is_friend: boolean;
    is_blocker: boolean;
  }[];
}
export interface PickupGamePairPlayerListProps {
  total_records: number;
  current_page: number;
  page_size: number;
  next_page: string;
  prev_page: string;
  results: {
    game_partner_type: string;
    list: {
      player_one_uuid: string;
      player_one_email: string;
      player_one_first_name: string;
      player_one_last_name: string;
      player_one_middle_name: string;
      player_one_name_suffix: string;
      player_one_profile_image: string;
      player_one_dupr_id: string;
      player_one_rating_singles: number;
      player_one_rating_doubles: number;
      player_one_rating_skinny_singles: number;
      player_one_city: string;
      player_one_state_abbreviation: string;
      player_one_country_abbreviation: string;
      player_one_phone: number;
      player_two_uuid: string;
      player_two_email: string;
      player_two_first_name: string;
      player_two_last_name: string;
      player_two_middle_name: string;
      player_two_name_suffix: string;
      player_two_profile_image: string;
      player_two_dupr_id: string;
      player_two_rating_singles: number;
      player_two_rating_doubles: number;
      player_two_rating_skinny_singles: number;
      player_two_city: string;
      player_two_state_abbreviation: string;
      player_two_country_abbreviation: string;
      player_two_phone: string;
    }[];
  };
}
export interface PlayerListPropsTypes {
  dupr_id: string;
  email: string;
  first_name: string;
  last_name: string;
  name_suffix: string;
  profile_image: string;
  rating_doubles: number;
  rating_singles: number;
  rating_skinny_singles: number;
  status: string;
  uuid: string;
  viewable: boolean;
  city: string;
  state_abbreviation: string;
  country_abbreviation: string;
  phone: string;
  source?: 'phone' | 'manual';
  is_friend: boolean;
  is_blocker: boolean;
}
export interface PickupGamePlayerCountProps {
  not_playing: number;
  pending_invites: number;
  playing: number;
  waitlisted: number;
}

export interface RemovePlayerInfoProps {
  uuid: string;
  player_one_uuid: string;
  player_two_uuid: string;
  ranking: number;
  rating: number;
  seed: number;
  player_one_rank: number | null;
  player_one_rating: number | null;
  player_two_rank: number | null;
  player_two_rating: number | null;
  event_uuid: string | null;
  tournament_uuid: string | null;
  platform_id: string | null;
  player_one_number_of_played_games: number | null;
  player_two_number_of_played_games: number | null;
  rating_games_played: null | number;
  attendee_event_id_1: string | null;
  attendee_event_id_2: string | null;
  override_display_seed_number: number | null;
  league_session_uuid: string | null;
  pickup_games_game_day_uuid: string;
  team_league_team_uuid: null | string;
  player_one_profile_image: string;
  player_one_first_name: string;
  player_one_last_name: string;
  player_one_handle: string;
  player_two_profile_image: string;
  player_two_first_name: string;
  player_two_last_name: string;
  player_two_handle: string;
  is_opt_out: boolean;
}
