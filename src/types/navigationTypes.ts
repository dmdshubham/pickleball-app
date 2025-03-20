import {
  FriendListTypes,
  GetPickupGameResponseTypes,
  UpdatedMatchesType,
} from './common';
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
  RecordYourGame: {
    recordGameType: string;
  };
  GameDetails: {
    gameId: string;
    isOrganizer: boolean;
    gameDayId: string;
    routeFrom: string;
  };
  UpdateGameScore: {
    matchInfo: UpdatedMatchesType;
    pickupGameDetails?: GetPickupGameResponseTypes | null;
    currentTabIndex?: number;
  };
  SelectFormat: {
    pickupGameOption: string;
    listFormatData: any;
  };
  GameDayDetails: {
    gameDaysList: {
      uuid: string;
      start_time: string;
      status: string;
      user_status: string;
    }[];
    gameName: string;
    gameId: string;
    isOrganizer: string;
    gameFormatId: string;
  };
};

export interface NavigationProps {
  navigation: { navigate: (screen: string) => void };
}
