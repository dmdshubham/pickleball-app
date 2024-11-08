export interface ItemProps {
  title: string;
  startDate: string;
  endDate: string;
  address: string;
}

export interface ListItemProps {
  item: ItemProps;
}

export interface PpaTournamentProps {
  showSignupModal: () => void;
}
