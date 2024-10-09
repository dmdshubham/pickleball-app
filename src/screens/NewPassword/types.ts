export interface HandleResetPasswordProps {
  newPassword: string;
  confirmPassword: string;
  setNewPasswordError: (newPassword: string) => void;
  setConfirmPasswordError: (newPassword: string) => void;
}
