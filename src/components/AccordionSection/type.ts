export interface CheckboxItemProps {
  item: {
    id: string;
    name: string;
  };
  onToggle: (id: string) => void;
  isChecked: boolean;
  isMultiSelect: boolean;
  activeIconColor?: string;
  inactiveIconColor?: string;
}

export interface AccordionSectionProps {
  title: string;
  items: Array<{
    id?: string;
    name?: string;
  }>;
  onToggleItem?: (itemId: string, isChecked: boolean) => void;
  initialExpanded?: boolean;
  initialCheckedItems?: Record<string, boolean>;
  selectedValues?: () => void;
  isMultiSelect?:boolean;
  isAlwaysExpanded?: boolean;
  children?: React.ReactNode;
}

export interface CheckedItemsState {
  [key: string]: boolean;
}