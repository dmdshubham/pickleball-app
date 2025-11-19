import { BracketFormatEnum } from '@enums/ENUM';
import {
  GetPickupGameResponseTypes,
  UpdatedMatchesType,
  UserDataTypeProps,
} from '../../types/common';
import {
  FlatList,
  FlatListProps,
  StyleProp,
  TextProps,
  TextStyle,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { ReactNode } from 'react';

export interface CardData {
  title: string;
  description: string;
  CardIcon: React.ElementType;
}

export interface CardProps {
  data: CardData;
  handlePress: (val: string, id: number) => void;
  style?: ViewStyle;
}

export interface PickupCardItemProps {
  id: number;
  title: string;
  description: string;
}

export interface SwitchHeaderButtonProps {
  title: string;
  selected: boolean;
  count?: number;
  onPress: () => void;
  style?: ViewStyle;
  containerStyle?: ViewProps['style'];
}
export interface GameCardItemProps {
  gameTitle: string;
  players: number | string;
  gameLevel: string;
  age: string;
  date: string;
  location: string;
  onPressOptions: (val: string | number) => void;
  onPressGame: () => void;
  isOrganizer: boolean;
  formatIcon: ReactNode;
  isNeverRepeated: boolean;
  organizerName: string;
  is_Delete_enabled: boolean;
  isShowOptions?: boolean;
  gameStatus?: string;
  isPrivet?: boolean;
  selectedGameTab?: string;
}

export interface InviteGameCardProps {
  tournamentName: string;
  age: string;
  players: number | string;
  inviterName: string;
  inviterUserImg: string;
  date: string;
  location: string;
  invitedDate: string;
  acceptInvitedGame: () => void;
  declineInvitedGame: () => void;
  onPressInviteCard: () => void;
  ratingRange: string;
  formatIcon: ReactNode;
  isPrivet: boolean;
  inviteAcceptLoading?: boolean
}

export interface AbsoluteOptionsProps {
  isVisible: boolean;
  data: {
    title: string;
    icon: JSX.Element;
    value: string | number;
  }[];
  onClickMenuItem: (id: string | number) => void;
  style?: ViewStyle;
  listFooterComponent?: FlatListProps<FlatList>['ListFooterComponent'];
  showItemSeparator?: boolean;
}

export type CellRendererProps<ItemT> = {
  children: React.ReactNode;
  style: StyleProp<ViewStyle>;
  index: number;
  item: ItemT;
};

export interface Player {
  player: string;
}

export interface Score {
  team1: string;
  team2: string;
}

export interface ScoreCardProps {
  id: string;
  match: string;
  date: string;
  time: string;
  location: string;
  team1: Player[];
  team2: Player[];
  score: Score[];
  totalScore: Score;
}

export interface ToggleOptionsPropsType {
  title: string;
  onChangeToggle: (val: boolean) => void;
  isToggled: boolean;
}
export interface EditableRowPropTypes {
  label: string;
  value: string;
  iconComponent: JSX.Element;
  onPress: () => void;
}

export interface CourtPlayerType {
  id: string;
  name: string;
  court: string;
}

export interface CourtTeamType {
  court: string;
  teams: CourtTeamsType[];
}

export interface CourtTeamsType {
  id: string;
  teamNumber: number;
  players: CourtPlayerType[];
}

export type TabId =
  | 'players'
  | 'pools'
  | 'courts'
  | 'matches'
  | 'stats'
  | 'final'
  | 'invite';

export interface EditableScoreCardProp {
  style?: ViewStyle;
  addSecondPlayer?: () => void;
  addThirdPlayer?: () => void;
  addFourthPlayer?: () => void;
  onPressDelete?: () => void;
  gameType?: String;
  scoreError?: boolean;
  matchesScoreCard?: boolean;
  topLeftText?: string;
  onClickCancelGame?: () => void;
  onPressSubPlayer?: () => void;
  firstPlayerInfo?: MatchPlayerTypeProps;
  secondPlayerInfo?: MatchPlayerTypeProps;
  thirdPlayerInfo?: MatchPlayerTypeProps;
  fourthPlayerInfo?: MatchPlayerTypeProps;
  disabledPlayerButton?: boolean;
  scoreEditable?: boolean;
  scoreFormatId?: string;
  roundScores?: RoundScoresFormatProps;
  onPressScore?: () => void;
  disabledScoreClick?: boolean;
  isUpdateScore?: boolean;
  scoreListContentContainer?: FlatListProps<FlatList>['contentContainerStyle'];
  listStyle?: FlatListProps<FlatList>['style'];
  onScoreChange?: (val: { teamA: number; teamB: number }[]) => void;
  matchResults?: (val: { teamAWins: number; teamBWins: number }) => void;
  handleOnChangeScore?: (val: string | number) => void;
  isGameComplete?: boolean;
  isOrganizer?: boolean;
  isGameCancelled?: boolean;
  onPressUnCancel?: () => void;
  showScoreFormat?: boolean;
  showByePlayers?: boolean;
  byePlayersData?: {
    uuid: string;
    name: string;
    profile_image: string;
    serial_number: number;
  }[];
  teamOneScoreAutoFocus?: boolean;
  isMatchComplete?: boolean;
}

export interface RoundScoresFormatProps {
  team_one_game_1_score: number;
  team_one_game_2_score: number;
  team_one_game_3_score: number;
  team_one_game_4_score: number;
  team_one_game_5_score: number;
  team_two_game_1_score: number;
  team_two_game_2_score: number;
  team_two_game_3_score: number;
  team_two_game_4_score: number;
  team_two_game_5_score: number;
}

export interface MatchPlayerTypeProps {
  name: string;
  profile: string;
  country: string;
  uuid: string;
  match_uuid?: string | number;
}

export interface AddPlayerProps {
  onPress?: () => void;
  playerName?: string;
  playerProfileUrl?: string;
  addPlayerStyle?: ViewProps['style'];
  disabled?: boolean;
  confirmed?: string;
}

export interface ScoreInputTypeProps {
  roundType?: 'single' | 'multiple';
  totalRounds?: number;
  value: string;
  onChangeValue: (val: string) => void;
  isError?: boolean;
  maxScore?: number | string;
  maxLength?: number;
  editable?: boolean;
  onPressInput?: () => void;
  isGameCancelled?: boolean;
  selectTextOnFocus?: boolean;
  scoreAchieved?: boolean;
  autoFocus?: boolean;
}

export interface AlertModalDataTypes {
  filledButtonText: string;
  TransparentButtonText: string;
  alertTitle: string;
  hideTitleText: boolean;
  buttonDirection?: string;
}
export interface HeaderItem {
  id: string;
  court: string;
  type: 'header';
}
export interface PlayerItem {
  id: string;
  name: string;
  court: string;
  type: 'player';
}

export interface PlayerSearchModalProps {
  onPressNext?: () => void;
  onPressUser?: (val: FriendsDataPropType) => void;
  onPressArrowLeft: () => void;
  isVisible: boolean;
  selectedUser?: FriendsDataPropType[];
  isMultiSelect?: boolean;
  subPlayerDetails?: MatchPlayerTypeProps;
  onPressBlankSubstitution?: () => void;
  setSearchSelectedFriends?: () => void;
  selectedFriends?: [];
  isShowAddButton?: boolean;
  onPressAdd?: (val: FriendsDataPropType) => void;
  addedPlayers?: string[];
  isShowUnnamedSub?: boolean;
}
export interface FriendsDataPropType {
  uuid: string;
  email: string;
  first_name: string;
  last_name: string;
  handle: string | null;
  profile_image: string;
  phone: string;
  phone_full: string;
  is_followed: boolean;
  state_abbreviation: string;
  country_abbreviation: string;
  rating_doubles: number;
  rating_singles: number;
  rating_skinny_singles: number;
  city: string;
  name_suffix: string;
  is_invited: boolean;
}

export interface swapPlayersData {
  uuid: string | null;
  name: string;
  profile: string | null;
  fixed: boolean;
}

export interface PlayerStatusBadgeProps {
  profileUrl: string;
  title: string;
  subTitle: string;
  onPress?: () => void;
  disabledTextButton?: boolean;
  buttonTitle?: string;
  backgroundColor?: string;
  style?: ViewProps['style'];
  onPressPlayer?: () => void;
  isTouchable?: boolean;
  isBlankSubstitution?: boolean;
  ratings?: string;
  playerInfoStyle?: ViewProps['style'];
  playerRowContainer?: ViewProps['style'];
  isSelected?: boolean;
  buttonColor?: string;
  address?: string;
}
export interface GamesCreatedProps {
  isGameAccepted: boolean;
  gameId?: string;
  isOrganizer?: boolean;
  gameDayId?: string;
  gameDayData?: {
    UUID: string;
    PickupGameUUID: string;
    StartTime: string;
    Status: string;
    player_count: number;
    PoolMaxCourt: number;
    PoolSize: string;
    is_waiting: boolean;
    user_status: string;
  };
  isInviteEnable?: boolean;
  isPrivateGame?: boolean;
  isRepeated?: boolean;
  playerPlayingCount?: (val: number) => void;
}

export interface PickupCreatedGamesParams {
  isGameAccepted?: boolean;
  isOrganiser?: boolean;
  format?: BracketFormatEnum;
  gameId?: string;
  gameDayId?: string;
  gameFormatId?: string | number;
  gameName?: string;
  routeFrom?: string;
  matchesActiveTab?: string | number;
}

export interface SubPlayerModalProps {
  isVisible: boolean;
  onRequestClose: () => void;
  data?: {
    match_uuid: string;
    playersList: MatchPlayerTypeProps[];
  };
  onPressItem: (val: MatchPlayerTypeProps) => void;
  selectedPlayer?: MatchPlayerTypeProps;
}

export interface SubPlayerItemProps {
  item: MatchPlayerTypeProps;
  index: number;
}

export interface PickupGameFormatListProps {
  description: string;
  id: string | number;
  title: string;
  created_at?: string;
  updated_at?: string;
}

interface GameInvitationResponse {
  count: number;
  label: string;
  list: any[];
}
export interface UpdatedGameInvitations {
  gameId: number | null;
  response: {
    invited: GameInvitationResponse;
    not_playing: GameInvitationResponse;
    playing: GameInvitationResponse;
    waitlisted: GameInvitationResponse;
    no_reply: GameInvitationResponse;
  };
}
export interface Members {
  email: string;
  first_name: string;
  handle: string;
  last_name: string;
  profile_image: string;
  status: string;
  uuid: string;
}
export interface BracketCourtTypeProps {
  city?: string;
  court_id?: string;
  court_name?: string;
  flags?: string[];
  full_address?: string;
  is_favorite?: boolean;
  latitude?: number;
  location_id?: number;
  longitude?: number;
  state?: string;
  total_courts?: number;
  zipcode?: string;
}

export const statKeys = [
  'stat1',
  'stat2',
  'stat3',
  'stat4',
  'stat5',
  'stat6',
  'stat7',
] as const;

export interface PlayerData {
  id: string;
  uuid: string;
  uuid2: string;
  playerName1: string;
  playerName2: string;
  playerProfile1: string;
  playerProfile2: string;
  playerName: string;
  playerProfile: string;
  stat1: number;
  stat2: number;
  stat3: number;
  stat4: number;
  stat5: number;
  stat6: number;
  stat7: number;
  viewable: boolean;
}
export interface LeaderBoardTableProps {
  data: PlayerData[];
  poolTitle?: string;
  isDoubleTables?: boolean;
  onPressColumnTitle?: (val: string) => void;
}

export interface CellTextComponentTypes {
  title: string;
  color?: string;
  style?: ViewProps['style'];
  titleStyle?: TextProps['style'];
  onLayout?: ViewProps['onLayout'];
  fontFamily?: TextStyle['fontFamily'];
  fontSize?: TextStyle['fontSize'];
  onPressColumnTitle?: () => void;
}
export interface LeaderBoardPlayerTypes {
  style?: ViewProps['style'];
  isDoubles?: boolean;
  partnerName?: string;
  partnerProfile?: string;
  serialNumber: string;
  playerName1: string;
  playerName2?: string;
  playerProfile1: string;
  playerProfile2?: string;
  hideProfile?: boolean;
  onClickPlayerOne: () => void;
  onClickPlayerTwo?: () => void;
}
export interface PickupGamesDataType {
  age_range_from: number;
  age_range_to: number;
  allow_players_to_invite_others: boolean;
  bracket_format_id: number;
  count_in_dupr_ratings: boolean;
  custom_number_of_days: number;
  date_time_end: string;
  date_time_start: string;
  end_repeated: string;
  end_repeated_time: string;
  format_id: number;
  gender: string;
  is_organizer: boolean;
  location_description: string;
  max_players: number;
  players_count: number;
  name: string;
  player_group_id: number;
  playoff_format: boolean;
  playoff_format_type: number;
  rating_range_from: number;
  rating_range_to: number;
  repeated: string;
  score_format_id: number;
  set_private: boolean;
  specify_how_many_per_group_move_on: number;
  stop_automation_prior_to_start: string;
  system_location_id: number;
  use_waiting_list: boolean;
  uuid: string;
  game_format_id: number;
  upcoming_game_days: {
    uuid: string;
    start_time: string;
    user_status: string;
  }[];
  past_game_days: {
    uuid: string;
    start_time: string;
    user_status: string;
  }[];
  category_id: number;
}

export interface MyPickupGamesResponseType {
  data: Array<PickupGamesDataType>;
  total_count: number;
  total_pages: number;
}

export interface RenderLeaderBoardItemProps {
  item: PlayerData;
  index: number;
}

export interface BracketPoolsParams {
  gameId?: string;
  gameDayId?: string;
  gameFormatId?: string | number;
  currentGameDayInfo?: {
    uuid: string;
    start_time: string;
    user_status: string;
    status: string;
  };
  setGameDayData?: (val: GameDayTypeProps) => void;
  gameFormatTypeId: number | undefined;
}
export interface BracketLeaderBoardParams {
  gameDayId?: string;
  isOrganizer?: boolean;
  gameId?: string;
  setActiveTabId: React.Dispatch<React.SetStateAction<TabId>>;
}
export interface MatchesListProps {
  gameDayId?: string;
  isOrganizer: boolean;
  pickupGameInfo?: GetPickupGameResponseTypes | null;
  currentGameDayInfo?: {
    uuid: string;
    start_time: string;
    user_status: string;
    status: string;
  };
  gameId?: string;
  setActiveTabId: React.Dispatch<React.SetStateAction<TabId>>;
  setGameDayData?: (val: GameDayTypeProps) => void;
}
export interface SwitchTabPropsTypes {
  tabItem: {
    pool_id: string;
    team_size: number;
  };
  idx: number;
  isLoading?: boolean;
}
export interface InvitationComponentTypeProps {
  onPressAccept: () => void;
  onPressDecline: () => void;
}

export interface UserStatusComponentTypeProps {
  onPressUpdate: () => void;
  userData: UserDataTypeProps | null;
  userStatus?: string;
  style?: ViewProps['style'];
  isShowUpdateButton?: boolean;
}

export interface GameDayTypeProps {
  UUID: string;
  PickupGameUUID: string;
  StartTime: string;
  Status: string;
  PoolMaxCourt: number;
  PoolSize: string;
  player_count: number;
  user_status: string;
  is_waiting: boolean;
  BracketFormatID: number;
  FormatID: number;
  ScoreFormatID: number;
  PlayoffFormat: boolean;
  AllowPlayersToInviteOthers: boolean;
  CountInDuprRatings: boolean;
  SpecifyHowManyPerGroupMoveOn: null;
  GameFormatId: number;
  is_game_day_invite: boolean;
  allow_players_to_enter_score: boolean;
  stop_recurring: boolean
}

export interface InviteAcceptResponseTypes {
  status: string;
  repeated: string;
  next_game_day: {
    UUID: string;
    PickupGameUUID: string;
    StartTime: string;
    Status: string;
    PoolMaxCourt: number;
    PoolSize: string;
    player_count: number;
    user_status: string;
    is_waiting: boolean;
  };
  max_player: number;
  first_name: string;
  last_name: string;
}

export type courtTabId = 'details' | 'schedule' | 'chat';

export interface CloneApiParamsProps {
  recording_game_uuid: '';
  team_one_player_one_uuid?: '';
  team_one_player_two_uuid?: '';
  team_two_player_one_uuid?: '';
  team_two_player_two_uuid?: '';
}

export interface RecordGameMatchUpdateScoreParams {
  uuid: string;
  team_one_game_one_score?: number;
  team_one_game_two_score?: number;
  team_one_game_three_score?: number;
  team_one_game_four_score?: number;
  team_one_game_five_score?: number;
  team_two_game_one_score?: number;
  team_two_game_two_score?: number;
  team_two_game_three_score?: number;
  team_two_game_four_score?: number;
  team_two_game_five_score?: number;
}

export interface AddTimeInviteProps {
  tier_id: Number;
  invitation_window: Number;
}

export interface OrganizeSettingData {
  uuid: string;
  pickup_game_uuid: string;
  bracket_format_id: number;
  game_format_id: number;
  format_id: number;
  score_format_id: number;
  playoff_format: boolean;
  allow_players_to_invite_others: boolean;
  count_in_dupr_ratings: boolean;
}
