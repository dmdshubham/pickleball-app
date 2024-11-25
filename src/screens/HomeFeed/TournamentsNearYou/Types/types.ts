interface ItemProps {
  title: string;
  startDate: string;
  endDate: string;
  address: string;
  logo?: string;
  detailUrl: string;
}
export interface ListItemProps {
  item: ItemProps;
  onRegiterPress: (detailUrl: string, title: string) => void
}
export interface closeButtonProps {
  handleCloseTournaments: () => void;
  showSignupModal: () => void;
}
