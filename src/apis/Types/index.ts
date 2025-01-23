export interface LoginEndpointParams {
  email: string;
  password: string;
}
export interface GameInfoEndpointParams {
  Singles: Array<string>;
  Doubles: Array<string>;
  Other: Array<string>;
}
export interface UpdateProfileImageEndpointParams {
  file: string;
}

export interface ChangePasswordParams {
  email: string;
  password: string;
  oldPassword: string;
}

export interface SsoForgotPasswordProps {
  url: string;
  secret: string;
}

export interface UpdateCourtImageEndpointParams {
  file: string;
}
export interface GameSettingParams {
  allow_invite_others: boolean;
  allow_private_message_admin: boolean;
  game_id: Number;
}

export interface SearchLocationParamsProps {
  county: string;
  lat: number;
  long: number;
  radius: number;
  city: string;
  page: number;
}

export interface GameRequestEndpointParams {
  page: number;
  limit?: number;
}

export interface GameInviteEndpointParams {
  gameId: number;
  friends_ids?: string[];
  group_id?: number[];
}

export interface RemovePlayerEndpointParams {
  gameId: number;
  player_id?: string;
}
