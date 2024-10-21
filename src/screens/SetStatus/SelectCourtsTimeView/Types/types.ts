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
  viewButtonClick: () => void;
  radioButtonClick: () => void;
  isToggle: boolean;
  type?: string;
  onTimeSelect: () => void;
  onSelectCourts: () => void;
}

export interface SetStatusCallbackProps {
  onTimeSelect?: () => void;
  onSelectCourts?: () => void;
  onSaveCourts?:() => void;
}
