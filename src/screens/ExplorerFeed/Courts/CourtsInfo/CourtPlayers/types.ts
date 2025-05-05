export interface Player {
  id: number;
  first_name: string;
  last_name: string;
  profile_image?: string;
  gender?: 'M' | 'F' | string;
  city?: string;
  state_title?: string;
  country_abbreviation?: string;
  friend_to_user?: boolean;
  rating_doubles?: number;
  rating_singles?: number;
  rating_skinny_singles?: number;
}

export interface CourtPlayersApiResponse {
  data: Player[];
}

export interface CourtsInfoRouteParams {
  courtId: number;
  playerIds: number[];
}

