export interface MyHostedGamesProps {
  hostedGamesData: any;
  loading: boolean;
}
export interface itemProps {
  game_day_id: string;
  game_id: string;
  game_name: string;
  not_playing?: Number;
  pending_invites?: Number;
  playing?: Number;
  start_time: string;
  waitlisted?: Number;
}
