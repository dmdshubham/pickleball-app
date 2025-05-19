export interface ImagePickerProps {
    modalVisible: boolean;
    handleClose: () => void;
    setProfilePic: (image: string) => void;
    profilePic: string;
    setModalVisible: (visible: boolean) => void;
    setModalVisibleImgSaved?: (visible: boolean) => void;
    hitUpdateProfileImageApi: (path: string) => void;
    type?: string;
    canRemovePicture?: boolean;
    removeProfile?: () => void;
}
