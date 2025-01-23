export interface ProfileCircleHeaderProps {
    profileImages: string[];
    title: string;
    subTitle: string;
    isPopupHeader?: boolean;
    onClosePress?: () => void;
    onPressHeader?: () => void;
    countToShow?: number
  }