import { ImageStyle, ViewStyle } from 'react-native';

export interface EventLeagueItemProps {
  id?: number | string;
  logo?: string;
  url?: string;
  startDate?: string;
  endDate?: string;
  title?: string;
  address1?: string;
  address2?: string;
}

export interface EventLeagueCardProps extends EventLeagueItemProps {
  imageViewStyle?: ViewStyle;
  logoStyle?: ImageStyle;
  onPress?: () => void;
  customStyle?: ViewStyle;
}
