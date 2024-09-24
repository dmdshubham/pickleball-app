export interface ItemProps {
    name: string;
    isChecked: boolean;
}

export interface ListItemProps {
    item: ItemProps;
    title: string;
    onSelectionChange: () => void
}

export interface courtAmenitiesListProps {
    courtAmenitiesList: Array<ItemProps>;
}
