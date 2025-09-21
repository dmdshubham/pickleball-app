import { ViewStyle } from 'react-native';

export interface YourProfileProps {
  handleBack: () => void;
}

export interface ValidationProps {
  emailVal: string;
  setEmailError: (val: string) => void;
  firstNameVal: string;
  setFirstNameError: (val: string) => void;
  lastNameVal: string;
  setLastNameError: (val: string) => void;
  phoneVal: string;
  setPhoneError: (val: string) => void;
  genderVal: string;
  setGenderError: (val: string) => void;
  birthdateVal: string;
  setBirthdateError: (val: string) => void;
  timezoneVal: string;
  setTimezoneError: (val: string) => void;
  countyVal: string;
  setCountyError: (val: string) => void;
  stateVal: string;
  setStateError: (val: string) => void;
  zipVal: string;
  setZipError: (val: string) => void;
  selfRatingVal: string;
  setselfRatingError: (val: string) => void;
  updateUserDetails: () => void;
  address1: string;
  setAddress1Error: (text: string) => void;
  age: string;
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
