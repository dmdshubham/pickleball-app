export interface ScrambleBasicInfoProps {
  isEdit: boolean;
  gameId: string;
  gameFormatId: number;
  routeFrom: string;
}

export interface NewPickupGameDetailsTypes {
  bracket_format_id: number;
  format_id: number | string;
  name: string;
  gender: string | number;
  age_range_from: number;
  age_range_to: number;
  rating_range_from: number;
  rating_range_to: number;
  score_format_id: number;
  max_players: number | string;
  date_time_start: string;
  date_time_end: string;
  repeated: string | number;
  end_repeated: string | number;
  end_repeated_time: string | number;
  location_description?: string;
  use_waiting_list: boolean;
  stop_automation_prior_to_start: string | number;
  playoff_format: boolean;
  set_private: boolean;
  allow_players_to_invite_others: boolean;
  count_in_dupr_ratings: boolean;
  specify_how_many_per_group_move_on: string | number;
  system_location_id: number | string;
  playoff_format_type: number;
}

export interface ScoreFormatOption {
  label: string;
  value: number;
}

export interface ScoreFormatResponseType {
  score_format_id: string;
  title: string;
  shorthand: string;
  max_games: number;
  game_best: number;
  is_enabled: boolean;
  max_score: number;
  win_difference: number;
}

export interface PickupGameDayType {
  UUID: string;
  PickupGameUUID: string;
  StartTime: string;
  Status: string;
  player_count: number;
  PoolMaxCourt: number;
  PoolSize: string;
  is_waiting: boolean;
  user_status: string;
  BracketFormatID: number;
  FormatID: number;
  ScoreFormatID: number;
  PlayoffFormat: boolean;
  AllowPlayersToInviteOthers: boolean;
  CountInDuprRatings: boolean;
  SpecifyHowManyPerGroupMoveOn: null;
  GameFormatId: number;
  allow_players_to_enter_score: boolean
}
