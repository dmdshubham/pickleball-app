export interface AlertModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  alertFor: string;
  unfollowUser: () => void;
}

export interface ProfileOptionModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  onPressShare: () => void;
  onPressUnfollow: () => void;
  onPressBlock: () => void;
  onPressReport: () => void;
}

export interface ReportUserModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  reportUser?: () => void;
}
