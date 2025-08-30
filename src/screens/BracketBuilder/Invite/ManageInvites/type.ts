import { GroupProps } from '@screens/GameInvite/types';

export interface InviteListProps {
  searchText: string;
  setSearchText: (text: string) => void;
  onChangeText: (text: string) => void;
  styles: any;
  data: any[];
  swipeableRefs: React.MutableRefObject<{ [key: string]: any }>;
  theme: any;
  heading: string;
  tierId?: string | number;
  gameId?: string | number;
  deleteData?: any;
  openRowRef: React.MutableRefObject<number | null>;
}

export interface GroupListProps {
  searchText: string;
  setSearchText: (text: string) => void;
  onChangeText: (text: string) => void;
  styles: any;
  data: any[];
  swipeableRefs: React.MutableRefObject<{ [key: string]: any }>;
  theme: any;
}

export interface RenderGroupsItem extends GroupProps {
  member_images?: any[];
}
