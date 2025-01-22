export interface ScrambleBasicInfoProps {
  format: string;
  isEdit: boolean;
}

export interface NewPickupGameDetailsTypes {
  bracket_format_id: number;
  name: string;
  gender: string | number;
  age_range_from: number;
  age_range_to: number;
  rating_range_from: number;
  rating_range_to: number;
  score_format_id: number;
  max_players: number;
  date_time_start: string;
  date_time_end: string;
  repeated: string | number;
  end_repeated: string | number;
  location_description?: string;
  use_waiting_list: boolean;
  stop_automation_prior_to_start: string | number;
  playoff_format: boolean;
  set_private: boolean;
  allow_players_to_invite_others: boolean;
  count_in_dupr_ratings: boolean;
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
