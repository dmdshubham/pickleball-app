export interface ItemProps {
  title: string;
  gamesCount: string;
  openPlayCount: string;
  distance: string;
  isFavorite?: boolean;
  games?: any[];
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
  onLocationPress: (item: courtGamesProps) => void;
}

export interface courtGamesProps{
  location: ItemProps,
  games: any[]
}