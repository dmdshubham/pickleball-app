export const ProgressModes = Object.freeze({
  STEPPER: 'STEPPER',
  PROGRESSBAR: 'PROGRESSBAR',
});

export const PasswordStrength = Object.freeze({
  WEAK: 'WEAK',
  MODERATE: 'MODERATE',
  STRONG: 'STRONG',
});

export const Themes = Object.freeze({
  DARK: 'dark',
  LIGHT: 'light',
  SYSTEM: 'system',
});

export const STORAGE_KEYS = Object.freeze({
  IS_AUTOMATIC: 'IS_AUTOMATIC',
  IS_DARK: 'IS_DARK',
});

export const MapType = Object.freeze({
  HYBRID: 'hybrid',
  STANDARD: 'standard',
});

export const SliderValues = {
  MIN: 20,
  MAX: 200,
  DEFAULT: 40,
  PAYWALL_VALUE: 80,
  STEP: 20,
};

export const AgeFilterValue = {
  MIN: 10,
  MIN_TO_SHOW: 17,
  MAX: 90,
  MAX_TO_SHOW: '90+',
  STEP: 10,
};

export const RatingsFilterValue = {
  MIN: 1,
  MAX: 8,
  STEP: 0.5,
};

export const LocationDeltas = {
  LATITUDE_DELTA: 1.15,
  LONGITUDE_DELTA: 1.25,
  MAX_LATITUDE_DELTA: 0.01,
  MAX_LONGITUDE_DELTA: 0.01,
};

export const ToggleButtons = Object.freeze({
  VIEW_MAP: 'View Map',
  VIEW_LIST: 'View List',
});

export enum TimeType {
  hours24 = 'hours24',
  hours12 = 'hours12',
  min = 'min',
  sec = 'sec',
  ampm = 'am/pm',
}

export enum Times {
  AM = 'AM',
  PM = 'PM',
  HOUR = 'hour',
  MINUTE = 'minute',
  SECOND = 'second',
  HOURS = 'hours',
  MINUTES = 'minutes',
  UTC = 'UTC',
}

export const Affirmatives = Object.freeze({
  YES: 'yes',
  NO: 'no',
});

export enum Status {
  OK = 'ok',
  SUCCESS = 'success',
  FULLFILLED = 'fulfilled',
  REJECTED = 'rejected',
  STATUS409 = 409,
  Status400 = '400',
}

export enum GameInfoType {
  SINGLES = 'Singles',
  DOUBLES = 'Doubles',
  OTHER = 'Other',
}

export enum AuthRoles {
  GUEST_USER = 'GuestUser',
  LOGGEDIN_USER = 'LoggedInUser',
  UNAUTH_USER = 'UnAuthUser',
  GUEST_TOKEN_USER = 'GuestTokenUser',
}

export enum AuthStatus {
  LOGOUT = 'Logout',
  LOGIN = 'Login',
}

export enum FilterType {
  SKILL_LEVELS = 'SkillLevels',
  GAME_FORMAT = 'GameFormat',
  GAME_INVITE_TYPE = 'GameInviteType',
  COURTS_TYPE = 'CourtsType',
}
export enum CalendarGameType {
  MONTHS = 'months',
  MONTH = 'month',
  WEEK = 'week',
  WEEKS = 'weeks',
  YEAR = 'year',
  DAYS = 'days',
  DAY = 'day',
}

export enum NewGame {
  GAME_TYPE = 'GameType',
  PLAYERS = 'Players',
  FORMAT = 'Format',
  CREATEGAME = 'createGame',
  GAMETYPE = 'gameType',
}
export enum ChatType {
  BUTTON = 'button',
  TAB_PRESS = 'tabPress',
  TAB_LONG_PRESS = 'tabLongPress',
  GROUP = 'GROUP',
}
export enum CheckBoxType {
  SQUARE = 'square',
  CIRCLE = 'circle',
}

export const CourtFeatures = Object.freeze({
  SURFACEFEATURES: 'SurfaceFeatures',
  NETLINES: 'Netlines',
});

export const CourtAndTimeListType = Object.freeze({
  TIMES: 'Times',
  COURTS: 'Courts',
});

export enum BehaviourType {
  PADDING = 'padding',
  HEIGHT = 'height',
}

export enum SendBirdIconType {
  CAMERA = 'camera',
  PHOTO = 'photo',
  FILE_DOCUMENT = 'file-document',
}

export enum NewGroup {
  GROUP_TYPE = 'GroupType',
  GROUP_FORMAT = 'GroupForma',
  CUSTOM = 'custom',
  PUBLIC = 'Public',
  ALL = 'All',
}
export enum SuperwallTypes {
  CAMPAIGN_TRIGGER = 'campaign_trigger',
}

export enum LocationCordinatesTypes {
  latitude = 0,
  longitude = 0,
  longitudeDelta = 0,
  latitudeDelta = 0,
}
export enum KeyboardType {
  PHONE_PAD = 'phone-pad',
  NUMBER_PAD = 'number-pad',
  DECIMAL_PAD = 'decimal-pad',
  EMAIL_ADDRESS = 'email-address',
}
export enum NativeEventKeyType {
  BACKSPACE = 'Backspace',
}

export enum TimerValue {
  SECOND_0 = 0,
  SECOND_60 = 60,
  MILISECOND_1 = 1000,
}

export const AppStateEnum = Object.freeze({
  ACTIVE: 'active',
  BACKGROUND: 'background',
  INACTIVE: 'inactive',
});

export const Environments = Object.freeze({
  DEV: 'dev',
  STAGE: 'stage',
  PROD: 'prod',
});

export enum UseLocationEnum {
  locality = 'locality',
  administrative_area_level = 'administrative_area_level_1',
  postalCode = 'postal_code',
}

export enum PlatfromType {
  ANDROID = 'Android',
  IOS = 'iOS',
}

export enum KeyboardShowEnum {
  KEYBOARD_WILL_SHOW = 'keyboardWillShow',
  KEYBOARD_DID_SHOW = 'keyboardDidShow',
  KEYBOARD_WILL_HIDE = 'keyboardWillHide',
  KEYBOARD_DID_HIDE = 'keyboardDidHide',
}

export enum Overflow {
  HIDDEN = 'hidden',
  VISIBLE = 'visible',
}

export enum UserProfileEnum {
  ACTIVITIES = 'Activities',
  PADDLES = 'Paddles',
}
export enum UserFollowersEnum {
  SUGGESTED = 'suggested',
  OTHERS = 'others',
}

export enum RequestMethodsEnum {
  GET = 'GET',
  POST = 'POST',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
  HEAD = 'HEAD',
}

export const SearchLocationFilter = Object.freeze({
  CITY: 'city',
  COUNTRY: 'country',
  LOCALITY: 'locality',
  POSTAL_CODE: 'postal_code',
  STATE: 'administrative_area_level_1',
});

export enum KeyboardPersistTapsEnum {
  HANDLED = 'handled',
}

export enum ErrorKey {
  INVALID_INPUT = 'Invalid input',
  NETWORK_ERROR = 'Network Error',
}

export enum ClearButtonMode {
  never = 'never',
  whileEditing = 'while-editing',
  unlessEditing = 'unless-editing',
  always = 'always',
}

export enum GameResult {
  RECORDED = 'Recorded',
  PENDING = 'Pending',
}

export enum BracketBuilderEnum {
  MY_GAMES = 'My Games',
  MY_PICKUP_GAMES = 'My Pickup Games',
  CREATE_AND_PLAY = 'Create and Play now',
  RECORD_A_GAME = 'Record Game Results',
  SCHEDULE_PICKUP_GAME = 'Schedule a Pickup Game',
  SEARCH_PUBLIC_GAME = 'Search for Public Games',
  SCHEDULE_TRAINING_SESSION = 'Schedule a Training Session',
  INVITES = 'Invites',
  SCORE_11 = '11',
  MULTIPLE = 'multiple',
  SINGLE = 'single',
  HEADER = 'header',
  PLAYER = 'player',
  NOW = 'Now',
  PLAYERS = 'players',
  COURTS = 'courts',
  MATCHES = 'matches',
  POOLS = 'pools',
  GAME_DAY = 'Game Day',
  EDIT = 'Edit',
  DUPLICATE = 'Duplicate',
  DELETE = 'Delete',
  UPCOMING = 'Upcoming',
  PAST = 'Past',
  ON_DATE = 'On date',
  NEW_GAME = 'NewGame',
  STATS = 'stats',
  HTTP = 'http',
  DEFAULT_SCORE = '1 to 15 by 2',
  REPEAT_NEVER = 'Never',
  REPEAT_EVERY_WEEK = 'Every week',
  REPEAT_EVERY_TWO_WEEK = 'Every 2 weeks',
  REPEAT_EVERYDAY = 'Everyday',
  YES = 'Yes',
  NO = 'No',
  InviteCard = 'Invite Card',
  PLAYING = 'Playing',
  NOT_PLAYING = 'NotPlaying',
  WAITING = 'Waitlisted',
  PENDING = 'Pending',
  ACTIVE = 'Active',
  ANY = 'Any',
  FINAL = 'final',
  INVITE = 'invite',
  POOLS_TAB = 'Pools',
  COURTS_TAB = 'Courts',
  BENCH = 'Bench',
  SHARE = 'Share',
  SEARCH = 'search',
  CUSTOM = 'custom',
  CHANGE_PARTNER = 'Change partner',
  SAME_PARTNER = 'Same partner',
  PAIR = 'Pair',
  PAUSE_GAMES = 'Pause games',
  CANCEL_GAME = 'Cancel game',
}

export enum BracketFormatEnum {
  SCRAMBLE = 'Scramble',
  ROUND_ROBIN = 'Round Robin',
  KING_OF_THE_COURT = 'King of the court',
  DUPR_RATING_SESSION = 'DUPR Rating Session',
  TEAM = 'Team',
  SINGLE_ELIMINATION = 'Single elimination',
  DOUBLE_ELIMINATION = 'Double elimination',
  DOUBLES = 'Doubles',
  SINGLES = 'Singles',
  SKINNY_SINGLES = 'Skinny singles',
  ADD_A_MATCH = 'Add a match',
  DELETE = 'Delete',
  DONE = 'Done',
  CONTINUE = 'Continue',
  DRAG_PLAYER_COMPONENT = 'drag player component',
  SUBSTITUTE_PLAYER_COMPONENT = 'Substitute player component',
  BASIC_INFO = 'BasicInfo',
  EDIT = 'Edit',
  COPY = 'Copy',
  CANCEL = 'Cancel',
  PAUSE = 'Pause',
}

export enum BlurTypeEnum {
  DARK = 'dark',
  LIGHT = 'light',
  XLIGHT = 'xlight',
}

export enum CameraTypeEnum {
  front = 'front',
  back = 'back',
}

export enum CourtFeaturesTypes {
  AMENITY = 'amenity',
  NETLINE = 'netline',
  SURFACE = 'surface',
}

export enum SkillSelectionMode {
  single = 'single',
  multiple = 'multiple',
}

export enum CalenderMode {
  TIME = 'time',
}

export enum SignEnum {
  plus = '+',
  minus = '-',
}

export enum LeaderBoardTableEnums {
  WIN = 'W',
  LOSE = 'L',
  POINT_EARNED = 'PE',
  POINTS_AGAINST = 'PA',
  HEAD_TO_HEAD = 'H2H',
  POINT_DIFF_PERCENT = 'PD%',
  HEAD_TO_HEAD_PERCENT = 'H2H%',
  WIN_LOSE = 'W-L',
  EARNED_AGAINST = 'E-A',
  POINTS_PERCENT = 'P%',
  WIN_PERCENT = 'W%',
  POOL = 'Pool',
  C_PTS = 'C-Pts',
}

export enum TeamsEnum {
  TEAM_A = 'teamA',
  TEAM_B = 'teamB',
}

export enum UserStatus {
  ACCEPTED = 'Accepted',
  DELETED = 'Deleted',
  WAITING_LISTED = 'Waitlisted',
  PENDING = 'Pending',
  NOT_PLAYING = 'NotPlaying',
  PLAYING = 'playing',
}

export enum DeepLinkType {
  forgotPassword = 'forgot-password',
  validateEmail = 'validate-email',
  userProfile = 'userProfile',
  joinGame = 'joingame',
  joinGroup = 'joinGroup',
  joinCourt = 'joinCourt',
  pickupGame = 'joinPickupGame',
  connectFriendByToken = 'connect-friend-by-token',
  courtDetail = 'courtDetail',
  manualFriendRequest = 'manualFriendRequest', // For manual invite
  gameShare = 'gameShare',
  gameInvite = 'gameInvite',
  exploreGame = 'exploreGame',
  fullGameInvite = 'fullGameInvite',
  newSignUp = 'login', // From new sign up email, user should redurect to login page,
  matchResults = 'match_results'
}

export enum PickupGameStatusType {
  GameDefault = 'DEFAULT_PICKUP_GAME_DAY_STATUS',
  OptIn = 'OPTIN_PICKUP_GAME_DAY_STATUS',
  MatchStarted = 'MATCH_STARTED_PICKUP_GAME_DAY_STATUS',
  GameComplete = 'GAME_COMPLETE_PICKUP_GAME_DAY_STATUS',
  PoolsCreated = 'POOL_CREATED_PICKUP_GAME_DAY_STATUS',
  gameCreated = 'CREATED_PICKUP_GAME_DAY_STATUS',
  gameCancelled = 'CANCELLED_PICKUP_GAME_DAY_STATUS',
}

export enum MatchCompletedEnum {
  UNDEFINED_MATCH_COMPLETION_TYPE = 0,
  MATCH_NOT_COMPLETED_TYPE = 1,
  FORFEIT_MATCH_COMPLETED_TYPE = 2,
  RETIREMENT_MATCH_COMPLETED_TYPE = 3,
  WITHDRAWAL_MATCH_COMPLETED_TYPE = 4,
  PLAYED_MATCH_COMPLETED_TYPE = 5,
  CANCELED_MATCH_COMPLETED_TYPE = 6,
}
export enum MatchStatusEnum {
  UNDEFINED_MATCH_STATUS = 0,
  SCHEDULED_MATCH_STATUS = 1,
  IN_PROGRESS_MATCH_STATUS = 2,
  DELAYED_MATCH_STATUS = 3,
  COMPLETED_MATCH_STATUS = 4,
}

export enum PaddleCards {
  GAMES = 'Games',
  COURTS = 'Courts',
  LOOKING = 'Looking',
  GAME = 'Game',
  EVENTS = 'Events',
  CLUBS = 'Clubs',
}

export enum HomeFeedTabs {
  NEWS = 'News',
  DEALS = 'Deals',
  EVENTS = 'Events',
  MY_GAMES = 'My Games',
  MY_INVITES = 'My Invites',
  MY_SCHEDULE = 'My Schedule',
  ALL_GAMES = 'All Games',
  ALL_COURTS_CLUBS = 'All Courts & Clubs',
  LOOKING_TO_PLAY = 'Looking to Play',
  FIND_FRIENDS = 'Find Friends',
}

export enum EllipsizeMode {
  HEAD = 'head',
  MIDDLE = 'middle',
  TAIL = 'tail',
  CLIP = 'clip',
}

export enum DirectionEnum {
  PREV = 'prev',
  NEXT = 'next',
}

export enum updateStatusApiEnum {
  playing = 'playing',
  not_paying = 'notplaying',
  waitlisted = 'waitlisted',
  notPlaying = 'not_playing',
  no_replay = 'no_reply',
  waitlist = 'waitlist',
  pending_invites = 'pending_invites',
}

export enum GameRequestStatus {
  accepted = 'accepted',
  deleted = 'deleted',
}

export enum UserPlayingStatus {
  ON_THE_COURT = 3,
  WANT_TO_PLAY = 2,
  RESTING = 1,
}

export enum GameDetailsTabsEnum {
  Info = 'Info',
  Schedule = 'Schedule',
}

export enum CourtDetailTabsEnum {
  details = 'details',
  schedule = 'schedule',
  chat = 'chat',
}

export enum ScrollableTabsEnum {
  NO_REPLY = 'Pending',
  NOT_PLAYING = 'NotPlaying',
  WAIT_LIST = 'Waitlisted',
  PLAYING = 'playing',
}

export enum RecordGameStatusEnum {
  RecordGameComplete = 'COMPLETE_RECORD_GAME_STATUS',
}

export enum TypeOfKeyEnum {
  number = 'number',
  string = 'string',
  null = 'null',
}

export enum PlayerConfirmationStatus {
  UNDEFINED_CONFIRMATION_STATUS = 'UNDEFINED_CONFIRMATION_STATUS',
  CONFIRMED_CONFIRMATION_STATUS = 'CONFIRMED_CONFIRMATION_STATUS',
  DISPUTED_CONFIRMATION_STATUS = 'DISPUTED_CONFIRMATION_STATUS',
}
export enum PlayerConfirmation {
  CONFIRMED = 'Confirmed',
  NOT_CONFIRMED = 'Not Confirmed',
}
export enum PlayerConfirmationPosition {
  TEAM_ONE_PLAYER_ONE = 'team_one_player_one_confirmed_status',
  TEAM_ONE_PLAYER_TWO = 'team_one_player_two_confirmed_status',
  TEAM_TWO_PLAYER_ONE = 'team_two_player_one_confirmed_status',
  TEAM_TWO_PLAYER_TWO = 'team_two_player_two_confirmed_status',
}

export enum CourtViewType {
  COURT = 'COURT',
  GAME = 'GAME',
  LOOKING_TO_PLAY = 'LOOKING_TO_PLAY',
}

export enum NotificationsType {
  CURRENT = 'current',
  SAVED = 'saved',
  TODAY = 'Today',
  UNREAD = 'Unread',
  PAST = 'Past',
  INVITE = 'Invite',
}
export enum NotificationTypes {
  GAME_INVITATION_NOTIFICATION = 1,
  GAME_INVITATION_ACCEPTED_NOTIFICATION = 2,
  GAME_INVITATION_DECLINED_NOTIFICATION = 3,
  FRIEND_INVITATION_NOTIFICATION = 4,
  FRIEND_INVITATION_ACCEPTED_NOTIFICATION = 5,
  GAME_TIME_LOCATION_UPDATE_NOTIFICATION = 6,
  GAME_DELETE_NOTIFICATION = 7,
  GAME_REMINDER_NOTIFICATION = 8,
  MATCH_RESULT_UPDATE_NOTIFICATION = 9,
  GAME_CANCELED_NOTIFICATION = 10,
}
export enum CourtType {
  PUBLIC = 'Public',
  PRIVATE = 'Private',
}

export enum CourtDetailField {
  COURT_NAME = 'court_name',
  STREET_ADDRESS = 'street_address',
  CITY = 'city',
  COUNTRY = 'country',
  STATE = 'state',
  ZIPCODE = 'zipcode',
  TYPE = 'type',
  IS_CLUB = 'is_club',
}
export enum InviteTabs {
  Selected = 'Selected',
  Pickleballcom = 'Pickleball.com',
  Phone = 'Phone',
  FrequentPlayers = 'Frequent Players',
  Friends = 'Friends',
  PrivateGroups = 'Private Groups',
}
export enum PAGINATION_LIMIT {
  PAGINATION_LIMIT_10 = 10,
  PAGINATION_LIMIT_25 = 25,
}
