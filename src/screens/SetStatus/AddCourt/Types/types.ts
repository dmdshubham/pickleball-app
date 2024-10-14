interface ItemProps {
    name: string;
}
export interface ListItemProps {
    item: ItemProps;
    screen: string;
}
export interface CourtListingProps {
    handleClose: () => void;
    listData: Array<object>,
    favcourts: Array<object>,
}
