export interface GameItemProps {
    name: string;
    date_time_start: string;
    location_description: string;
    city?: string;
    country?: string;
    state?: string;
    gameType: string;
    format_id: number;
    location_details?: {
      city?: string;
      state_abbreviation?: string;
      country_abbreviation?: string;
    };
    upcoming_game_days?: [];
    uuid?: string;
    is_organizer?: boolean;
    category_id?: number;
    past_game_days?: object;
    game_format_id: number
    timezone_id?: number
    custom_address?: string
  }