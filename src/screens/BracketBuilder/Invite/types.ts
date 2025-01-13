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
