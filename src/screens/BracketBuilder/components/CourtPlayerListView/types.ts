import { GestureResponderEvent } from 'react-native';

export interface Player {
  id: string;
  name: string;
}

export interface CourtPlayerItem {
  id: string;
  name?: string;
  players?: Player[];
}

export interface CourtPlayerListViewProps {
  item: CourtPlayerItem;
  drag: (event: GestureResponderEvent) => void;
  isActive: boolean;
}
