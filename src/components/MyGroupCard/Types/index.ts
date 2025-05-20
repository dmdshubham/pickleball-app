import { ImageStyle, ViewStyle } from 'react-native';

export interface MyGroupItemProps {
  id?: number | string;
  created_by_uuid?: string;
  group_name?: string;
  group_image?: string;
  created_at?: string;
  updated_at?: string;
  channel_url?: string;
  member_images?: string[];
  members?: MyGroupFriendProps[];
}

export interface MyGroupFriendProps {
  uuid?: string;
  first_name: string;
  last_name: string;
  gender: string;
  profile_image: string;
  city: string;
  state: string;
  country: string;
  zip: number;
  country_abbreviation: string;
  state_abbreviation: string;
  time_ago_hours: number;
  time_ago: string;
  phone: string;
  rating_singles: number;
  rating_doubles: number;
  rating_skinny_singles: number;
  is_invited: boolean;
  phone_country_id: number;
  dupr_id: string;
  dupr_singles: number;
  dupr_doubles: number;
  self_skill_doubles: string;
  self_skill_singles: string;
  self_skill_skinny_singles: string;
}

export interface MyGroupFriendListProps {
  item: MyGroupFriendProps;
  noRightButton?: boolean;
  isGroup: boolean;
}

export interface MyGroupCardProps extends MyGroupItemProps {
  imageViewStyle?: ViewStyle;
  logoStyle?: ImageStyle;
  onPress?: () => void;
  customStyle?: ViewStyle;
}
