export interface Game {
  game_id: string;
  game_day_id: string;
  game_name: string;
  start_time: string;
  month_year: string;
  location_id: number;
  location: string;
  organizer_first_name: string;
  organizer_last_name: string;
  game_format_id: number;
  category_id: number;
  status: string;
  organizer_uuid: string;
  is_private: boolean;
  format_id?: number;
}

export interface ScheduleSection {
  month_year: string;
  games: Game[] | null;
}

export interface Section {
  title: string;
  data: Game[];
}
