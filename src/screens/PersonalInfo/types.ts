export interface AddInfoProps {
  nameVal: string;
  surNameVal: string;
  nicknameVal: string;
  setName: (name: string) => void;
  setSurname: (surName: string) => void;
  setNickname: (nickName: string) => void;
}

export interface AddProfilePicProps {
  modalVisible: boolean;
  profilePic: string;
  setProfilePic: (profilePic: string) => void;
  setModalVisible: (visible: boolean) => void;
  handleEdit: () => void;
  isFromYourProfile?: boolean;
  profileViewStyle?: Object;
  profileEditStyle?: Object;
  imageStyle?: Object;
}

export interface AddBirthdayProps {
  fromYourProfile?: boolean;
  age: string;
  setAge: (age: React.SetStateAction<null>) => void;
}
