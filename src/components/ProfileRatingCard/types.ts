export interface UserDetailsProps {
  userId: number;
  ratings: string;
  profileImage?: string;
  userName?: string;
}

export interface FriendListProps {
  userDetails: UserDetailsProps;
  showSelector?: boolean;
  isSelected?: boolean;
  isAlreadySelected?: boolean;
  onSelect?: (id: number) => void;
  canRemove?: boolean;
  removePlayer?: () => void
}
  