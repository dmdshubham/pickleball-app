export interface AddCourtPicProps {
    modalVisible: boolean;
    courtPic: string;
    setCourtPic: (profilePic: string) => void;
    setModalVisible: (visible: boolean) => void;
    handleEdit: () =>void;
}

export interface ItemProps {
    name: string;
    isChecked: boolean;
}

export interface ListItemProps {
    item: ItemProps;
    listData: Array<object>;
}
