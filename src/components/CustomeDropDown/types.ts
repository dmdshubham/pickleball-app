import { TextStyle, ViewStyle } from 'react-native';
export interface CustomeDropDownProps {
  data: DropDownDataProps[];
  value: string | number;
  setValue: (val: number | string) => void;
  dropDownStyle?: any;
  placeholder?: string;
  containerStyle?: ViewStyle;
  itemContainer?: ViewStyle;
  selectedTextStyle?: TextStyle;
  onChange?: (val: DropDownDataProps) => void;
}

export interface DropDownDataProps {
  label: string;
  value: number | string;
  totalRounds?: string | number;
}
