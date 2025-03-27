export interface CheckboxItemProps {
  item: {
    id: string;
    name: string;
  };
  onToggle: (id: string) => void;
  isChecked: boolean;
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
}

export interface CheckedItemsState {
  [key: string]: boolean;
}