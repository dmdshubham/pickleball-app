interface ItemProps {
    name: string;
}
export interface ListItemProps {
    item: ItemProps;
    screen?: string;
    handleSelectCourt: (arg0: object) => void,
    selectedCourts: Array<string>,
}
export interface CourtListingProps {
    handleClose: () => void;
    listData?: Array<object>,
    favcourts?: Array<object>,
    recentCourts?:  Array<object>,
    onSaveCourts?: () => void;
}
