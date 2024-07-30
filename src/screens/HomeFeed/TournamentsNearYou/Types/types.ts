interface ItemProps {
  title: string;
  startDate: string;
  endDate: string;
  address: string;
}
export interface ListItemProps {
  item: ItemProps;
}
export interface closeButtonProps {
  handleCloseTournaments: () => void;
}
