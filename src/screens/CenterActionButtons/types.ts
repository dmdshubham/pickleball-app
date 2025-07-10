export interface ActionButtonPros {
  buttonText: string;
  buttonIcon: React.ReactNode;
  onButtonPress: () => void;
}

export interface ActionButtonSheetProps {
  hideCenterActionButtons: () => void;
  showSignupModal: () => void;
  onPressClose: () => void;
}
