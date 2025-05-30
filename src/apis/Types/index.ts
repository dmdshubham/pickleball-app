import { MyGroupFriendProps } from '@components/MyGroupCard/Types';

export interface LoginEndpointParams {
  email: string;
  password: string;
}
export interface LeaderBoardApiParams {
  poolId: string;
}
export interface GameInfoEndpointParams {
  Singles: Array<string>;
  Doubles: Array<string>;
  Other: Array<string>;
}
export interface UpdateProfileImageEndpointParams {
  file: string;
}

export interface ChangePasswordParams {
  email: string;
  password: string;
  oldPassword: string;
}

export interface SsoForgotPasswordProps {
  url: string;
  secret: string;
}

export interface ContactSupportProps {
  email: string;
  description: string;
}

export interface UpdateCourtImageEndpointParams {
  file: string;
}
export interface GameSettingParams {
  allow_invite_others: boolean;
  allow_private_message_admin: boolean;
  game_id: Number;
}

export interface SearchLocationParamsProps {
  filter_by: string;
  county: string;
  lat: number;
  long: number;
  radius?: number;
  city: string;
  page: number;
  amenities?: string[];
  surface_features?: string[];
  netlines?: string[];
}

export interface CourtFiltersProps {
  sliderValue: number;
  setSliderValue: React.Dispatch<React.SetStateAction<number>>;
  selectedAmenities: number[];
  selectedNetlines: number[];
  selectedSurfaceFeatures: number[];
  setSelectedAmenities: React.Dispatch<React.SetStateAction<number[]>>;
  setSelectedNetlines: React.Dispatch<React.SetStateAction<number[]>>;
  setSelectedSurfaceFeatures: React.Dispatch<React.SetStateAction<number[]>>;
  selectedCourtType: number[];
  setSelectedCourtType: React.Dispatch<React.SetStateAction<number[]>>;
  handleClose: () => void;
  selectedNumber: number;
  setSelectedNumber: React.Dispatch<React.SetStateAction<number>>;
  selectedCourtOrClub: string[];
  setSelectedCourtOrClub: React.Dispatch<React.SetStateAction<string>>;

  selectedAccess: string;
  setSelectedAccess: React.Dispatch<React.SetStateAction<string>>;
}

export interface GameFiltersProps {
  sliderValue: number;
  setSliderValue: React.Dispatch<React.SetStateAction<number>>;
  handleClose: () => void;
  selectedAgeRange: number[];
  setAgeRange: React.Dispatch<React.SetStateAction<number[]>>;
  selectedRatingRange: number[];
  setRatingRange: React.Dispatch<React.SetStateAction<number[]>>;
  selectedGameTypes: number[];
  setSelectedGameTypes: React.Dispatch<React.SetStateAction<number[]>>;
  isDuprCountMatches: boolean;
  setIsDuprCountMatches: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface GameRequestEndpointParams {
  page: number;
  limit?: number;
}

export interface GameInviteEndpointParams {
  gameId: number;
  friends_ids?: string[];
  group_id?: number[];
  gameDayId?: string;
}

export interface RemovePlayerEndpointParams {
  gameId: number;
  player_id: string;
}

export interface pickupGameInviteEndpointParams {
  page?: number;
  limit?: number;
}
export interface PickupGameInvitationParams {
  gameId?: string;
  gameDayId?: string;
}

export interface GamesForGroupParams {
  groupId: string;
  fromDate: string;
  toDate: string;
}
export interface LocationsByGroupIdParams {
  groupId?: string;
  lat?: number;
  long?: number;
}
export interface SubstituteMatchPlayerParams {
  match_uuid?: string | number;
  uuid_in?: string;
  uuid_out?: string;
  pool_id?: string;
}

export interface GameInviteQREndpointParams {
  gameId: number;
  friends_id?: string;
  gameDayId?: string;
}

export interface EventsTourneyEndpointParams {
  module: 'team_leagues' | 'tournaments' | 'leagues';
  lat?: number;
  long?: number;
  page?: number;
  limit?: number;
}

export interface GroupFriendParams {
  groupId: number | string;
  friend: MyGroupFriendProps;
}

export interface ScheduleListParams {
  page: number;
  limit: number;
  view?: number;
}
export interface NearByGameParams {
  page: Number;
  limit: Number;
  date: string;
  lat?: string;
  long?: string;
  filterParam?: string;
}

export interface FriendsApiParam {
  lat?: number;
  long?: number;
  page?: number;
  limit?: number;
  filterParam?: string;
}

export interface TinyUrlApiParams {
  url: string;
  expire?: number  // expire parameter is seconds after that url should expire.
}
