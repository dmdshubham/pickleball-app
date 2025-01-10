import { FriendListTypes } from './common';
export type RootStackParamList = {
  SignupAccountExist: { email: string };
  SignupPassword: undefined;
  SingupSuccess: undefined;
  InviteFriendSuccess: {
    inviteContactList: FriendListTypes[];
  };
  PersonalInfo: { navigateToStep: number };
  ChangePhoneNumber: {
    title: string;
  };
  CreateAndPlay: {
    titleName: string;
  };
  RecordGame: {
    titleName: string;
  };
  RecordYourGame:{
    recordGameType:string
  }
};

export interface NavigationProps {
  navigation: { navigate: (screen: string) => void };
}
