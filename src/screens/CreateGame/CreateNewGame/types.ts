export interface CreateGamesParamsProps {
  is_private: boolean;
  start_date: string;
  end_date?: string; // Removed now in new requirement
  players_type: number | string;
  game_format: number | string;
  skill_min_level: number | string;
  skill_max_level: number | string;
  location_id?: number;
  max_players: number;
  require_dupr_account: boolean;
  require_dupr_submit: boolean;
  description: string;
  num_of_games?:number;
}
