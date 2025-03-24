import { ImageStyle, ViewStyle } from 'react-native';

export interface EventTourneyItemProps {
  id?: number | string;
  logo?: string;
  url?: string;
  startDate?: string;
  endDate?: string;
  title?: string;
  location?: string;
}

export interface EventTourneyCardProps extends EventTourneyItemProps {
  imageViewStyle?: ViewStyle;
  logoStyle?: ImageStyle;
  onPress?: () => void;
  customStyle?: ViewStyle;
}
