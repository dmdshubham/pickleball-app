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
  filter_by?: string;
  county?: string;
  lat?: number | null;
  long?: number | null;
  radius?: number;
  city?: string;
  page?: number;
  amenities?: string[];
  surface_features?: string[];
  netlines?: string[];
  q?: string;
  fav?: string[];
  club_or_court?: string;
  access_types?: string;
  court_count_ranges?: string;
  court_type_ids?: string;
}

export interface CourtFiltersProps {
  handleClose: () => void;
}

export interface GameFiltersProps {
  handleClose: () => void;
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

export interface HomeStateParams {
  lat: number;
  long: number;
  radius_game: number;
  radius_looking_to_play: number;
  radius_court: number;
}

export interface GroupFriendParams {
  groupId: number | string;
  friend: MyGroupFriendProps;
}

export interface InviteManuallyParams {
  game_id?: number | string;
  tier_id?: number | string;
  first_name?: string;
  last_name?: string;
  phone?: number | string;
  phone_country_id?: number | string;
  email?: string;
  source?: 'phone' | 'manual';
}

export interface ScheduleListParams {
  page: number;
  limit: number;
  view?: number;
  date?: string;
}
export interface InvitedListParams {
  page: number;
  limit: number;
  id?: number | string;
  gameId?: string | number;
}
export interface GroupMemberListParams {
  groupId: number | string;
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
  expire?: number; // expire parameter is seconds after that url should expire.
}

export interface GetNotificationListProps {
  page: Number;
  limit: Number;
  is_saved: boolean;
  status: string;
}
export interface NotificationPreferenceProps {
  chats?: boolean;
  friend_request?: boolean;
  game_day_reminders?: boolean;
  game_day_updates?: boolean;
  pending_scores?: boolean;
  score_entries?: boolean;
}

export interface ReplaceGameInviteParams {
  game_id: string;
  game_day_id: string;
  from_user_id: string;
  is_game_day_invite: boolean;
}

export interface HomeFeedNewsParams {
  pageNum?: number;
  pageLimit?: number;
}
