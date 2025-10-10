import { GestureResponderEvent } from 'react-native';

export interface Player {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
}

export interface CourtPlayerItem {
  id: string;
  name?: string;
  players?: Player[];
  firstName: string;
  lastName: string;
  profile_image: string;
  pool: string;
  poolId: string;
  teamId: string;
  type: string;
  number: number;
  formatId: number;
}

export interface CourtPlayerListViewProps {
  item: CourtPlayerItem;
  drag: (event: GestureResponderEvent) => void;
  isActive: boolean;
  optOutUser: () => void;
  hideDragOption: boolean;
  hideOptOutOption: boolean;
}
