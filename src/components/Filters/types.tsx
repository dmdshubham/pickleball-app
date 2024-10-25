import { TextInputProps } from 'react-native';

export type ItemProps = { slugIndex: number; title: string; content: any };

export interface closeButtonProps {
  filterData: object;
  handleClose: () => void;
}
export interface CustomInputProps {
  value: TextInputProps['value'];
  onChangeText: TextInputProps['onChangeText'];
}
