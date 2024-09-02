export interface RootStackParamList {
  SignupAccountExist: { email: string };
  SignupPassword: undefined;
  SingupSuccess: undefined;
}

export interface NavigationProps {
  navigation: { navigate: (screen: string) => void };
}
