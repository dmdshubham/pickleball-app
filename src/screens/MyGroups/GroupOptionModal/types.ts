export interface GroupOptionModalProps {
  isSheetVisible: boolean;
  setSheetVisible: (visible: boolean) => void;
  onPressDelete?: () => void;
  onPressEdit?: () => void;
}
