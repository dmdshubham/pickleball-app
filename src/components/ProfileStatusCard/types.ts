import { StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface UserDetailsProps {
  userId: string;
  profile_image?: string;
  name?: string;
  status?: string;
  location_count: number;
  locations: object;
  address?: string;
  dupr_singles?: string;
  dupr_doubles?: string;
  dupr_skinny_singles?: string;
  gender?: string;
  is_friend?: boolean;
}
export interface FriendListProps {
  item: UserDetailsProps;
  onCardPress?: () => void;
  fromFindNewFriend?: boolean;
  setSelectedItem?: (arg0: UserDetailsProps) => void;
  setIsShowConfirmation?: (arg0: boolean)=> void;
  isShowLocations?:boolean
  containerStyle?: StyleProp<ViewStyle>;
  isGuestLogin?: boolean;
}
