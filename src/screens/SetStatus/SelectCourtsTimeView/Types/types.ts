interface ItemProps {
  name: string,
  isChecked: boolean
}

export interface ListItemProps {
  item: ItemProps;
  index: number;
}

export interface SelectCourtsTimeProps {
  listData: object;
  heading: string
  plusButtonClick: () => void;
  toggleButtonClick: () => void;
  ViewButtonClick: () => void;
  radioButtonClick: () => void;
}