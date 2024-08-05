export interface ItemProps {
    name: string,
    isChecked: boolean
}
export interface ListItemProps {
  item: ItemProps;
  index: number;
}
