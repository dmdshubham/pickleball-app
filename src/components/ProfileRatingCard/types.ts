import { ButtonRole } from '@constants/common';
import { TextStyle, ViewProps, ViewStyle } from 'react-native';

export interface UserDetailsProps {
  userId: string;
  ratings?: string;
  profileImage?: string;
  userName?: string;
}
export interface FriendListProps {
  userDetails: UserDetailsProps;
  showSelector?: boolean;
  isSelected?: boolean;
  isAlreadySelected?: boolean;
  onSelect?: (id: number | string) => void;
  canRemove?: boolean;
  removePlayer?: (uuid: string) => void;
  showRating?: boolean;
  profileImageStyle?: ViewStyle;
  style?: ViewStyle;
  nameTextStyle?: TextStyle;
  isContacts?: boolean;
  onSelectContact?: (val: UserDetailsProps) => void;
  buttonTitle: string;
  allowStatusChangeOption?: boolean;
  onPressButton?: () => void;
  showAcceptDeclineOption?: boolean;
  onPressAccept?: () => void;
  onPressDecline?: () => void;
  buttonIndicator?: boolean;
  partnerButtonIndicator?: boolean;
  acceptBtnIndicator?: boolean;
  deleteBtnIndicator?: boolean;
  ratingContainerStyle?: ViewProps['style'];
  partnerUserDetails?: {
    partnerRatings: string;
    partnerProfileImage: string;
    partnerUserName: string;
    partnerUserId: string;
  };
  showPartnerPair?: boolean;
  allowPartnerStatusChangeOption?: boolean;
  buttonRole?: ButtonRole;
  statusButtonColor?: string;
  onPressPartnerButton?: () => void;
  disabledPlayerProfile?: boolean;
}
