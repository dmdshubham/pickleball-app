interface ItemProps {
  title: string;
  startDate: string;
  endDate: string;
  address: string;
}
export interface ListItemProps {
  item: ItemProps;
  onRegiterPress: (item: ItemProps) => void
}
export interface closeButtonProps {
  handleCloseTournaments: () => void;
}
