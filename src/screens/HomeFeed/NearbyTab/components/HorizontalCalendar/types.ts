export interface Game {
  id: number;
  start_date: string;
  end_date: string;
  skill_min_level: number;
  skill_max_level: number;
  max_players: number;
  how_many_joined: number;
  game_format: { game_format: string };
  location_details: { court_name: string; full_address: string };
  is_private: boolean;
  channel_url?: string;
}

export interface Event {
  date: string;
  games: Game[];
}

export interface Props {
  events: Event[];
}
