import { ReactNode } from 'react';

export interface DropdownItemProps {
  id?: string;
  label?: string;
  subtitle?: string;
  icon?: ReactNode;
}

export interface DropdownProps {
  items: DropdownItemProps[];
  selectedItem?: DropdownItemProps;
  onSelectItem?: (event: DropdownItemProps) => void;
  headerStyle?: object;
  itemContainer?: object;
  customCardTitleStyle?:object
  fromExploreFeed?:boolean
}
