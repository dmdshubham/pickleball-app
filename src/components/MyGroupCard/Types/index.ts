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
}

export interface MyGroupCardProps extends MyGroupItemProps {
  imageViewStyle?: ViewStyle;
  logoStyle?: ImageStyle;
  onPress?: () => void;
  customStyle?: ViewStyle;
}
