import { ViewStyle } from 'react-native';
export interface CustomeDropDownProps {
  data: DropDownDataProps[];
  value: string;
  setValue: any;
  dropDownStyle?: any;
  placeholder?: string;
  containerStyle?: ViewStyle;
  itemContainer?: ViewStyle;
}

export interface DropDownDataProps {
  label: string;
  value: number;
}
