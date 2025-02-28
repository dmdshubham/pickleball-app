export interface ConfirmationAlertProps {
    heading: string;
    message: string;
    footerText?: string;
    links?: { text: string; onPress: () => void }[];
    cancelText: string;
    continueText: string;
    onHandleCancel: () => void;
    onHandleContinue: () => void;
  }
