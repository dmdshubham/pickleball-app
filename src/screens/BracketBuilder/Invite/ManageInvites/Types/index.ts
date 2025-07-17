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
}

export interface InvitedListCardProps extends InvitedListItemProps {
  imageViewStyle?: ViewStyle;
  logoStyle?: ImageStyle;
  onPress?: () => void;
  customStyle?: ViewStyle;
}
