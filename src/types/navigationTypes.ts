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
    isSingleRound?: boolean;
    gameType?: string;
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
    routeFrom: string;
  };
  PlayerList: {
    statusInfo: {
      count: number;
      list: {
        email: string;
        first_name: string;
        handle: string | null;
        last_name: string;
        profile_image: string;
        status: string;
        uuid: string;
      }[];
      status: string;
    };
    gameDayDate: string;
    gameId: string;
    gameDayId: string;
    isWaiting: boolean;
    isOrganizer: boolean;
    isGameDayComplete?: boolean;
    hideStatusButton?: boolean
  };
};

export interface NavigationProps {
  navigation: { navigate: (screen: string) => void };
}
