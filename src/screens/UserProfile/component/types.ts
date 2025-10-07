import { TextStyle, ViewStyle } from 'react-native';
import {
  ManualInviteApiProps,
  UserDataProps,
  UserPaddleDataProps,
} from '../types';

export interface AlertModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  alertFor: string;
  followUser?: () => void;
  unfollowUser?: () => void;
  blockUser: () => void;
  title?: string;
  subTitle?: string;
  titleStyle?: TextStyle;
  subTitleStyle?: TextStyle;
  isCancel?: boolean;
  btnTitle?: string;
  btnStyle?: ViewStyle;
  onPressBtn?: () => void;
  isPrimaryBtn?: boolean;
}

export interface ShareModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  title: string;
  link: string;
  shareMessage?: string;
  onCloseShare?: () => void;
}

export interface ProfileOptionModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  onPressShare?: () => void;
  onPressUnfollow?: () => void;
  onPressBlock?: () => void;
  onPressReport?: () => void;
  onPressBlockedAccount?: () => void;
  onPressMute?: () => void;
  is_followed?: boolean;
  isMyAccount?: boolean;
  isBlocked?: boolean;
  isMute?: boolean;
}

export interface ReportUserModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  reportUser?: (groupDescription: string) => void;
}

export interface ManualInviteModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  manualInvite: (params: ManualInviteApiProps) => void;
}

export interface FollowCountsViewProps {
  data: UserDataProps;
  onClickDetail: (val: string) => void;
}

export interface UserPaddleListProps {
  paddleData: UserPaddleDataProps | undefined;
  onPressPaddle: any;
}

export interface FollowingListItemProps {
  contact: FollowingUserType;
  onFollow: () => void;
  onPressUser: () => void;
}

export interface BlockedItemProps {
  contact: FollowingUserType;
  onBlock: () => void;
  onPressUser: () => void;
}

export interface FollowingUserType {
  uuid: string;
  email: string;
  profile_image: string;
  phone_full: string;
  id: string;
  first_name: string;
  last_name: string;
  image?: string;
  is_followed?: boolean;
}

export interface FullImageProps {
  visible: boolean;
  onClose: () => void;
  imageUri: string;
}
