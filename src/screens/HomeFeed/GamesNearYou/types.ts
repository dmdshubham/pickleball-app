interface ItemProps {
  title: string;
  gamesCount: string;
  openPlayCount: string;
  distance: string;
}
export interface ListItemProps {
  item: ItemProps;
}
export interface closeButtonProps {
  handleClose: () => void;
}
