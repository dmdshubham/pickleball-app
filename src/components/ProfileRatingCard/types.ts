export interface SavedGameProps {
  ratings: string;
  profileImage?: string;
  userName?: string;
  showSelector?: boolean;
  isSelected?: boolean;
  isAlreadySelected?: boolean;
  onSelect?: () => void;
}
  