export interface DropdownItemProps {
  id?: string;
  label?: string;
  subtitle?: string;
}

export interface DropdownProps {
  items: DropdownItemProps[];
  selectedItem?: DropdownItemProps;
  onSelectItem?: (event: DropdownItemProps) => void;
  headerStyle?: object;
  itemContainer?: object;
}
