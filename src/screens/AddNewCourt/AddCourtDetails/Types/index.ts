export interface ItemProps {
    name: string;
    isChecked: boolean;
}

export interface ListItemProps {
    item: ItemProps;
    listData: Array<object>;
}
