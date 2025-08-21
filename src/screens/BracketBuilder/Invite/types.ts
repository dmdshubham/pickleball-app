export interface TabBarProps {
  route: any;
  index: number;
  isFocused: boolean;
  onPress: () => void;
  label: string | undefined;
}
export interface UserTopTabProps {
  initialTab: string;
  userId?: string;
  gameId: string;
  gameDayId?: string;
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
  friendListInfo?: FriendListTypes;
  setIsSearchEnable: (isEnabled: boolean) => void;
  gameId?: string;
  gameDayId?: string;
  onScanQRCode?: (val: string) => void;
  setSelectedFriends: () => void;
  setSearchSelectedFriends: () => void;
}

export type FriendListTypes = FriendItem[] | FriendItem;

export interface FriendItem {
  uuid?: string | number;
  name: string;
  profileUrl?: string;
  inviteAccepted?: boolean;
  userId: string | number;
  profile_picture_url?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  phone_full?: string;
  email?: string;
  handle?: string | null;
  is_followed?: boolean;
  state_abbreviation: string;
  country_abbreviation: string;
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

export interface GameFormat {
  id: number;
  game_format: string;
}

export interface Group {
  id: number;
  created_by_uuid: string;
  group_name: string;
  group_description: string;
  skill_min_level: number;
  skill_max_level: number;
  is_private: boolean;
  joining_code: string;
  group_image: string;
  created_at: string;
  updated_at: string;
  game_formats: GameFormat[];
  locations?: string | null;
  channel_url: string;
}

export interface GroupsState {
  groups: Group[];
}

export interface ManualInviteGameModalProps {
  isSheetVisible: boolean;
  onCloseSheet: () => void;
  shareUrl: string;
}
export interface InviteProps {
  userId?: string;
  gameId?: string;
  gameDayId?: string;
  groupData?: Group[];
  tierId?: string;
  isChanged?: boolean;
  setIsChanged?: () => void;
  playerIdLoading?: boolean;
}
