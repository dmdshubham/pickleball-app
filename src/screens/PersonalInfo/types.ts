export interface AddInfoProps {
  nameVal: string;
  surNameVal: string;
  phoneNumberVal: string;
  countryCode: string;
  setName: (name: string) => void;
  setSurname: (surName: string) => void;
  setPhoneNumber: (val: string) => void;
  phoneNumberError: string;
  onPressCode: () => void;
  isShowModal: boolean;
  maxPhoneNumberLength?: number;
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
  fromOnboarding?: boolean;
  handleRemoveProfilePic?: () => void;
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
  setIsChecked: (val: boolean) => void;
  error?: string;
  isCheckVisible?: boolean;
}

export interface UpdateDetailProps {
  setName: (text: string | number) => void;
  setSurname: (text: string | number) => void;
  setNickname?: (text: string | number) => void;
  setDOB: (text: string | number) => void;
  setDate: (date: string | number) => void;
  setMonth: (date: string | number) => void;
  setYear: (date: string | number) => void;
  userData: UserDataProps;
  setIsChecked: (val: boolean) => void;
  setGender?: (val: string) => void;
  setAboutYourSelf?: (val: string) => void;
  setProfilePic?: (val: string) => void;
  setStates?: (val: string) => void;
}

export interface UserDataProps {
  first_name: string;
  last_name: string;
  dob: string;
  handle: string;
  gender: string;
  bio: string;
  profile_image: string;
  display_age_consent: boolean;
}

export interface UseHandleSignupProps {
  email: string;
  firstName: string;
  surName: string;
  changePassword?: boolean;
  isResend?: boolean;
  resendPassword?: string;
  secret?: string;
}

export interface EnterCodeProps {
  onPressContinue: () => void;
  onPressback: () => void;
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
  resendOtp: () => void;
  restartTimer?: boolean;
}
export interface StepOneProfileParams {
  first_name: string;
  last_name: string;
  profile_step?: number;
}

export interface ConfirmOtpParamsTypes {
  phone: string;
  calling_code: string;
  code: string;
  phone_country_id: number;
}

export interface UpdateUserDetailsApiPropType {
  first_name?: string;
  last_name?: string;
  dob?: string;
  profile_step?: number;
  display_age_consent?: boolean;
  gender?: string;
  bio?: string;
  willing_to_travel_miles?: number;
}

export interface EditRemoveProfilePicTypes {
  modalVisible: boolean;
  handleClose: () => void;
  handleOpenGallery: () => void;
  handleOpenCamera: () => void;
  removeProfile: () => void;
}
