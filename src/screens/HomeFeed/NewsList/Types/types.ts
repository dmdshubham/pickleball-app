interface ItemProps {
  title: string;
  date: string;
  time: string;  // minutes of read
  image?: string
}
export interface ListItemProps {
  item: ItemProps;
  onNewsPress: () => void;
}
