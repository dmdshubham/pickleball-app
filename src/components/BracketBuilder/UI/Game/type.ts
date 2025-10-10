import { TabId } from '@screens/BracketBuilder/types';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';

export interface GameAcceptButtonProps {
  onBackPress: () => void;
  handleInviteFriend: () => void;
  acceptButtonStyle?: StyleProp<ViewStyle>;
  acceptButtonTitleStyle?: StyleProp<TextStyle>;
  cancelButtonStyle?: StyleProp<ViewStyle>;
  cancelButtonTitleStyle?: StyleProp<TextStyle>;
  customStyle?: StyleProp<ViewStyle>;
  acceptTitle?: string;
  cancelTitle?: string;
}
export interface GameNotAcceptedButtonProps {
  handlePressAccept: () => void;
  handlePressDecline: () => void;
  onBackPress?: () => void;
  isBackBtn?: boolean;
  customStyle?: StyleProp<ViewStyle>;
}
export interface TabItem {
  label: string;
  count?: number;
}
export interface TabMeasurement {
  width: number;
  x: number;
}
export interface ScrollableTabsProps {
  tabs: TabItem[];
  activeTab?: number;
  onTabChange?: (index: number) => void;
  tabStyle?: ViewStyle;
  activeTabStyle?: ViewStyle;
  tabTextStyle?: TextStyle;
  activeTabTextStyle?: TextStyle;
  indicatorStyle?: ViewStyle;
}
export interface Tab {
  id: string;
  label: string;
  icon?: JSX.Element;
  isActive?: boolean;
}
export interface HeaderProps {
  datetime: string;
  tabs: Tab[];
  onTabPress: (tabId: TabId) => void;
  activeTabId: string;
  containerStyle?: ViewProps['style'];
  onPressDate: () => void;
  disabled: boolean;
  onPressLeftArrow?: () => void;
  disabledRightArrow?: boolean;
  disabledLeftArrow?: boolean;
  onPressRightArrow?: () => void;
  onPressInvite?: () => void;
  gameFormatId?: number;
  isOptIn?: boolean;
  poolsCreated?: boolean;
  isOrganiser?: boolean;
  playerCount?: number;
  hideTabs?: boolean;
  isCountInDuprRatings?: boolean;
  isShowConnectPartner?: boolean;
  onPressConnectPartner: () => void;
}
