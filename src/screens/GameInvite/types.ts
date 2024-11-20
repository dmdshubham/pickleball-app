export interface GroupProps {
  groupName: string;
  groupId: string;
}

export interface GroupGameInviteProps {
  onGroupSelect: (group: any) => void;
}

export interface FriendsGameInviteProps {
  onFriendSelect: (friend: any) => void;
  inviteLink?: string;
}

export interface GameInviteTypeProps {
  isGroupCreate?: boolean;
  onPressCancle?: () => void;
  onCreateGroup?:() => void;
  joiningCode?: string;
}
