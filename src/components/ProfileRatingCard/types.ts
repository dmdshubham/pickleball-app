import { TextStyle, ViewStyle } from 'react-native';

export interface UserDetailsProps {
  userId: string;
  ratings?: string;
  profileImage?: string;
  userName?: string;
}
export interface FriendListProps {
  userDetails: UserDetailsProps;
  showSelector?: boolean;
  isSelected?: boolean;
  isAlreadySelected?: boolean;
  onSelect?: (id: number|string) => void;
  canRemove?: boolean;
  removePlayer?: (uuid: string) => void;
  showRating?: boolean;
  profileImageStyle?: ViewStyle;
  style?: ViewStyle;
  nameTextStyle?: TextStyle;
  isContacts?: boolean;
  onSelectContact?: (val: UserDetailsProps) => void;
}
