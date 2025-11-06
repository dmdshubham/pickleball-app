export interface GroupListProps {
  groupImage: string;
  groupName: string;
  playerCount: number;
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
  isShowCheck?: boolean;
}
export interface PhoneUserProps {
  name: string;
  email: string;
  phone: string;
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
  isManageInvites?: boolean;
  isShowCheck?: boolean;
  handleThreeDotPress: (phone: string) => void;
  handlePlayersClick?: () => void;
}
export interface PickleBallUserProps {
  profileUrl: string;
  name: string;
  phone?: string;
  email?: string;
  city?: string;
  ratingDoubles?: string;
  ratingSingles?: string;
  ratingSkinnySingles?: string;
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
  onPress?: () => void;
  isManageInvites?: boolean;
  isShowCheck?: boolean;
  handleThreeDotPress: () => void;
  source?: 'phone' | 'manual';
  state?: string;
  country?: string;
  phoneLast4?: string;
  address?: string;
}
export interface InviteSearchBarProps {
  searchText: string;
  onChangeText: (text: string) => void;
  onClearSearch: () => void;
  placeholder?: string;
  autoFocus?: boolean;
}
