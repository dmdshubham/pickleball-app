import { ViewStyle } from 'react-native';

export interface InviteLinkProps {
  link: string;
  title?: string;
  style?: ViewStyle;
  handleClose?:()=>void;
  shareMessage?: string;
}
