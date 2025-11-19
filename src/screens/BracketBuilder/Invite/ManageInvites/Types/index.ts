import { ImageStyle, ViewStyle } from 'react-native';

export interface InvitedListItemProps {
  uuid?: number | string;
  email?: string;
  profile_picture_url?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  city?: string;
  doubles_rating?: number | string;
  singles_rating?: number | string;
  mixed_rating?: number | string;
  skinny_singles_rating?: number | string;
  rating_singles?: number | string;
  rating_doubles?: number | string
  rating_skinny_singles?: number | string;
}

export interface InvitedListUserProps {
  user?: InvitedListItemProps;
  source?: 'phone' | 'manual';
  group_name?: string | null;
  group_image?: string;
  id?: string;
  total_members?: number;
}

export interface InvitedListCardProps extends InvitedListItemProps {
  imageViewStyle?: ViewStyle;
  logoStyle?: ImageStyle;
  onPress?: () => void;
  customStyle?: ViewStyle;
}
// Represents a single group member
export interface GroupMember {
  uuid: string;
  first_name: string;
  last_name: string;
  gender: string;
  profile_image: string;
  city: string;
  state: string;
  country: string;
  zip: string;
  country_abbreviation: string;
  state_abbreviation: string;
  rating_singles: number;
  rating_doubles: number;
  rating_skinny_singles: number;
  phone_last_4: string;
}

// Represents the group with its members
export interface GroupWithMembers {
  id: number;
  created_by_uuid: string;
  group_name: string;
  group_image: string;
  created_at: string;
  updated_at: string;
  channel_url: string;
  members: GroupMember[];
}
