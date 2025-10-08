export interface CreatePoolGameDayDataTypes {
  pool_config: string;
  game_day_id: string;
}

export interface SystemTeam {
  uuid: string;
  player_one_uuid: string;
  player_two_uuid: string | null;
  ranking: number | null;
  rating: number;
  seed: number | null;
  player_one_rank: number | null;
  player_one_rating: number;
  player_two_rank: number | null;
  player_two_rating: number;
  event_uuid: string | null;
  tournament_uuid: string | null;
  platform_id: string | null;
  player_one_number_of_played_games: number | null;
  player_two_number_of_played_games: number | null;
  rating_games_played: number | null;
  attendee_event_id_1: string | null;
  attendee_event_id_2: string | null;
  override_display_seed_number: number | null;
  league_session_uuid: string | null;
  pickup_games_game_day_uuid: string;
  team_league_team_uuid: string | null;
  player_one_profile_image: string;
  player_one_first_name: string;
  player_one_last_name: string;
  player_one_handle: string | null;
  player_two_profile_image: string;
  player_two_first_name: string;
  player_two_last_name: string;
  player_two_handle: string | null;
}

export interface SystemTeamsContainer {
  system_teams: SystemTeam[];
}

export interface SystemPool {
  uuid: string;
  title: string;
  format_id: number;
  score_format_id: number;
  bracket_format_id: number;
  bracket_level_id: number;
  player_group_id: number;
  pickup_games_game_day_uuid: string;
  event_uuid: string | null;
  league_session_uuid: string | null;
  team_league_season_division_uuid: string | null;
  pool_weight: number | null;
  num_players_moving_forward: number;
  num_consolidation_teams: number | null;
  est_min_per_match: number | null;
  timeouts_per_match: number | null;
  timeout_length_in_min: number | null;
  rotate_after_points_score: boolean;
  is_bench: boolean;
  is_playoff: boolean;
  is_consolidation: boolean;
  is_rally_scoring: boolean;
  system_teams: SystemTeamsContainer;
}

export interface SystemPoolsData {
  data: SystemPool[];
}

export interface GetPoolGameDayTypes {
  allPoolGameDayData: SystemPoolsData | null;
  loading: boolean;
  error: string | null;
}
export interface OptOutBodyTypes {
  teams: {
    team_id: string;
    is_opt_out: boolean;
  }[];
  game_day_id: string;
}
export interface PoolsListOrderType {
  title: string;
  scoreFormatId: number | string;
  poolId: string;
}
export interface OptOutBodyDataType {
  id: string;
  poolId: string;
  teamId: string;
}
export interface ScoreUpdate {
  uuid: string;
  score_format_id: number;
  pickup_games_game_day_uuid: string;
}

export interface PoolSwitch {
  old_pool_id: string;
  new_pool_id: string;
  team_id: string;
}

export interface PoolSettingsData {
  score_update_list: ScoreUpdate[];
  switch_player_list: PoolSwitch[];
}

export interface PoolHeaderItem {
  id: string;
  pool: string;
  type: 'header';
  scoreFormatId: number | string;
  poolId: string;
}

export interface PoolPlayerItem {
  id: string;
  name: string;
  pool: string;
  type: 'player';
  poolId: string;
  teamId: string;
  number: number;
}

export interface PoolPlayerType {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  profile_image: string;
  pool: string;
  poolId: string;
  teamId: string;
}
export interface UpdateScoreForMatesApiParams {
  uuid: string;
  match_status: number;
  match_completed_type: number;
  team_winner_uuid?: string;
  team_loser_uuid?: string;
  team_one_game_one_score?: number;
  team_two_game_one_score?: number;
  game_one_status?: number;
  team_one_game_two_score?: number;
  team_two_game_two_score?: number;
  game_two_status?: number;
  team_one_game_three_score?: number;
  team_two_game_three_score?: number;
  game_three_status?: number;
  team_winner_b_uuid?: string;
  team_loser_b_uuid?: string;
}

export interface UpdateScoreFormatParams {
  uuid: string;
  score_format_id: string;
}

export interface CreateRecordGameApiParams {
  title: string;
  date_time: string;
  system_location_id: string;
  set_private: boolean;
  count_in_dupr_ratings: boolean;
  format_id: number;
  score_format_id: number;
  location_description: string;
}

export interface RecordGameSwapPlayerApiParams {
  uuid: string;
  player_a_uuid: string;
  player_b_uuid: string;
}

export interface RecordGameUpdateScoreFormatParams {
  uuid: string;
  score_format_id: number;
}

export interface RecordGameAddPlayerParams {
  uuid: string;
  team_one_player_one_uuid?: string;
  team_one_player_two_uuid?: string;
  team_two_player_one_uuid?: string;
  team_two_player_two_uuid?: string;
}

export interface RecordGameChangePlayerParams {
  uuid: string;
  old_player_uuid: string;
  new_player_uuid: string;
}
export interface RecordGameUpdateMatchScoreParams {
  uuid: string;
  team_one_game_one_score?: number;
  team_one_game_two_score?: number;
  team_one_game_three_score?: number;
  team_one_game_four_score?: number;
  team_one_game_five_score?: number;
  team_two_game_one_score?: number;
  team_two_game_two_score?: number;
  team_two_game_three_score?: number;
  team_two_game_four_score?: number;
  team_two_game_five_score?: number;
}
export interface PickupGameCreatePartnerParams {
  game_day_id: string;
  player_one_id: string;
  player_two_id: string;
}
