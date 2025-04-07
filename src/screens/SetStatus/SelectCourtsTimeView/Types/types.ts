interface ItemProps {
  name: string;
  isChecked: boolean;
}

export interface ListItemProps {
  item: ItemProps;
  index: number;
}

export interface SelectCourtsTimeProps {
  listData: object;
  heading: string;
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
  onSelectTimes?: () => void;
  onSelectCourts?: () => void;
  onSave?: void;
  setVisibility?: () => void;
  visibility?: boolean;
}

export interface TimeSlot {
  dow: string;
  id: number;
  time_from: string;
  time_to: string;
}

export interface Court {
  court_id: number;
  court_name: string;
  location_id: number;
}
