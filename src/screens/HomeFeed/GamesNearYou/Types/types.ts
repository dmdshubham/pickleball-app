interface ItemProps {
  title: string;
  gamesCount: string;
  openPlayCount: string;
  distance: string;
}
export interface ListItemProps {
  item: ItemProps;
  leftIcon?: any; 
}
export interface closeButtonProps {
  handleClose: () => void;
}
