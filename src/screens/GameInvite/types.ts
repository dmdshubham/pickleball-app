export interface GroupProps {
  group_name?: string;
  id?: number;
  group_image?: string;
  total_members?: number | string;
}

export interface GroupGameInviteProps {
  onGroupSelect: (group: any) => void;
  userGroups: GroupProps[];
}

export interface InvitedMember {
  first_name: string;
  last_name: string;
  handle: string | null;
  is_admin: boolean;
  joined_at: string;
  member_id: string;
  profile_picture: string;
}
export interface FriendsGameInviteProps {
  onFriendSelect: (friend: any) => void;
  friendsList: any;
  inviteLink?: string;
  selectedFriendIds: string[];
  invitedMemberList: InvitedMember[];
}

export interface GameInviteTypeProps {
  isGroupCreate?: boolean;
  onPressCancle?: () => void;
  onCreateGroup?: () => void;
  joiningCode?: string;
  gameId: number;
  invitedMemberList: InvitedMember[];
}
