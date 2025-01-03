import { StyleProp, ViewStyle } from 'react-native';

export interface CardData {
  title: string;
  description: string;
}

export interface CardProps {
  data: CardData;
  handlePress: (val:string) => void;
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
}

export interface InviteGameCardProps {
  tournamentName: string;
  gameLevel: string;
  age: string;
  players: number | string;
  gameFormat: string;
  inviterName: string;
  inviterUserImg: string;
}

export interface AbsoluteOptionsProps {
  isVisible: boolean;
  data: {
    title: string;
    icon: JSX.Element;
  }[];
}

export type CellRendererProps<ItemT> = {
  children: React.ReactNode;
  style: StyleProp<ViewStyle>;
  index: number;
  item: ItemT;
};
export interface ToggleOptionsPropsType {
  title: string;
  onChangeToggle: (val: boolean) => void;
  isToggled?: boolean
}
export interface EditableRowPropTypes {
  label: string;
  value: string;
  iconComponent: JSX.Element;
  onPress: () => void
}
export type TabId = 'players' | 'pools' | 'matches' | 'stats' | 'edit';

