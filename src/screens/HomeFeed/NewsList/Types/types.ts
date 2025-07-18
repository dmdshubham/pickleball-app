interface ItemProps {
  title: string;
  date: string;
  image?: string;
  desc?: string;
  author?: string;
}
export interface ListItemProps {
  item: ItemProps;
  onNewsPress: () => void;
  isLargeView?: boolean;
}
export interface Invite {
  uuid: string;
  name: string;
  gender: string;
  age_range_from: number;
  age_range_to: number;
  allow_players_to_invite_others: boolean;
  bracket_format_id: number;
  count_in_dupr_ratings: boolean;
  custom_number_of_days: number;
  date_time_start: string;
  date_time_end: string;
  end_repeated: string;
  end_repeated_time: string;
  format_id: number;
  location_description: string;
  max_players: number;
  player_group_id: number;
  playoff_format: boolean;
  playoff_format_type: number;
  rating_range_from: number;
  rating_range_to: number;
  repeated: string;
  score_format_id: number;
  set_private: boolean;
  specify_how_many_per_group_move_on: number;
  stop_automation_prior_to_start: string;
  system_location_id: number;
  use_waiting_list: boolean;
  players_count: number;
  invited_on: string;
  organizer: GamesOrganizerDataType;
  game_day_id: string;
  game_day_start_time:string;
  game_format_id: number
  is_game_day_invite:boolean
}

export interface GamesOrganizerDataType {
  organizer_uuid: string;
  organizer_game_id: string;
  organizer_email: string;
  organizer_first_name: string;
  organizer_last_name: string;
  organizer_handle: null;
  organizer_profile_image: string;
}

export interface PickupInvitesResponse {
  data: Invite[];
  total_count: number;
  total_pages: number;
}
export interface UsePickupInvites {
  invitedList: PickupInvitesResponse | null;
  inviteLoading: boolean;
  inviteLoadMore: boolean;
  inviteHasMoreData: boolean;
  loadMoreInvitedList: () => void;
  fetchPickupInvitations: (page: number, limit: number) => void;
}
