export interface YourProfileProps {
  handleBack: () => void;
}

export interface ValidationProps {
  nameVal: string;
  surNameVal: string;
  nicknameVal: string;
  studentEmailVal: string;
  setNameError: (val: string) => void;
  setSurnameError: (val: string) => void;
  setNicknameError: (val: string) => void;
  setStudentEmailError: (val: string) => void;
  updateUserDetails: () => void;
}
