import { VoidFunctionComponent } from 'react';

export interface GroupProps {
  groupName: string;
  groupId: string;
}

export interface GroupGameInviteProps {
  onGroupSelect: (group: any) => void;
}

export interface FriendsGameInviteProps {
  onFriendSelect: (friend: any) => void;
}

export interface GameInviteTypeProps {
  isGroupCreate?: boolean;
  onPressCancle?: () => void;
  onCreateGroup?:() => void
}
