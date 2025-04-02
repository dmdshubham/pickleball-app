export interface TabHeaderPorps {
  selectedTitle?: string;
  tabHeaders?: string[];
  tabSelectedItem?: (selectedTitle: string) => void;
  screenName?: string;
  isDualButtonLayout?: boolean;
  fromSetStatus?: boolean;
  style?: Object;
  containerStyle?: any
}
