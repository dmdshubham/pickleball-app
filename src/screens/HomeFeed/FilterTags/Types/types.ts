export interface ItemProps {
  title: string;
  isSelected: boolean;
}
export interface ListItemProps {
  item: ItemProps;
  setListData: () => void;
  index: number;
  data: Array<object>;
}
