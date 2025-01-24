
export interface TabBarProps {
  route: any;
  index: number;
  isFocused: boolean;
  onPress: () => void;
  label: string | undefined;
}
export interface UserTopTabProps {
  initialTab: string;
  userId: string;
  setIsSearchEnable: () => void;
  friendListInfo?:[]
  gameId:string
  setSelectedFriends: () => void;
}
export interface Friend {
  uuid: string;
  email: string;
  first_name: string;
  last_name: string;
  handle: string | null;
  profile_image: string | null;
  phone: string;
  phone_full: string;
  is_followed: boolean;
}
export interface RenderFriendsProps {
  item: Friend;
}

export interface FriendsGameInviteProps {
  friendListInfo?: FriendListTypes
  setIsSearchEnable: (isEnabled: boolean) => void;
  setSelectedFriends: () => void;
  gameId?:string
}

export type FriendListTypes =
  | FriendItem[] 
  | FriendItem;  

export interface FriendItem {
  uuid?: string | number  ;
  name: string;
  profileUrl?: string;
  inviteAccepted?: boolean;
  userId: string | number;
  profile_image?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  phone_full?: string;
  email?: string;
  handle?: string | null;
  is_followed?: boolean;
}
export interface RouteParams {
  inviteMemberList?: FriendListTypes[];
}

export interface invitedList {
  uuid?: string | number;
  name?: string;
  profileUrl?: string;
  first_name?: string;
  last_name?: string;
}
