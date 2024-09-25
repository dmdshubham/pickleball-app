export interface AddInfoProps {
  nameVal: string;
  surNameVal: string;
  nicknameVal: string;
  setName: (name: string) => void;
  setSurname: (surName: string) => void;
  setNickname: (nickName: string) => void;
  nickNameError: string;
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
  setDOB?: (dob: string) => void;
  date: string;
  month: string;
  year: string;
  isChecked: boolean;
  setIsChecked: () => void;
}

export interface UpdateDetailProps {
  setName: (text: string | number) => void;
  setSurname: (text: string | number) => void;
  setNickname: (text: string | number) => void;
  setDOB: (text: string | number) => void;
  setDate: (date: string | number) => void;
  setMonth: (date: string | number) => void;
  setYear: (date: string | number) => void;
  userData: UserDateProps;
}

export interface UserDateProps {
  first_name: string;
  last_name: string;
  dob: string;
  handle: string;
}

export interface UseHandleSignupProps {
  email: string;
  firstName: string;
  surName: string;
  changePassword?: boolean;
}
