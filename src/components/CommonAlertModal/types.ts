import { TextProps, ViewProps } from 'react-native';
import { ToastMessage } from '../../types/common';
import { ReactNode } from 'react';

export interface CommonAlertModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  content: string;
  showBlurBackground?: boolean;
  buttonDirection?: string;
  onPressFilledButton?: () => void;
  onPressTransparentButton?: () => void;
  filledButtonTitle?: string;
  transparentButtonTitle?: string;
  hideTextContent?: boolean;
  children?: ReactNode;
  hideTransparentButton?: boolean;
  onToastHide?: () => void;
  isShowToast?: boolean;
  toastMessage?: ToastMessage;
  contentStyle?: TextProps['style'];
  modalContainerStyle?: ViewProps['style'];
  buttonContainerStyle?: ViewProps['style'];
  blurBackgroundColor?: string;
  filledButtonStyle?: ViewProps['style'];
  hideFilledButton?: boolean;
  transparentButtonStyle?: ViewProps['style'];
  transparentButtonTitleStyle?: TextProps['style'];
  disableOutsideClick?: boolean;
  isCloseButton?: boolean;
  buttonTitleStyle?: TextProps['style'];
  isInvitePlayer?: boolean;
}
