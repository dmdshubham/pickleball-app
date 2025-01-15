export interface GroupProps {
  group_name: string;
  id: number;
  group_image: string;
}

export interface GroupGameInviteProps {
  onGroupSelect: (group: any) => void;
  userGroups: GroupProps[];
}

export interface FriendsGameInviteProps {
  onFriendSelect: (friend: any) => void;
  friendsList: any;
  inviteLink?: string;
}

export interface GameInviteTypeProps {
  isGroupCreate?: boolean;
  onPressCancle?: () => void;
  onCreateGroup?:() => void;
  joiningCode?: string;
  gameId: number;
}
