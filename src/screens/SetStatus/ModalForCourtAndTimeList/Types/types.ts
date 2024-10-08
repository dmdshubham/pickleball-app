interface ItemProps {
    name: string;
}
export interface ListItemProps {
    item: ItemProps;
    screen: string;
    type?: string;
}
export interface CourtAndTimeListProps {
    handleClose: () => void;
    handleEdit: () => void;
    heading: string,
    listData: Array<object>,
    type?: string,
}
