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