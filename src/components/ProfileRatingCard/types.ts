export interface UserDetailsProps {
  userId: number;
  ratings: string;
  profileImage?: string;
  userName?: string;
}

export interface SavedGameProps {
  userDetails: UserDetailsProps;
  showSelector?: boolean;
  isSelected?: boolean;
  isAlreadySelected?: boolean;
  onSelect?: () => void;
}
  