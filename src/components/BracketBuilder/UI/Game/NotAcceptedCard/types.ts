export interface GameData {
  uuid: string;
  name: string;
  age_range_from: number;
  age_range_to: number;
  bracket_format_id: string;
  date_time_start: string;
  invited_on: string;
  players_count: number;
  game_format_id: number;
  organizer?: {
    organizer_uuid: string;
    organizer_first_name: string;
    organizer_last_name: string;
    organizer_profile_image?: string;
  };
  game_day_id?:string
  game_day_start_time?:string
  location_description?:string
}
export interface GameNotAcceptedCardProps {
  gameData: GameData;
  handleAction: (gameId: string) => void;
}
