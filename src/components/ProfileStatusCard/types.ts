import { TextStyle, ViewStyle } from 'react-native';

export interface UserDetailsProps {
  userId: string;
  profile_image?: string;
  name?: string;
  status?: string;
  locations: string[];
  address?: string;
  dupr_singles?: string;
  dupr_doubles?: string;
  dupr_skinny_singles?: string;
}
export interface FriendListProps {
  item: UserDetailsProps;
  onCardPress?: () => void;
}
