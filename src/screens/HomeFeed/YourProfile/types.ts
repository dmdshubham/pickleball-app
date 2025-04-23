import { ViewStyle } from 'react-native';

export interface YourProfileProps {
  handleBack: () => void;
}

export interface ValidationProps {
  nameVal: string;
  surNameVal: string;
  studentEmailVal: string;
  setNameError: (val: string) => void;
  setSurnameError: (val: string) => void;
  setStudentEmailError: (val: string) => void;
  updateUserDetails: () => void;
  middleName: string;
  setMiddleNameError: (val: string) => void;
  nicknameVal: string;
  address1: string;
  address2: string;
  city: string;
  zip: string;
  emailVal: string;
  setemailError: (val: string) => void;
  setNicknameError: (val: string) => void;
  setAddress1Error: (val: string) => void;
  setAddress2Error: (val: string) => void;
  setCityError: (val: string) => void;
  setZipError: (val: string) => void;
}
export interface PersonalDetailsProps {
  personalDetailsParams: PersonalDetailsParams;
}
export interface PersonalDetailsParams {
  nameVal: string;
  nameError: string;
  handleOnChange: (label: string, val: string) => void;
  surNameVal: string;
  surNameError: string;
  age: null | string;
  setAge: (val: string | null) => void;
  setDOB: (val: string | null) => void;
  date: string;
  month: string;
  year: string;
  isChecked: boolean;
  setIsChecked: (val: string) => void;
  nicknameError: string;
  aboutYourSelf: string;
  tellUsAboutYourSelf: string;
  bio: string;
  studentEmailError: string;
  nicknameVal: string;
  gender: string;
  setGender?: (val: String) => void;
}
export interface PlayerProfileProps {
  onChangeProfileData: (val: string) => void;
  location?: string;
  preSelectedLocation: object;
  playerProfileData: any;
}

export interface InputProps {
  value: string;
  onChangeText: (val: string) => void;
  placeholder: string;
  label: string;
  error: string;
  hasLink?: boolean;
  subLabel?: string;
  multiline?: boolean;
  style?: ViewStyle;
  inputStyle?: ViewStyle;
  placeholderTextColor?: string;
}
