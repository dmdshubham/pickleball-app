import { RefObject } from 'react';
import { StyleProp, TextStyle, ViewStyle, ScrollView } from 'react-native';
export interface CustomDropDownProps {
  data: DropDownDataProps[];
  value: string | number;
  setValue?: (val: number | string) => void;
  dropDownStyle?: any;
  placeholder?: string;
  containerStyle?: ViewStyle;
  itemContainer?: ViewStyle;
  selectedTextStyle?: TextStyle;
  onChange?: (val: DropDownDataProps) => void;
  placeholderStyle?: StyleProp<TextStyle>;
  iconSize?: number;
  isSearchEnable?: boolean;
  error?: string;

  parentScrollViewRef?: RefObject<ScrollView>;
}

export interface DropDownDataProps {
  label: string;
  value: number | string;
  max_score?: string | number;
  max_games?: number;
  game_best?: number;
  is_enabled?: boolean;
  win_difference?: number;
}
