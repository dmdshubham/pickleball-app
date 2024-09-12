export interface ItemProps {
  title: string;
  gamesCount: string;
  openPlayCount: string;
  distance: string;
}
export interface LocationListItemProps {
  item: ItemProps;
  leftIcon?: any; 
  isPopupHeader?: boolean
  onCardPress?: () => void;
  onClosePress?: () => void;
  
}
export interface closeButtonProps {
  handleClose: () => void;
}
