import { StyleProp, ViewStyle } from 'react-native';

export interface GameAcceptButtonProps {
  onBackPress: () => void;
  handleInviteFriend: () => void;
}
export interface GameNotAcceptedButtonProps {
  handlePressAccept: () => void;
  handlePressDecline: () => void;
  onBackPress?: () => void; 
  isBackBtn?: boolean; 
  customStyle?: StyleProp<ViewStyle>;
}