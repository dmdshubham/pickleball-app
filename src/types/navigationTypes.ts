import { FriendListTypes } from './common';
export type RootStackParamList = {
  SignupAccountExist: { email: string };
  SignupPassword: undefined;
  SingupSuccess: undefined;
  InviteFriendSuccess: {
    inviteContactList: FriendListTypes[];
  };
};

export interface NavigationProps {
  navigation: { navigate: (screen: string) => void };
}
