import { UserDetailsProps } from '@components/ProfileRatingCard/types';
import { GameType } from '@constants/common';

export interface ItemProps {
  type: string;
  gameFormat: string;
  levelRange: string;
  date: string;
  time: string;
  address: string;
  players: string;
  joining_code?: string;
  is_joined?: boolean;
  is_private?: boolean;
  is_favorite?: boolean;
  players_profile_pic?: any;
  id?: number;
  channel_url?: string;
  joinedPlayers?: number,
  num_of_games?:number

}
export interface GameCardProps {
  item: ItemProps;
  isGameInfoHeader?: boolean;
  closePopup?: () => void;
  editGame?: () => void;
  canEdit?: boolean;
  showSignupModal?: () => void;
  isPrivateCourt?: boolean;
  isGameRequest?: boolean;
  gameRequestBy?: UserDetailsProps;
  deleteGameRequest?: () => void;
}
