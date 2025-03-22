import { TextStyle, ViewStyle } from 'react-native';

export interface UserDetailsProps {
  userId: string;
  ratings?: string;
  profile_image?: string;
  name?: string;
  status?: string;
  locations: string[];
  address?: string
}
export interface FriendListProps {
  item: UserDetailsProps;
  onCardPress?: () => void;
}
