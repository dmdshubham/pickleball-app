export interface ChatHeaderProps {
  onPressFriends: () => void;
  onPressChat: () => void;
}

export interface ChatUserListProps {
  user: any;
  onToggle: () => void;
  selectedUser: boolean;
}
