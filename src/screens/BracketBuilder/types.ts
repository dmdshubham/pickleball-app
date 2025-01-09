import { BracketFormatEnum } from '@enums/ENUM';
import { StyleProp, ViewStyle } from 'react-native';

export interface CardData {
  title: string;
  description: string;
}

export interface CardProps {
  data: CardData;
  handlePress: (val: string) => void;
  style?: ViewStyle;
}

export interface PickupCardItemProps {
  id: number;
  title: string;
  description: string;
}

export interface SwitchHeaderButtonProps {
  title: string;
  selected: boolean;
  count: number;
  onPress: () => void;
}
export interface GameCardItemProps {
  gameTitle: string;
  players: number | string;
  roundName: string;
  gameLevel: string;
  age: string;
  date: string;
}

export interface InviteGameCardProps {
  tournamentName: string;
  gameLevel: string;
  age: string;
  players: number | string;
  gameFormat: string;
  inviterName: string;
  inviterUserImg: string;
  date: string;
  location: string;
  invitedDate: string;
}

export interface AbsoluteOptionsProps {
  isVisible: boolean;
  data: {
    title: string;
    icon: JSX.Element;
  }[];
  onClickMenuItem: (id: number) => void;
}

export type CellRendererProps<ItemT> = {
  children: React.ReactNode;
  style: StyleProp<ViewStyle>;
  index: number;
  item: ItemT;
};

export interface Player {
  player: string;
}

export interface Score {
  team1: string;
  team2: string;
}

export interface ScoreCardProps {
  id: string;
  match: string;
  date: string;
  time: string;
  location: string;
  team1: Player[];
  team2: Player[];
  score: Score[];
  totalScore: Score;
}

export interface ToggleOptionsPropsType {
  title: string;
  onChangeToggle: (val: boolean) => void;
  isToggled?: boolean;
}
export interface EditableRowPropTypes {
  label: string;
  value: string;
  iconComponent: JSX.Element;
  onPress: () => void;
}

export interface CourtPlayerType {
  id: string;
  name: string;
  court: string;
}

export interface CourtTeamType {
  court: string;
  teams: CourtTeamsType[];
}

export interface CourtTeamsType {
  id: string;
  teamNumber: number;
  players: CourtPlayerType[];
}

export type TabId =
  | 'players'
  | 'pools'
  | 'courts'
  | 'matches'
  | 'stats'
  | 'edit';

export interface HeaderItem {
  id: string;
  court: string;
  type: 'header';
}
export interface PlayerItem {
  id: string;
  name: string;
  court: string;
  type: 'player';
}

export interface GamesCreatedProps {
  isGameAccepted: boolean;
}

export interface PickupCreatedGamesParams {
  isGameAccepted?: boolean;
  isOrganiser?: boolean;
  format?: BracketFormatEnum;
}
