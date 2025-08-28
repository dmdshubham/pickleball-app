export interface MyHostedGamesProps {
  hostedGamesData: any;
  loading: boolean;
}
export interface itemProps {
  game_day_id: string;
  game_id: string;
  game_name: string;
  not_playing?: number;
  pending_invites?: number;
  playing?: number;
  start_time: string;
  waitlisted?: number;
  format_id?: number;
  category_id?: number;
  is_private?: boolean;
  timezone_id?: number;
}
