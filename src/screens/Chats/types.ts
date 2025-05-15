import { SendbirdUser } from '@sendbird/uikit-utils';
export interface ChatHeaderProps {
  goBack: () => void;
}

export interface ChatUserListProps {
  user: SendbirdUser;
  onToggle?: () => void;
  selectedUser?: boolean;
}

export interface ContactsTypeProps {
  name: string;
  profileUrl: string;
  userId: string | number;
  inviteAccepted?: boolean;
}
export interface selectedContactTypeProps {
  userId: string | number;
  profileImage?: string;
  userName?: string;
}
