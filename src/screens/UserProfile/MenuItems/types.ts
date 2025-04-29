import { ReactNode } from 'react';
import { TextStyle, ViewStyle } from 'react-native';

export interface MenuItemProps {
  count: number;
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

export interface SettingItemProps {
  label: string;
  value?: boolean;
  count?: number | string;
  onPress?: () => void;
  style?: ViewStyle;
  icon?: ReactNode;
  isSelfRating: boolean;
}
