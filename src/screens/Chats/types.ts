import { SendbirdUser } from "@sendbird/uikit-utils";
export interface ChatHeaderProps {
  onPressFriends: () => void;
  onPressChat: () => void;
}

export interface ChatUserListProps {
  user: SendbirdUser;
  onToggle: () => void;
  selectedUser: boolean;
}
