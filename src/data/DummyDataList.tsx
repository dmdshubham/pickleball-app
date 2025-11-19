import {
  DuplicateIcon,
  EditIconPencil,
  DeleteTrashIcon,
  UsersIcon,
  CrossIcon,
  ReplaceIcon,
  BracketBuilderIcon,
  MapBottomImg,
  CalendarImg,
  SinglesBat,
  DoublesBat,
  ScrambleIcon,
  RoundRobinIcon,
  KingOfCourtIcon,
  DuprRatingIcon,
  TeamIcon,
  SingleElimination,
  DoubleElimination,
  UndoYellowIcon,
  SkinnySinglesBat,
  Camera,
  Upload,
  ShareIcon,
  PauseCircleIcon,
  CancelCircleIcon,
} from '@assets/images';
import {
  ChatEnum,
  GameType,
  GameTypeToShow,
  ProfileEnum,
  Color,
  Length,
  CountInt,
  Height,
} from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import LeaveIcon from '@assets/images/leaveIcon';
import { PaddleNewsCardProps } from '@screens/PaddlePassport/types';
import ShareYellowIcon from '@assets/images/ShareYellowIcon';
import BlockIcon from '@assets/images/blockIcon';
import Config from 'react-native-config';
import User from '@assets/images/user';
import PoolsIcon from '@assets/images/poolsIcon';
import MatchIcon from '@assets/images/matcheIcon';
import StatsIcon from '@assets/images/statsIcon';
import {
  BracketBuilderEnum,
  BracketFormatEnum,
  CourtDetailTabsEnum,
  HomeFeedTabs,
  SliderValues,
} from '@enums/ENUM';
import { EventTourneyItemProps } from '@components/EventTourneyCard/Types';
import { EventLeagueItemProps } from '@components/EventLeagueCard/Types';
import CourtDetail from '@assets/images/court/courtDetail';
import CourtChat from '@assets/images/court/courtChat';
import CourtSchedule from '@assets/images/court/courtSchedule';
import { RenderSubscriptionListProps } from '@screens/HomeFeed/Subscription/types';
import { NotificationSettingListProps } from '@screens/Notifications/NotificationSettings';

export const DUMMY_EVENT_LOGO =
  'https://s3-alpha-sig.figma.com/img/ea67/3cac/645a9f48d585221c3285807619575342?Expires=1742774400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=rL3485b5O8uunjbzOsh3HtdSh0B5O4JSwO0qhmuMWGWKy0oIYzF5gcQy~ZagQlYJPdVe77pKS4ZgqGd8KOhnrFEgx1EGYR~m2dsvjiKjm1g2VRgCimRkOnAF4j6qr4Z-6fN917ZFfrIggnDrhkCBKwmAF9DPgmvF1jl6-JIDVHfP2ipRWWr4AYTopRBtgseA2xOG-fG3wk4H1t1gwWIv3SlYnSYoWAEqiQqFQjvKtiXtDPGr8~Kx5K7OyK1EXlTQshDn0Dwe2wskrb~CNGrxEL9vwR5dangpWyAmuki0Zkmjl0f7NmIiCSL9QqJeBW8pGuze3IAvPVF2MZA6qTpB6A__';

export const DUMMY_EVENT_TOURNEY_DATA: EventTourneyItemProps[] = [
  {
    id: '1',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    location: 'SE Albuquerque, NM, USA',
  },
  {
    id: '2',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    location: 'SE Albuquerque, NM, USA',
  },
  {
    id: '3',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    location: 'SE Albuquerque, NM, USA',
  },
  {
    id: '4',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    location: 'SE Albuquerque, NM, USA',
  },
];

export const DUMMY_EVENT_LEAGUE_DATA: EventLeagueItemProps[] = [
  {
    id: '1',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    address1: '24 Hour Pickle - Sugar Land',
    address2: 'Sugar Land, TX, USA',
  },
  {
    id: '2',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    address1: '24 Hour Pickle - Sugar Land',
    address2: 'Sugar Land, TX, USA',
  },
  {
    id: '3',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    address1: '24 Hour Pickle - Sugar Land',
    address2: 'Sugar Land, TX, USA',
  },
  {
    id: '4',
    logo: DUMMY_EVENT_LOGO,
    startDate: 'Apr 12, 2025',
    endDate: 'Apr 13, 2025',
    title:
      'The Sports Haus Series (February-November) or some other really long',
    address1: '24 Hour Pickle - Sugar Land',
    address2: 'Sugar Land, TX, USA',
  },
];
//Data will removed once coming from API
export const data = {
  data: [
    {
      id: 3,
      user_id: '8dbb89b9-c117-47e9-a98a-914b3b7cba21',
      notification_type: 4,
      metadata: {
        user_id: '',
        user_name: 'test user',
      },
      is_viewed: false,
      is_saved: false,
      created_at: '2025-06-06T18:00:36Z',
    },
    {
      id: 2,
      user_id: '8dbb89b9-c117-47e9-a98a-914b3b7cba21',
      notification_type: 4,
      metadata: {
        user_id: '',
        user_name: 'test user',
      },
      is_viewed: false,
      is_saved: false,
      created_at: '2025-06-06T18:00:16Z',
    },
  ],
  total_count: 2,
  total_pages: 1,
};

export const FilterDummyList = [
  { title: 'All', isSelected: false },
  { title: 'Gear', isSelected: false },
  { title: 'Courts', isSelected: false },
  { title: 'bat', isSelected: false },
  { title: 'Gear2', isSelected: false },
];

export const GamesNearList = [
  {
    title: 'Eureka Valley Rec Center',
    gamesCount: '4',
    openPlayCount: '4',
    distance: '2',
    isFavorite: true,
  },
  {
    title: 'Santa Barbara Municipal Tennis & Pickleball Courts',
    gamesCount: '1',
    openPlayCount: '0',
    distance: '2',
  },
  {
    title: 'Windward Lake Club',
    gamesCount: '2',
    openPlayCount: '4',
    distance: '2',
  },
];

export const NearbyDummyList = [
  {
    title: 'CIBC Texas Open',
    startDate: 'May 29, 2025',
    endDate: 'June 2, 2025',
    address: 'Oasis Tennis Club',
  },
  {
    title: 'CIBC Texas Open',
    startDate: 'May 29, 2025',
    endDate: 'June 2, 2025',
    address: 'Oasis Tennis Club',
  },
  {
    title: 'CIBC Texas Open',
    startDate: 'May 29, 2025',
    endDate: 'June 2, 2025',
    address: 'Oasis Tennis Club',
  },
];

export const SinglesNewsDummyList = [
  {
    type: GameType.DRILLS,
    gameFormat: GameTypeToShow.DRILLS,
    levelRange: '2.0-3.0',
    date: 'Sat, 13 April',
    time: '9:00am - 10:00am',
    address: 'Loews Hotels Coronado Bay Resort',
    players: '3/4 players',
  },
  {
    type: GameType.DOUBLES,
    gameFormat: GameTypeToShow.DOUBLES,
    levelRange: '2.0-3.0',
    date: 'Sat, 13 April',
    time: '9:00am - 10:00am',
    address: 'Loews Hotels Coronado Bay Resort',
    players: '3/4 players',
  },
  {
    type: GameType.PRACTICE,
    gameFormat: GameTypeToShow.PRACTICE,
    levelRange: '2.0-3.0',
    date: 'Sat, 13 April',
    time: '9:00am - 10:00am',
    address: 'Loews Hotels Coronado Bay Resort',
    players: '3/4 players',
  },
];

export const DummyUserImage =
  'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg';

export const ProfileImages = [DummyUserImage, DummyUserImage, DummyUserImage];
const envLink = Config.ENV === 'prod' ? 'pbgm.io' : 'pbgmio.dev';
const envDomen = `${envLink}`;

export const GameInviteLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/joingame/joiningcode=')}`;
export const GroupInviteLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/joinGroup/joiningcode=')}`;
export const CourtInviteLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/joinCourt/joiningcode=')}`;
export const UserProfileLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/userProfile/id=')}`;
export const PickupGameLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/?adj_t=1mty2kjf&adj_label=joinPickupGame/gameId=')}`;
export const CourtDetailLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/courtDetail/id=')}`;
export const ManualFriendRequestLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/manualFriendRequest?id={userid}&secret={secret}')}`;
export const FriendRequestLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/friendRequest/id={userid}&isAccepted=true')}`;
export const gameDayShareLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/gameShare/')}`;
export const gameDayInviteLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/gameInvite/')}`;
// For deleted games, this link will be used to redirect to the explore game page.
export const ExploreGameLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/exploreGame')}`;
export const fullGameInviteLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/fullGameInviteLink/')}`;
export const SignupSuccessLink = `https://${envDomen}/?destination_url=${encodeURIComponent('https:/pickleball.com/login')}`;

const workingUrl =
  'https://pbgmio.dev?destination_url=https:/pickleball.com/gameShare/game_id=&86853779-cf75-4c3a-b8ba-ff93ba549c71&game_day_id=172ec951-cc37-47f8-a2ee-fedcd902f5b2&invited_by=d1a4e801-9ca8-4ed7-b650-839b40c8895c';
const tinyUrl = 'https://pkldev.net/17oVtu';

export const CourtInfo = {
  location_id: 12057,
  court_name: 'Walter Reed Park',
  surface_features: [],
  net_lines: [],
  amenities: ['Restrooms', 'Locker Rooms', 'Cafeteria'],
  photos_videos: null,
  created_by: 0,
  court_id: '10459',
  custom_paddle: '',
  phone: '(703) 228-1821',
  full_address: '2909 16th St S, Arlington, VA, 22204, USA',
  street_address: '2909 16th St S',
  city: 'Arlington',
  state: 'Virginia',
  zipcode: '22204',
  country: 'United States',
  website: 'https://parks.arlingtonva.us',
  total_courts: 9,
  badges: 'Free to Play',
  latitude: 38.85794,
  longitude: -77.08623,
  timezone: '',
  number_of_indoor_courts: 9,
  number_of_outdoor_courts: 9,
  surface_and_features: 'Portable Nets',
  nets: 'Permanent Lines',
  lines: 'Restrooms,Water,Lighted',
  courts_availabilities: [
    {
      ID: 1,
      location_id: 2,
      court_id: 13249,
      day: 'wednesday',
      start_time: '06:00:00',
      end_time: '08:30:00',
      description: 'Private tournament',
      play_type: 'Leagues',
      created_at: '2024-09-18T07:19:53.863Z',
      updated_at: '2024-09-20T05:34:54.6Z',
      deleted_at: null,
    },
    {
      ID: 2,
      location_id: 2,
      court_id: 0,
      day: 'saturday',
      start_time: '06:00:00',
      end_time: '21:30:00',
      description: 'Private tournament',
      play_type: 'Leagues',
      created_at: '2024-09-18T08:32:25.105Z',
      updated_at: '2024-09-19T06:55:00.291Z',
      deleted_at: null,
    },
    {
      ID: 3,
      location_id: 2,
      court_id: 1211,
      day: 'tuesday',
      start_time: '06:00:00',
      end_time: '20:30:00',
      description: 'Some tournaments',
      play_type: 'Openplay',
      created_at: '2024-09-19T04:51:37.772Z',
      updated_at: '2024-09-19T04:51:37.772Z',
      deleted_at: null,
    },
    {
      ID: 4,
      location_id: 2,
      court_id: 0,
      day: 'monday',
      start_time: '12:00:00',
      end_time: '20:30:00',
      description: 'Some tournaments',
      play_type: 'Openplay',
      created_at: '2024-09-19T04:52:07.408Z',
      updated_at: '2024-09-19T04:52:07.408Z',
      deleted_at: null,
    },
    {
      ID: 5,
      location_id: 2,
      court_id: 0,
      day: 'thursday',
      start_time: '12:00:00',
      end_time: '20:30:00',
      description: 'Some tournaments',
      play_type: 'Openplay',
      created_at: '2024-09-19T04:52:07.408Z',
      updated_at: '2024-09-19T04:52:07.408Z',
      deleted_at: null,
    },
    {
      ID: 6,
      location_id: 2,
      court_id: 0,
      day: 'friday',
      start_time: '12:00:00',
      end_time: '20:30:00',
      description: 'Some tournaments',
      play_type: 'Openplay',
      created_at: '2024-09-19T04:52:07.408Z',
      updated_at: '2024-09-19T04:52:07.408Z',
      deleted_at: null,
    },
  ],
  LocationAvailabilities: null,
  parent_location_id: 0,
  modified_by: 0,
  created_at: '2024-06-20T17:43:12.363Z',
  updated_at: '2024-06-20T17:43:12.363Z',
  deleted_at: null,
};

export const SubscriptionList: RenderSubscriptionListProps[] = [
  { label: 'Yearly', monthly: '$5/month', totalAmt: '$69.99/year' },
  { label: 'Monthly', monthly: '$9.99/mo', totalAmt: '' },
];

const {
  note1,
  note2,
  note3,
  note4,
  note5,
  note6,
  note7,
  note8,
  note9,
  note10,
  note11,
} = Labels.myAccount.subscriptionScreen;
export const PlanList = [
  note1,
  note2,
  note3,
  note4,
  // note5,  // Hiding for now, once we have playoffs done we'll add back in",
  note6,
  note7,
  note8,
  note9,
  note10,
  note11,
];

export const SubscriptionToggleBtnData = {
  label: '7-Day',
  monthly: 'Free Trial',
  totalAmt: 'then $9.99/month',
};

export const groupLeaveOption = {
  icon: <LeaveIcon />,
  label: Labels.chatFeed.leaveGroup,
  key: ChatEnum.leaveGroup,
};

export const PaddleNewsCardDetails: PaddleNewsCardProps = {
  isOthers: false,
  userDetails: {
    userName: 'Abhishek',
    userId: '1',
    imageUrl: DummyUserImage,
  },
};

export const GameDirectoryData = {
  players_types: [
    {
      id: 1,
      player_type: 'Mens',
    },
    {
      id: 2,
      player_type: 'Womens',
    },
    {
      id: 3,
      player_type: 'Mixed',
    },
    {
      id: 4,
      player_type: 'Co-ed',
    },
  ],
  game_formats: [
    {
      id: 1,
      game_format: 'Singles',
    },
    {
      id: 3,
      game_format: 'Doubles',
    },
    {
      id: 4,
      game_format: 'Practice',
    },
    {
      id: 5,
      game_format: 'Drills',
    },
  ],
};
export const FriendsListData = [
  {
    name: 'Anne Heslop',
    profile_image: DummyUserImage,
    userId: 'user_1234560',
    status: 'Labels.setStatus.OnTheCourts',
    locations: ['45234 Caning Burge Mathews Way St Petersburg, NY, USA 14224'],
    address: 'Austin, Texas, USA',
  },
  {
    name: 'Cara Tyson',
    profile_image: DummyUserImage,
    userId: 'user_1234561',
    status: 'Labels.setStatus.LookingToPlay',
    locations: ['x', 'y', 'z'],
    address: 'Austin, Texas, USA',
  },
  {
    name: 'Abhishek Agrawal',
    profile_image: DummyUserImage,
    userId: 'user_1234561',
    status: 'Labels.setStatus.Resting',
    locations: ['Jaipur'],
    address: 'Banasthali',
  },
];
export const ContactsData = [
  {
    name: 'Cara Tyson',
    profileUrl: '',
    userId: 'user_1234561',
    inviteAccepted: false,
  },
  {
    name: 'Karen Hudson',
    profileUrl: '',
    userId: 'user_1234562',
    inviteAccepted: false,
  },
  {
    name: 'Peter Smith',
    profileUrl: '',
    userId: 'user_1234563',
    inviteAccepted: false,
  },
  {
    name: 'Susan Forester',
    profileUrl: '',
    userId: 'user_1234564',
    inviteAccepted: false,
  },
  {
    name: 'Steve Jackson',
    profileUrl: '',
    userId: 'user_1234565',
    inviteAccepted: false,
  },
  {
    name: 'Karen Hudson',
    profileUrl: '',
    inviteAccepted: false,
    userId: 'user_1234566',
  },
  {
    name: 'Susan Forester',
    profileUrl: '',
    inviteAccepted: false,
    userId: 'user_1234567',
  },
  {
    name: 'Dwaine Wright',
    profileUrl: '',
    inviteAccepted: true,
    userId: 'user_1234568',
  },
  {
    name: 'Virat Cheeku',
    profileUrl: '',
    inviteAccepted: false,
    userId: 'user_1234569',
  },
  {
    name: 'Dhoni Thala ',
    profileUrl: '',
    inviteAccepted: true,
    userId: 'user_1234570',
  },
];

export const otherContacts = [
  { uuid: '4', name: 'Dwaine Wright', image: 'url', isFollowing: true },
  { uuid: '5', name: 'Karen Hudson', image: 'url', isFollowing: false },
  { uuid: '6', name: 'Peter Smith', image: 'url', isFollowing: false },
  { uuid: '7', name: 'Nancy Kaplan', image: 'url', isFollowing: false },
  { uuid: '8', name: 'Iara Lima', image: 'url', isFollowing: false },
  { uuid: '9', name: 'Aydin Tokur', image: 'url', isFollowing: false },
];

export const ProfileActivityData = [
  {
    title: 'Ballard Community Center',
    openPlayCount: 1,
    gamesCount: 4,
    distance: '2km',
    isFavorite: false,
  },
  {
    title: 'Ballard Community Center',
    openPlayCount: 1,
    gamesCount: 4,
    distance: '2km',
    isFavorite: false,
  },
];

export const FriendOption = [
  { id: '0', label: 'View Profile', key: ProfileEnum.viewProfile },
  {
    id: '1',
    label: 'Unfriend',
    key: ProfileEnum.unfriend,
  },
  {
    id: '4',
    label: 'Block account',
    key: ProfileEnum.block,
    labelUnBlock: 'Unblock account',
  },
];

export const ownProfileMoreOptionData = [
  {
    id: '1',
    icon: <ShareYellowIcon />,
    label: Labels.contacts.share,
    key: ProfileEnum.share,
  },
  {
    id: '2',
    icon: <BlockIcon />,
    label: Labels.contacts.blockList,
    key: ProfileEnum.blockList,
  },
];

export const profilePicOPtions = [
  {
    id: '1',
    icon: <Camera color={Color.arcticLime} />,
    label: 'Buttons.PHOTO',
    key: Buttons.PHOTO,
  },
  {
    id: '2',
    icon: (
      <Upload
        color={Color.arcticLime}
        height={Height.height24}
        width={Height.height24}
      />
    ),
    label: 'Buttons.UPLOAD',
    key: Buttons.UPLOAD,
  },
  {
    id: '3',
    icon: <DeleteTrashIcon color={Color.arcticLime} />,
    label: 'Buttons.REMOVE',
    key: Buttons.REMOVE,
  },
];

export const ReportUserReason = [
  {
    id: '1',
    label: Labels.contacts.inappropriateBehaviour,
  },
  {
    id: '2',
    label: Labels.contacts.harassment,
  },
  {
    id: '3',
    label: Labels.contacts.spam,
  },
  {
    id: '4',
    label: Labels.contacts.otherReport,
  },
];

export const defaultCountryObj = {
  abbreviation: 'USA',
  id: '231',
  international_country_calling_code: '+1',
  title: 'United States',
  state_title: 'State',
  zip_code_title: 'Zip',
  system_text_number_id: '1',
  abbreviation_2_digit: 'US',
  display_order: '2',
  is_enabled: true,
  region_type: '',
};

export const DummyTournamentImage =
  'https://pickleballbrackets.com/uploads/Clubs/473e94dd-88ff-4210-9889-1e1287cf7282/47ceb688-436e-44b0-a1be-9b86d09394fc_Logo.png';

export const gamesResults = [
  {
    id: '1',
    date: 'Sat, 13 April',
    time: '9:00am',
    location: 'Santa Barbara Municipal Tennis & Pickleball',
    team1: [{ player: 'C. Johns' }, { player: 'A. Waters' }],
    team2: [{ player: 'S. Johns' }, { player: 'K. West' }],
    score: { team1: 11, team2: 9 },
  },
  {
    id: '2',
    date: 'Sun, 14 April',
    time: '9:00am',
    location: 'Eureka Valley',
    team1: [{ player: 'C. Johns' }],
    team2: [{ player: 'K. West' }],
    score: { team1: 0, team2: 11 },
  },
];

export const countryPhoneLengthArr = [
  { countryCode: '+1', numberLength: 10 }, // USA, Canada, etc.
  { countryCode: '+7', numberLength: 10 }, // Russia, Kazakhstan
  { countryCode: '+20', numberLength: 10 }, // Egypt
  { countryCode: '+27', numberLength: 9 }, // South Africa
  { countryCode: '+30', numberLength: 10 }, // Greece
  { countryCode: '+31', numberLength: 9 }, // Netherlands
  { countryCode: '+32', numberLength: 9 }, // Belgium
  { countryCode: '+33', numberLength: 9 }, // France
  { countryCode: '+34', numberLength: 9 }, // Spain
  { countryCode: '+36', numberLength: 9 }, // Hungary
  { countryCode: '+39', numberLength: 10 }, // Italy
  { countryCode: '+40', numberLength: 10 }, // Romania
  { countryCode: '+44', numberLength: 10 }, // United Kingdom
  { countryCode: '+45', numberLength: 8 }, // Denmark
  { countryCode: '+46', numberLength: 10 }, // Sweden
  { countryCode: '+47', numberLength: 8 }, // Norway
  { countryCode: '+48', numberLength: 9 }, // Poland
  { countryCode: '+49', numberLength: 11 }, // Germany
  { countryCode: '+52', numberLength: 10 }, // Mexico
  { countryCode: '+54', numberLength: 10 }, // Argentina
  { countryCode: '+55', numberLength: 11 }, // Brazil
  { countryCode: '+56', numberLength: 9 }, // Chile
  { countryCode: '+57', numberLength: 10 }, // Colombia
  { countryCode: '+58', numberLength: 11 }, // Venezuela
  { countryCode: '+60', numberLength: 10 }, // Malaysia
  { countryCode: '+61', numberLength: 9 }, // Australia
  { countryCode: '+62', numberLength: 11 }, // Indonesia
  { countryCode: '+63', numberLength: 10 }, // Philippines
  { countryCode: '+64', numberLength: 9 }, // New Zealand
  { countryCode: '+65', numberLength: 8 }, // Singapore
  { countryCode: '+66', numberLength: 9 }, // Thailand
  { countryCode: '+81', numberLength: 10 }, // Japan
  { countryCode: '+82', numberLength: 10 }, // South Korea
  { countryCode: '+84', numberLength: 9 }, // Vietnam
  { countryCode: '+86', numberLength: 11 }, // China
  { countryCode: '+90', numberLength: 10 }, // Turkey
  { countryCode: '+91', numberLength: 10 }, // India
  { countryCode: '+92', numberLength: 10 }, // Pakistan
  { countryCode: '+93', numberLength: 9 }, // Afghanistan
  { countryCode: '+94', numberLength: 10 }, // Sri Lanka
  { countryCode: '+95', numberLength: 9 }, // Myanmar
  { countryCode: '+98', numberLength: 10 }, // Iran
  { countryCode: '+211', numberLength: 9 }, // South Sudan
  { countryCode: '+212', numberLength: 9 }, // Morocco
  { countryCode: '+213', numberLength: 9 }, // Algeria
  { countryCode: '+216', numberLength: 8 }, // Tunisia
  { countryCode: '+218', numberLength: 9 }, // Libya
  { countryCode: '+220', numberLength: 8 }, // Gambia
  { countryCode: '+221', numberLength: 9 }, // Senegal
  { countryCode: '+222', numberLength: 9 }, // Mauritania
  { countryCode: '+223', numberLength: 8 }, // Mali
  { countryCode: '+224', numberLength: 9 }, // Guinea
  { countryCode: '+225', numberLength: 10 }, // Ivory Coast
  { countryCode: '+226', numberLength: 8 }, // Burkina Faso
  { countryCode: '+227', numberLength: 8 }, // Niger
  { countryCode: '+228', numberLength: 8 }, // Togo
  { countryCode: '+229', numberLength: 8 }, // Benin
  { countryCode: '+230', numberLength: 8 }, // Mauritius
  { countryCode: '+231', numberLength: 7 }, // Liberia
  { countryCode: '+232', numberLength: 8 }, // Sierra Leone
  { countryCode: '+233', numberLength: 9 }, // Ghana
  { countryCode: '+234', numberLength: 10 }, // Nigeria
  { countryCode: '+254', numberLength: 9 }, // Kenya
  { countryCode: '+255', numberLength: 9 }, // Tanzania
  { countryCode: '+256', numberLength: 9 }, // Uganda
  { countryCode: '+260', numberLength: 9 }, // Zambia
  { countryCode: '+263', numberLength: 9 }, // Zimbabwe
];

export const bracketFormatList = [
  { label: 'Scramble', value: 1 },
  { label: 'Round Robin', value: 2 },
  { label: 'King of the Court', value: 3 },
  { label: 'DUPR Rating Session', value: 4 },
];

export const roundRobinBracketTypeDummyData = [
  { label: 'Singles', value: 2 },
  { label: 'Skinny Singles', value: 6 },
  { label: 'Doubles', value: 7 },
  { label: 'Mixed', value: 999 }, // Doubles and Mixed both have same "7" id, For identify in frontend used as a 999
];

export const kotcDuprBracketTypeData = [
  { label: 'Singles', value: 2 },
  { label: 'Skinny Singles', value: 6 },
  { label: 'Doubles', value: 7 },
  { label: 'Mixed', value: 999 }, // Doubles and Mixed both have same "7" id, For identify in frontend used as a 999
];

export const scrambleGenderDummyData = [
  { label: 'Any', value: 'Any' },
  { label: 'Womens', value: 'Womens' },
  { label: 'Mens', value: 'Mens' },
];

export const GenderOptions = [
  { name: 'Any', id: 'Any' },
  { name: 'Mens', id: 'M' },
  { name: 'Womens', id: 'F' },
];

export const defaultGender = 'Any';

export const scrambleRepeatDummyData = [
  { label: 'Everyday', value: 'Everyday' },
  { label: 'Every Week', value: 'Every week' },
  { label: 'Every 2 weeks', value: 'Every 2 weeks' },
  { label: 'Never', value: 'Never' },
];

export const scrambleMaxPlayerData = Array.from(
  { length: Length.length31 },
  (_, i) => {
    const maxPlayer = i + CountInt.count4;
    return { label: `${maxPlayer}`, value: maxPlayer };
  },
);

export const roundRobinMaxPlayerData = Array.from(
  { length: Length.length31 },
  (_, i) => {
    const maxPlayer = i + CountInt.count2;
    return { label: `${maxPlayer}`, value: maxPlayer };
  },
);

export const scrambleStopAutomationPriorData = [
  { label: '30 minutes', value: '30 minutes' },
  { label: '1 Hour', value: '1 Hour' },
  { label: '1.5 Hour', value: '1.5 Hour' },
  { label: '2 Hours', value: '2 Hours' },
  { label: '2.5 Hours', value: '2.5 Hours' },
  { label: '3 Hours', value: '3 Hours' },
  { label: '3.5 Hours', value: '3.5 Hours' },
  { label: '4 Hours', value: '4 Hours' },
  { label: '4.5 Hours', value: '4.5 Hours' },
  { label: '5 Hours', value: '5 Hours' },
  { label: '5.5 Hours', value: '5.5 Hours' },
  { label: '6 Hours', value: '6 Hours' },
  { label: '6.5 Hours', value: '6.5 Hours' },
  { label: '7 Hours', value: '7 Hours' },
  { label: '7.5 Hours', value: '7.5 Hours' },
  { label: '8 Hours', value: '8 Hours' },
  { label: '8.5 Hours', value: '8.5 Hours' },
  { label: '9 Hours', value: '9 Hours' },
  { label: '9.5 Hours', value: '9.5 Hours' },
  { label: '10 Hours', value: '10 Hours' },
  { label: '10.5 Hours', value: '10.5 Hours' },
  { label: '11 Hours', value: '11 Hours' },
  { label: '11.5 Hours', value: '11.5 Hours' },
];

export const friendsDummyData = [
  { name: 'Cara Tyson', isSelected: false, id: 1, ratting: 4.5 },
  { name: 'Dwaine Wright', isSelected: false, id: 2, ratting: 3.5 },
  { name: 'Karen Hudson', isSelected: false, id: 3, ratting: 4.5 },
];

export const pickupPickleball = [
  {
    id: 1,
    title: BracketBuilderEnum.MY_PICKUP_GAMES,
    description:
      "Your organized games, invites,\nand games you're scheduled to play",
    CardIcon: BracketBuilderIcon,
  },
  {
    id: 5,
    title: BracketBuilderEnum.SEARCH_PUBLIC_GAME,
    description: 'Find games you can join and\nmeet new people',
    CardIcon: MapBottomImg,
  },
  {
    id: 3,
    title: BracketBuilderEnum.CREATE_AND_PLAY,
    description: 'Ready to play now. Pick the\nbracket type, players, and play',
    CardIcon: CalendarImg,
  },
  {
    id: 4,
    title: BracketBuilderEnum.SCHEDULE_PICKUP_GAME,
    description:
      'Plan single or recuring games.\nPrivate or open it up to the\npublic and meet new people',
    CardIcon: SinglesBat,
  },
  // REMOVED RECORD GAME RESULTS AS WE HAVE ADDED THIS IN ACTION MENU.
  // {
  //   id: 2,
  //   title: BracketBuilderEnum.RECORD_A_GAME,
  //   description:
  //     "Enter games you've already played without a schedule or invites",
  //   CardIcon: Trophy,
  // },
  {
    id: 6,
    title: BracketBuilderEnum.SCHEDULE_TRAINING_SESSION,
    description: 'Plan a private or public training session',
    CardIcon: DoublesBat,
  },
];
export const recordGameFormats = [
  {
    id: 1,
    title: 'Doubles',
    description: 'Labels.brackets.recordDoubles',
    format_id: 1,
    CardIcon: DoublesBat,
  },
  {
    id: 2,
    title: 'Singles',
    description: 'Labels.brackets.recordSingles',
    format_id: 2,
    CardIcon: SinglesBat,
  },
  {
    id: 3,
    title: 'Skinny singles',
    description: 'Labels.brackets.recordSkinnySingles',
    format_id: 6,
    CardIcon: SkinnySinglesBat,
  },
];

export const schedulePickupGames = [
  {
    id: 1,
    title: 'Scramble',
    description:
      'Involves players rotating partners in each round with individual scores accumulating across rounds.',
    CardIcon: ScrambleIcon,
  },
  {
    id: 2,
    title: 'Round Robin',
    description:
      'Doubles or singles compete against each other, accumulating leaderboard stats.',
    CardIcon: RoundRobinIcon,
  },
  {
    id: 3,
    title: 'King of the court',
    description:
      'Teams or players move up or down a court based on their match win or loss.',
    CardIcon: KingOfCourtIcon,
  },
  {
    id: 4,
    title: 'DUPR Rating Session',
    description: 'Every match counts towards your DUPR rating.',
    CardIcon: DuprRatingIcon,
  },
  {
    id: 5,
    title: 'Team',
    description:
      'Each team has 4 players. Teams compete against each other to gain match points to form an overall team score.',
    CardIcon: TeamIcon,
  },
  {
    id: 6,
    title: 'Single elimination',
    description:
      'Eliminates players or teams after a single loss, advancing winners until one champion remains.',
    CardIcon: SingleElimination,
  },
  {
    id: 7,
    title: 'Double elimination',
    description:
      'Participants must lose twice to be eliminated, progressing through a winners bracket and a losers bracket.',
    CardIcon: DoubleElimination,
  },
];

export const filterGameTypeOptions = [
  { id: 1, name: BracketFormatEnum.SCRAMBLE },
  { id: 2, name: BracketFormatEnum.ROUND_ROBIN },
  { id: 3, name: BracketFormatEnum.KING_OF_THE_COURT },
  { id: 4, name: BracketFormatEnum.DUPR_RATING_SESSION },
];

export const filterGameDuprOptions = [
  {
    id: 'all',
    label: 'All',
    isSelected: true,
    description: '',
  },
  {
    id: 'yes',
    label: 'Yes',
    isSelected: false,
    description: '',
  },
  {
    id: 'no',
    label: 'No',
    isSelected: false,
    description: '',
  },
];

export const editUserOptions = [
  {
    id: 'email',
    label: 'Email address',
    isSelected: true,
    description: '',
  },
  {
    id: 'phone',
    label: 'Phone number',
    isSelected: false,
    description: '',
  },
];

export const iconMapForPickupGame: Record<string, React.FC> = {
  Scramble: ScrambleIcon,
  'Round robin': RoundRobinIcon,
  'King of the court': KingOfCourtIcon,
  'DUPR Rating Session': DuprRatingIcon,
};

export const GameCardOrganizerOptionsData = [
  {
    title: 'Labels.brackets.allGameDays',
    icon: <UsersIcon />,
    value: 'Game Day',
  },
  {
    title: 'Labels.brackets.edit',
    icon: <EditIconPencil />,
    value: 'Edit',
  },
  {
    title: 'Labels.brackets.duplicate',
    icon: <DuplicateIcon />,
    value: 'Duplicate',
  },
  {
    title: 'Labels.brackets.delete',
    icon: <DeleteTrashIcon />,
    value: 'Delete',
  },
];
export const gameDetailsAbsoluteOptions = [
  {
    title: 'Labels.brackets.edit',
    icon: <EditIconPencil color={Color.iris} />,
    value: 'Edit',
  },
  {
    title: 'Labels.myAccount.copy',
    icon: <DuplicateIcon color={Color.iris} />,
    value: 'Copy',
  },
  {
    title: 'Labels.myAccount.pauseGames',
    icon: <PauseCircleIcon />,
    value: 'Pause',
  },
  {
    title: 'Labels.myAccount.cancelGame',
    icon: <CancelCircleIcon />,
    value: 'Cancel',
  },
  {
    title: 'Labels.brackets.delete',
    icon: <DeleteTrashIcon pathFill={Color.iris} />,
    value: 'Delete',
  },
];

export const OrganizerOptionsWithoutGameDay = [
  {
    title: 'Labels.brackets.edit',
    icon: <EditIconPencil />,
    value: 'Edit',
  },
  {
    title: 'Labels.brackets.duplicate',
    icon: <DuplicateIcon />,
    value: 'Duplicate',
  },
  {
    title: 'Labels.brackets.delete',
    icon: <DeleteTrashIcon />,
    value: 'Delete',
  },
];

export const GameCardOptionsData = [
  {
    title: 'Labels.brackets.allGameDays',
    icon: <UsersIcon />,
    value: 'Game Day',
  },
];

export const goingMemberList = [
  {
    first_name: 'Tamil',
    handle: 'Tamil',
    is_admin: false,
    joined_at: '2024-12-12T07:02:11Z',
    last_name: 'Tamil',
    member_id: '1120202f-01d5-466f-8fe5-10763916c0a8',
    profile_picture:
      'https://pbgo-io.b-cdn.net/profile-images/1120202f-01d5-466f-8fe5-10763916c0a8/iyv2k3gj99.jpg',
  },
  {
    first_name: 'Rls',
    handle: 'Rls',
    is_admin: false,
    joined_at: '2024-12-23T15:35:18Z',
    last_name: 'Rls',
    member_id: '35ea8591-3fc3-449c-b285-9aa055494d72',
    profile_picture:
      'https://pbgo-io.b-cdn.net/profile-images/35ea8591-3fc3-449c-b285-9aa055494d72/kxbg06wvda.jpg',
  },
  {
    first_name: 'Kevin',
    handle: 'Kevin',
    is_admin: true,
    joined_at: '2024-12-11T18:43:53Z',
    last_name: 'Suman',
    member_id: '4db64101-b830-480d-9c09-82d978211a27',
    profile_picture:
      'https://pbgo-io.b-cdn.net/profile-images/4db64101-b830-480d-9c09-82d978211a27/pzy3ce9gd3.jpg',
  },
  {
    first_name: 'Shanthi',
    handle: 'Shanthi',
    is_admin: false,
    joined_at: '2024-12-12T10:49:01Z',
    last_name: 'Shanthi',
    member_id: 'd91e1ab5-debd-4d85-9299-6139ffdfd448',
    profile_picture:
      'https://pbgo-io.b-cdn.net/profile-images/d91e1ab5-debd-4d85-9299-6139ffdfd448/1ru6r2hftm.jpg',
  },
];
export const tournamentResults = [
  {
    id: '1',
    match: 'Court: 1',
    date: 'Sat, 13 April',
    time: '9:00am',
    location: 'Santa Barbara Municipal Tennis & Pickleball',
    team1: [{ player: 'C. Johns' }, { player: 'A. Waters' }],
    team2: [{ player: 'S. Johns' }, { player: 'K. West' }],
    score: [
      { team1: '11', team2: '11' },
      { team1: '11', team2: '3' },
      { team1: '2', team2: '2' },
      { team1: '5', team2: '9' },
    ],
    totalScore: { team1: '2', team2: '2' },
  },
  {
    id: '2',
    match: 'Court: 2',
    date: 'Sun, 14 April',
    time: '9:00am',
    location: 'Eureka Valley',
    team1: [{ player: 'C. Johns' }, { player: 'R. Jest' }],
    team2: [{ player: 'K. West' }, { player: 'S. Test' }],
    score: [
      { team1: '11', team2: '9' },
      { team1: '1', team2: '11' },
      { team1: '2', team2: '11' },
      { team1: '5', team2: '9' },
    ],
    totalScore: { team1: '1', team2: '3' },
  },
];

export const ScoreCardOptionsData = [
  {
    title: 'Labels.brackets.cancelGame',
    icon: <CrossIcon color={Color.iris} />,
    value: 1,
  },
  {
    title: 'Labels.brackets.subPlayer',
    icon: <ReplaceIcon />,
    value: 2,
  },
];
export const ScoreCardCancelOptionData = [
  {
    title: 'Labels.brackets.uncancelGame',
    icon: <UndoYellowIcon />,
    value: 3,
  },
];

export const MatchRoundArray = ['Round 1', 'Round 2', 'Round 3'];

export const pollsDummyUserData = [
  { id: '1', name: 'Dirk Dudley', court: 'Court 1' },
  { id: '2', name: 'Susan Foster', court: 'Court 1' },
  { id: '3', name: 'Jake Moss', court: 'Court 1' },
  { id: '4', name: 'Jon Johns', court: 'Court 1' },
  { id: '5', name: 'Laura Roberts', court: 'Court 2' },
  { id: '6', name: 'Dwaine Johns', court: 'Court 2' },
  { id: '7', name: 'Jane Doe', court: 'Court 2' },
  { id: '8', name: 'Cara Tyson', court: 'Court 2' },
];

export const dummyCourtOrder = ['Court 1', 'Court 2'];

export const pollsDummyTeamsData = [
  {
    court: 'Court 1',
    teams: [
      {
        id: 'team1',
        teamNumber: 1,
        players: [
          { id: '1', name: 'J. Wright', court: 'Court 1' },
          { id: '2', name: 'E. Johns', court: 'Court 1' },
        ],
      },
      {
        id: 'team2',
        teamNumber: 2,
        players: [
          { id: '3', name: 'L. Roberts', court: 'Court 1' },
          { id: '4', name: 'D. Johns', court: 'Court 1' },
        ],
      },
    ],
  },
  {
    court: 'Court 2',
    teams: [
      {
        id: 'team3',
        teamNumber: 1,
        players: [
          { id: '5', name: 'Dirk Dudley', court: 'Court 2' },
          { id: '6', name: 'Susan Foster', court: 'Court 2' },
        ],
      },
      {
        id: 'team4',
        teamNumber: 2,
        players: [
          { id: '7', name: 'Laura Roberts', court: 'Court 2' },
          { id: '8', name: 'Dwaine Johns', court: 'Court 2' },
        ],
      },
    ],
  },
];

export const tabsWithRoundRobin = [
  { id: 'players', label: 'Players', icon: <User /> },
  { id: 'pools', label: 'Pools', icon: <PoolsIcon /> },
  { id: 'matches', label: 'Matches', icon: <MatchIcon /> },
  { id: 'stats', label: 'Leaderboard', icon: <StatsIcon /> },
  { id: 'final', label: 'Final Standings', icon: <StatsIcon /> },
];
export const tabsWithKingOfCourt = [
  { id: 'players', label: 'Players', icon: <User /> },
  { id: 'courts', label: 'Courts', icon: <PoolsIcon /> },
  { id: 'matches', label: 'Matches', icon: <MatchIcon /> },
  { id: 'stats', label: 'Leaderboard', icon: <StatsIcon /> },
  { id: 'final', label: 'Final Standings', icon: <StatsIcon /> },
];

export const scrollableTabs = [
  { label: 'Playing' },
  { label: 'Not Playing' },
  { label: 'Waitlist' },
  { label: 'No Reply' },
];

export const tabsForGameAttendee = [
  { id: 'players', label: 'Players', icon: <User /> },
  { id: 'matches', label: 'Matches', icon: <MatchIcon /> },
  { id: 'stats', label: 'Stats', icon: <StatsIcon /> },
];

export const friendList = [
  {
    uuid: '1f160451-d75d-414f-bfda-ce2013986742',
    email: 'nivetha@gmail.com',
    first_name: 'Nivetha',
    last_name: 'Nivetha',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/1f160451-d75d-414f-bfda-ce2013986742/nfqggju910.jpg',
    phone: '9943920743',
    phone_full: '+19943920743',
    is_followed: false,
  },
  {
    uuid: '86f941ba-3de3-49d0-b942-b0204271651b',
    email: 'tanima.halder@pickleballs1345.com',
    first_name: 'Jack',
    last_name: 'Johnes',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/86f941ba-3de3-49d0-b942-b0204271651b/qqmbmhoy2d.jpg',
    phone: '9943920743',
    phone_full: '',
    is_followed: true,
  },
  {
    uuid: '0d880acf-12c5-46d2-8335-dbb3cb909775',
    email: 'tanima.halder@pickleball879.com',
    first_name: 'Jack',
    last_name: 'Smith',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/0d880acf-12c5-46d2-8335-dbb3cb909775/1ru6r2hftm.jpg',
    phone: '9943920743',
    phone_full: '+11234',
    is_followed: false,
  },
  {
    uuid: '1f160451-d75d-414f-bfda-ce201398674',
    email: 'nivetha@gmail.com',
    first_name: 'Jack',
    last_name: 'Jovi',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/1f160451-d75d-414f-bfda-ce2013986742/nfqggju910.jpg',
    phone: '9943920743',
    phone_full: '+19943920743',
    is_followed: false,
  },
  {
    uuid: '86f941ba-3de3-49d0-b942-b0204271651',
    email: 'tanima.halder@pickleballs1345.com',
    first_name: 'Cara',
    last_name: 'Tyson',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/86f941ba-3de3-49d0-b942-b0204271651b/qqmbmhoy2d.jpg',
    phone: '9943920743',
    phone_full: '',
    is_followed: true,
  },
  {
    uuid: '0d880acf-12c5-46d2-8335-dbb3cb90977',
    email: 'tanima.halder@pickleball879.com',
    first_name: 'Karen',
    last_name: 'Hudson',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/0d880acf-12c5-46d2-8335-dbb3cb909775/1ru6r2hftm.jpg',
    phone: '9943920743',
    phone_full: '+11234',
    is_followed: false,
  },
  {
    uuid: '1f160451-d75d-414f-bfda-c2013986742',
    email: 'nivetha@gmail.com',
    first_name: 'Test',
    last_name: 'Nivetha',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/1f160451-d75d-414f-bfda-ce2013986742/nfqggju910.jpg',
    phone: '9943920743',
    phone_full: '+19943920743',
    is_followed: false,
  },
  {
    uuid: '86f941ba-3de-49d0-b942-b0204271651b',
    email: 'tanima.halder@pickleballs1345.com',
    first_name: 'Testing',
    last_name: 'Das',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/86f941ba-3de3-49d0-b942-b0204271651b/qqmbmhoy2d.jpg',
    phone: '9943920743',
    phone_full: '',
    is_followed: true,
  },
  {
    uuid: '0d80acf-12c5-46d2-8335-dbb3cb909775',
    email: 'tanima.halder@pickleball879.com',
    first_name: 'Test Friend',
    last_name: 'sourav',
    handle: null,
    profile_image:
      'https://pbgo-io.b-cdn.net/profile-images/0d880acf-12c5-46d2-8335-dbb3cb909775/1ru6r2hftm.jpg',
    phone: '1234',
    phone_full: '+11234',
    is_followed: false,
  },
];
export const gameRounds = [
  { label: 'Best 2 out of 3', value: 1, totalRounds: 3 },
  { label: '1 to 11 win by 2', value: 2, totalRounds: 1 },
];

export const playersListData = [
  {
    id: '1',
    name: 'A. Waters',
    image:
      'https://pbgo-io.b-cdn.net/profile-images/1120202f-01d5-466f-8fe5-10763916c0a8/iyv2k3gj99.jpg',
    fixed: true,
  },
  {
    id: '2',
    name: 'J. Obama',
    image:
      'https://pbgo-io.b-cdn.net/profile-images/1120202f-01d5-466f-8fe5-10763916c0a8/iyv2k3gj99.jpg',
    fixed: false,
  },
  {
    id: '3',
    name: 'M. Smith',
    image:
      'https://pbgo-io.b-cdn.net/profile-images/1120202f-01d5-466f-8fe5-10763916c0a8/iyv2k3gj99.jpg',
    fixed: false,
  },
  {
    id: '4',
    name: 'J. Johnes',
    image:
      'https://pbgo-io.b-cdn.net/profile-images/1120202f-01d5-466f-8fe5-10763916c0a8/iyv2k3gj99.jpg',
    fixed: false,
  },
];

export const poolsCourtList = [
  { label: 'Any Court Count', value: 1, totalRounds: 3 },
  { label: '2 Court', value: 2, totalRounds: 1 },
];

// export const gameId = 'd2aad755-39b8-4e99-a0a1-a64079df969b'; // DEV static gameId
export const gameId = '05f43955-164d-411b-b05b-a7adcf4d0341'; // UAT static gameIDd

export const scrambleEndRepeatDummyData = [
  { label: 'Never', value: 'Never' },
  { label: 'On date', value: 'On date' },
];

export const scramblePlayOffFormatData = [
  { label: 'Round Robin', value: 0 },
  { label: 'Single Elimination', value: 1 },
  { label: 'Double Elimination', value: 2 },
];

export const specifyGroupMoveOnData = Array.from(
  { length: Length.length9 },
  (_, i) => {
    const maxPlayer = i + CountInt.count2;
    return { label: `${maxPlayer}`, value: maxPlayer };
  },
);

export const playerData = [
  {
    id: '1',
    playerName: 'John. Wright',
    playerProfile:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800',
    stat1: 321,
    stat2: 8,
    stat3: 0,
    stat4: 20,
    stat5: 12,
    stat6: 20.345,
    stat7: 19.223,
  },
  {
    id: '2',
    playerName: 'Kenan Ignatovcichovski',
    playerProfile:
      'https://pbgo-io.b-cdn.net/profile-images/0d880acf-12c5-46d2-8335-dbb3cb909775/1ru6r2hftm.jpg',
    stat1: 310,
    stat2: 10,
    stat3: 0,
    stat4: 22,
    stat5: 14,
    stat6: 19,
    stat7: 12.123,
  },
  {
    id: '3',
    playerName: 'Geralt Rivia',
    playerProfile:
      'https://pbgo-io.b-cdn.net/profile-images/86f941ba-3de3-49d0-b942-b0204271651b/qqmbmhoy2d.jpg',
    stat1: 210,
    stat2: 9,
    stat3: 0,
    stat4: 21,
    stat5: 13,
    stat6: 4,
    stat7: 0,
  },
  {
    id: '4',
    playerName: 'Liam Hadzihafizbeg',
    playerProfile:
      'https://pbgo-io.b-cdn.net/profile-images/1f160451-d75d-414f-bfda-ce2013986742/nfqggju910.jpg',
    stat1: 180,
    stat2: 12,
    stat3: 0,
    stat4: 19,
    stat5: 15,
    stat6: 15.908,
    stat7: 15.908,
  },
  {
    id: '5',
    playerName: 'Christiano Ronaldo',
    playerProfile:
      'https://pbgo-io.b-cdn.net/profile-images/1120202f-01d5-466f-8fe5-10763916c0a8/iyv2k3gj99.jpg',
    stat1: 150,
    stat2: 7,
    stat3: 0,
    stat4: 18,
    stat5: 11,
    stat6: 12,
    stat7: 12.98,
  },
];

export const leaderBoardTitles = [
  {
    id: 1,
    title: 'Labels.scramble.W%',
  },
  {
    id: 2,
    title: 'Labels.scramble.WL',
  },
  {
    id: 3,
    title: 'Labels.scramble.H2H',
  },
  {
    id: 4,
    title: 'Labels.scramble.PD%',
  },
  {
    id: 5,
    title: 'Labels.scramble.H2H%',
  },
  {
    id: 6,
    title: 'Labels.scramble.EA',
  },
];

export const getFinalStandingsColumnTitles = (isKotcDupr: boolean) => {
  return [
    {
      id: 1,
      title: !isKotcDupr ? 'Labels.scramble.CPts' : 'Labels.scramble.Pool',
    },
    {
      id: 2,
      title: 'Labels.scramble.W%',
    },
    {
      id: 3,
      title: 'Labels.scramble.WL',
    },
    {
      id: 4,
      title: 'Labels.scramble.H2H',
    },
    {
      id: 5,
      title: 'Labels.scramble.PD%',
    },
    {
      id: 6,
      title: 'Labels.scramble.H2H%',
    },
    {
      id: 7,
      title: 'Labels.scramble.EA',
    },
  ];
};

export const finalStandingTableDataArray = [
  {
    id: 1,
    value: '',
  },
  {
    id: 2,
    value: '',
  },
  {
    id: 3,
    value: '',
  },
  {
    id: 4,
    value: '',
  },
  {
    id: 5,
    value: '',
  },
  {
    id: 6,
    value: '',
  },
  {
    id: 7,
    value: '',
  },
];

export const tableDataArray = [
  {
    id: 1,
    value: '',
  },
  {
    id: 2,
    value: '',
  },
  {
    id: 3,
    value: '',
  },
  {
    id: 4,
    value: '',
  },
  {
    id: 5,
    value: '',
  },
  {
    id: 6,
    value: '',
  },
];

export const maxGameNumber = Array.from({ length: Length.length15 }, (_, i) => {
  const maxPlayer = i + CountInt.count1;
  return { label: `${maxPlayer}`, value: maxPlayer };
});

export const paddlesCountData = [
  {
    id: '1',
    count: '13',
    heading: 'Games',
    subheading: `${SliderValues.DEFAULT} miles`,
  },
  {
    id: '2',
    count: '23',
    heading: 'Courts',
    subheading: `${SliderValues.DEFAULT} miles`,
  },
  { id: '3', count: '32', heading: 'Looking', subheading: 'to play' },
  { id: '4', count: '445', heading: 'Game', subheading: 'invites' },
  { id: '5', count: '', heading: 'Events', subheading: 'near me' },
  {
    id: '6',
    count: '64',
    heading: 'Clubs',
    subheading: `${SliderValues.DEFAULT} miles`,
  },
];

export const gameData = [
  {
    name: 'KOTC saturdays game',
    date: '11 Mar',
    time: '8:00 AM',
    location: 'Some Desc',
    city: 'City',
    country: 'Country',
    state: 'State',
    gameType: 'Scramble',
  },
  {
    name: 'Round robin on sunday',
    date: '15 Mar',
    time: '10:00 AM',
    location: 'Another Place',
    city: 'Another City',
    country: 'Another Country',
    state: 'Another State',
    gameType: 'Round robin',
  },
  {
    name: 'Scamble on friday',
    date: '15 Mar',
    time: '10:00 AM',
    location: 'Another Place',
    city: 'Another City',
    country: 'Another Country',
    state: 'Another State',
    gameType: 'King of the court',
  },
  {
    name: 'Kotc112 schedule thursday',
    date: '15 Mar',
    time: '10:00 AM',
    location: 'Another Place',
    city: 'Another City',
    country: 'Another Country',
    state: 'Another State',
    gameType: 'Round robin',
  },
];

export const courtAccessItems = [
  { id: 'free', name: 'Free' },
  { id: 'membership required', name: 'Membership Required' },
  {
    id: 'one entry fee + each time fee',
    name: 'One Entry Fee + Each Time Fee',
  },
  { id: 'fee each time', name: 'Fee Each Time' },
  { id: 'court rental only', name: 'Court Rental Only' },
];
export const courtPublicPrivateData = [
  {
    id: 'Public',
    label: 'Available to the Public ',
    isSelected: true,
    description: 'Example: a park or club with or without membership fees',
  },
  {
    id: 'Private',
    label: 'Private Courts',
    isSelected: false,
    description: 'Example: a court at someones home',
  },
];

export const clubOrCourtData = [
  {
    id: 1,
    label: 'This is a Club',
    description:
      'If this is a facility or there is a check-in desk to enter select this option',
    isClub: true,
    isSelected: true,
  },
  {
    id: 2,
    label: 'This is a Court',
    description: 'If this is a park, private court, etc. select this option',
    isClub: false,
    isSelected: false,
  },
];

export const dummyData = [
  { name: 'Dwaine Wright', address: 'New York, NY US', date: '3d', image: '' },
  { name: 'John Jones', address: 'New Hampton, NH', date: '4d', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Dwaine Wright', address: 'New York, NY US', date: '3d', image: '' },
  { name: 'John Jones', address: 'New Hampton, NH', date: '4d', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
  { name: 'Kate Perry', address: 'Costa Mesa, CA', date: '2w', image: '' },
];

export const filterClubOrCourtData = [
  {
    id: 'club',
    name: 'Club',
  },
  {
    id: 'court',
    name: 'Court',
  },
];

export const filterCourtNumber = [
  {
    id: 2,
    name: '2+',
    isChecked: false,
  },
  {
    id: 4,
    name: '4+',
    isChecked: false,
  },
  {
    id: 6,
    name: '6+',
    isChecked: false,
  },
  {
    id: 8,
    name: '8+',
    isChecked: false,
  },
  {
    id: 10,
    name: '10+',
    isChecked: false,
  },
  {
    id: 12,
    name: '12+',
    isChecked: false,
  },
];

export const TimeZones = [
  'UTC',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Moscow',
  'Asia/Kolkata',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Asia/Dubai',
  'Asia/Bangkok',
  'Asia/Seoul',
  'Australia/Sydney',
  'Australia/Perth',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
  'America/Vancouver',
  'America/Sao_Paulo',
  'America/Mexico_City',
  'America/Anchorage',
  'America/Phoenix',
  'Pacific/Honolulu',
  'Pacific/Auckland',
  'Pacific/Fiji',
  'Africa/Johannesburg',
  'Africa/Cairo',
  'Africa/Nairobi',
];
export const TimeZoneList = [
  {
    abbreviation: 'UTC',
    name: 'Coordinated Universal Time',
    utcOffset: '+00:00',
  },
  {
    abbreviation: 'GMT',
    name: 'Greenwich Mean Time',
    utcOffset: '+00:00',
  },
  {
    abbreviation: 'EST',
    name: 'Eastern Standard Time',
    utcOffset: '-05:00',
  },
  {
    abbreviation: 'EDT',
    name: 'Eastern Daylight Time',
    utcOffset: '-04:00',
  },
  {
    abbreviation: 'CST',
    name: 'Central Standard Time',
    utcOffset: '-06:00',
  },
  {
    abbreviation: 'CDT',
    name: 'Central Daylight Time',
    utcOffset: '-05:00',
  },
  {
    abbreviation: 'MST',
    name: 'Mountain Standard Time',
    utcOffset: '-07:00',
  },
  {
    abbreviation: 'MDT',
    name: 'Mountain Daylight Time',
    utcOffset: '-06:00',
  },
  {
    abbreviation: 'PST',
    name: 'Pacific Standard Time',
    utcOffset: '-08:00',
  },
  {
    abbreviation: 'PDT',
    name: 'Pacific Daylight Time',
    utcOffset: '-07:00',
  },
  {
    abbreviation: 'AKST',
    name: 'Alaska Standard Time',
    utcOffset: '-09:00',
  },
  {
    abbreviation: 'HST',
    name: 'Hawaii Standard Time',
    utcOffset: '-10:00',
  },
  {
    abbreviation: 'IST',
    name: 'Indian Standard Time',
    utcOffset: '+05:30',
  },
  {
    abbreviation: 'JST',
    name: 'Japan Standard Time',
    utcOffset: '+09:00',
  },
  {
    abbreviation: 'KST',
    name: 'Korea Standard Time',
    utcOffset: '+09:00',
  },
  {
    abbreviation: 'CST',
    name: 'China Standard Time',
    utcOffset: '+08:00',
  },
  {
    abbreviation: 'AWST',
    name: 'Australian Western Standard Time',
    utcOffset: '+08:00',
  },
  {
    abbreviation: 'AEST',
    name: 'Australian Eastern Standard Time',
    utcOffset: '+10:00',
  },
  {
    abbreviation: 'CET',
    name: 'Central European Time',
    utcOffset: '+01:00',
  },
  {
    abbreviation: 'CEST',
    name: 'Central European Summer Time',
    utcOffset: '+02:00',
  },
  {
    abbreviation: 'EET',
    name: 'Eastern European Time',
    utcOffset: '+02:00',
  },
  {
    abbreviation: 'BST',
    name: 'British Summer Time',
    utcOffset: '+01:00',
  },
];

export const SuffixList = [
  { label: '--', value: '' },
  { label: 'Jr', value: 'Jr' },
  { label: 'Sr', value: 'Sr' },
  { label: 'II', value: 'II' },
  { label: 'III', value: 'III' },
  { label: 'IV', value: 'IV' },
  { label: 'V', value: 'V' },
];
export const statusList = [
  {
    id: 'playing',
    label: 'Playing',
    isSelected: false,
    description: '',
  },
  {
    id: 'NotPlaying',
    label: 'Not Playing',
    isSelected: false,
    description: '',
  },
  {
    id: 'Waitlisted',
    label: 'Waitlist',
    isSelected: false,
    description: '',
  },
  {
    id: 'Pending',
    label: 'No Reply',
    isSelected: false,
    description: '',
  },
];
export const gameCompletedStatusList = [
  {
    id: 'playing',
    label: 'Played',
    isSelected: false,
    description: '',
  },
  {
    id: 'NotPlaying',
    label: 'Not Played',
    isSelected: false,
    description: '',
  },
  {
    id: 'Waitlisted',
    label: 'Waitlisted',
    isSelected: false,
    description: '',
  },
  {
    id: 'Pending',
    label: 'Not Replied',
    isSelected: false,
    description: '',
  },
];

export const RatingRange = ['2.0', '3.0', '3.0', '4.0', '5.0', '5.5', '5.5+'];

export const tabsForCourtInfo = [
  { id: CourtDetailTabsEnum.details, label: 'Details', icon: <CourtDetail /> },
  {
    id: CourtDetailTabsEnum.schedule,
    label: 'Schedule',
    icon: <CourtSchedule />,
  },
  { id: CourtDetailTabsEnum.chat, label: 'Chat', icon: <CourtChat /> },
];

export const scheduleCourt = [
  {
    ID: 1,
    location_id: 15373,
    court_id: 0,
    day: 'Sunday',
    start_time: '08:54',
    end_time: '22:08',
    description: 'availability description',
    play_type: 'Public',
    created_at: '2024-11-04T08:16:28.59Z',
    updated_at: '2024-11-04T08:16:28.59Z',
    deleted_at: null,
  },
  {
    ID: 2,
    location_id: 15373,
    court_id: 0,
    day: 'Monday',
    start_time: '08:54',
    end_time: '22:08',
    description: 'availability description',
    play_type: 'Public',
    created_at: '2024-11-04T08:16:28.59Z',
    updated_at: '2024-11-04T08:16:28.59Z',
    deleted_at: null,
  },
  {
    ID: 3,
    location_id: 15373,
    court_id: 0,
    day: 'Tuesday',
    start_time: '08:54',
    end_time: '22:08',
    description: 'availability description',
    play_type: 'Public',
    created_at: '2024-11-04T08:16:28.59Z',
    updated_at: '2024-11-04T08:16:28.59Z',
    deleted_at: null,
  },
  {
    ID: 4,
    location_id: 15373,
    court_id: 0,
    day: 'Wednesday',
    start_time: '08:54',
    end_time: '22:08',
    description: 'availability description',
    play_type: 'Public',
    created_at: '2024-11-04T08:16:28.59Z',
    updated_at: '2024-11-04T08:16:28.59Z',
    deleted_at: null,
  },
  {
    ID: 5,
    location_id: 15373,
    court_id: 0,
    day: 'Thursday',
    start_time: '08:54',
    end_time: '22:08',
    description: 'availability description',
    play_type: 'Public',
    created_at: '2024-11-04T08:16:28.59Z',
    updated_at: '2024-11-04T08:16:28.59Z',
    deleted_at: null,
  },
  {
    ID: 6,
    location_id: 15373,
    court_id: 0,
    day: 'Friday',
    start_time: '08:54',
    end_time: '22:08',
    description: 'availability description',
    play_type: 'Public',
    created_at: '2024-11-04T08:16:28.59Z',
    updated_at: '2024-11-04T08:16:28.59Z',
    deleted_at: null,
  },
];

export const daysOfWeek = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
export const months = [
  { label: 'Jan', value: 1 },
  { label: 'Feb', value: 2 },
  { label: 'Mar', value: 3 },
  { label: 'Apr', value: 4 },
  { label: 'May', value: 5 },
  { label: 'Jun', value: 6 },
  { label: 'Jul', value: 7 },
  { label: 'Aug', value: 8 },
  { label: 'Sep', value: 9 },
  { label: 'Oct', value: 10 },
  { label: 'Nov', value: 11 },
  { label: 'Dec', value: 12 },
];
export const days = [
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 8 },
  { label: '9', value: 9 },
  { label: '10', value: 10 },
  { label: '11', value: 11 },
  { label: '12', value: 12 },
  { label: '13', value: 13 },
  { label: '14', value: 14 },
  { label: '15', value: 15 },
  { label: '16', value: 16 },
  { label: '17', value: 17 },
  { label: '18', value: 18 },
  { label: '19', value: 19 },
  { label: '20', value: 20 },
  { label: '21', value: 21 },
  { label: '22', value: 22 },
  { label: '23', value: 23 },
  { label: '24', value: 24 },
  { label: '25', value: 25 },
  { label: '26', value: 26 },
  { label: '27', value: 27 },
  { label: '28', value: 28 },
  { label: '29', value: 29 },
  { label: '30', value: 30 },
  { label: '31', value: 31 },
];

export const years = [
  { label: '2025', value: 2025 },
  { label: '2024', value: 2024 },
  { label: '2023', value: 2023 },
  { label: '2022', value: 2022 },
  { label: '2021', value: 2021 },
  { label: '2020', value: 2020 },
  { label: '2019', value: 2019 },
  { label: '2018', value: 2018 },
  { label: '2017', value: 2017 },
  { label: '2016', value: 2016 },
  { label: '2015', value: 2015 },
  { label: '2014', value: 2014 },
  { label: '2013', value: 2013 },
  { label: '2012', value: 2012 },
  { label: '2011', value: 2011 },
  { label: '2010', value: 2010 },
  { label: '2009', value: 2009 },
  { label: '2008', value: 2008 },
  { label: '2007', value: 2007 },
  { label: '2006', value: 2006 },
  { label: '2005', value: 2005 },
  { label: '2004', value: 2004 },
  { label: '2003', value: 2003 },
  { label: '2002', value: 2002 },
  { label: '2001', value: 2001 },
  { label: '2000', value: 2000 },
  { label: '1999', value: 1999 },
  { label: '1998', value: 1998 },
  { label: '1997', value: 1997 },
  { label: '1996', value: 1996 },
  { label: '1995', value: 1995 },
  { label: '1994', value: 1994 },
  { label: '1993', value: 1993 },
  { label: '1992', value: 1992 },
  { label: '1991', value: 1991 },
  { label: '1990', value: 1990 },
  { label: '1989', value: 1989 },
  { label: '1988', value: 1988 },
  { label: '1987', value: 1987 },
  { label: '1986', value: 1986 },
  { label: '1985', value: 1985 },
  { label: '1984', value: 1984 },
  { label: '1983', value: 1983 },
  { label: '1982', value: 1982 },
  { label: '1981', value: 1981 },
  { label: '1980', value: 1980 },
  { label: '1979', value: 1979 },
  { label: '1978', value: 1978 },
  { label: '1977', value: 1977 },
  { label: '1976', value: 1976 },
  { label: '1975', value: 1975 },
  { label: '1974', value: 1974 },
  { label: '1973', value: 1973 },
  { label: '1972', value: 1972 },
  { label: '1971', value: 1971 },
  { label: '1970', value: 1970 },
  { label: '1969', value: 1969 },
  { label: '1968', value: 1968 },
  { label: '1967', value: 1967 },
  { label: '1966', value: 1966 },
  { label: '1965', value: 1965 },
  { label: '1964', value: 1964 },
  { label: '1963', value: 1963 },
  { label: '1962', value: 1962 },
  { label: '1961', value: 1961 },
  { label: '1960', value: 1960 },
  { label: '1959', value: 1959 },
  { label: '1958', value: 1958 },
  { label: '1957', value: 1957 },
  { label: '1956', value: 1956 },
  { label: '1955', value: 1955 },
  { label: '1954', value: 1954 },
  { label: '1953', value: 1953 },
  { label: '1952', value: 1952 },
  { label: '1951', value: 1951 },
  { label: '1950', value: 1950 },
  { label: '1949', value: 1949 },
  { label: '1948', value: 1948 },
  { label: '1947', value: 1947 },
  { label: '1946', value: 1946 },
  { label: '1945', value: 1945 },
  { label: '1944', value: 1944 },
  { label: '1943', value: 1943 },
  { label: '1942', value: 1942 },
  { label: '1941', value: 1941 },
  { label: '1940', value: 1940 },
  { label: '1939', value: 1939 },
  { label: '1938', value: 1938 },
  { label: '1937', value: 1937 },
  { label: '1936', value: 1936 },
  { label: '1935', value: 1935 },
  { label: '1934', value: 1934 },
  { label: '1933', value: 1933 },
  { label: '1932', value: 1932 },
  { label: '1931', value: 1931 },
  { label: '1930', value: 1930 },
  { label: '1929', value: 1929 },
  { label: '1928', value: 1928 },
  { label: '1927', value: 1927 },
  { label: '1926', value: 1926 },
  { label: '1925', value: 1925 },
];
export const notificationsData = [
  {
    date: new Date().toISOString(),
    title:
      'Jason Santerre invited you to play on Sat Jan 21 at 9:00AM EST at [Venue Title].',
    userImage: 'https://randomuser.me/api/portraits/men/1.jpg',
    type: 'like',
    isOpened: false,
  },
  {
    date: new Date().toISOString(),
    title: 'You have a new Friend request from Jason Santerre ',
    userImage: 'https://randomuser.me/api/portraits/women/2.jpg',
    type: 'Invite',
    isOpened: false,
  },
  {
    date: new Date().toISOString(),
    title:
      'You have a new message from Jason Santerre: “Are you playing tomorrow?”',
    userImage: 'https://randomuser.me/api/portraits/men/3.jpg',
    type: 'follow',
    isOpened: false,
  },
  {
    date: new Date().toISOString(),
    title: 'Pending: Confirm scores from Sat Jan 21 at 9:00AM EST.',
    userImage: 'https://randomuser.me/api/portraits/women/4.jpg',
    type: 'share',
    isOpened: true,
  },
  {
    date: new Date().toISOString(),
    title:
      "Reminder: You're scheduled to play on Sat Jan 21 at 9:00AM EST at Sunset Courts.",
    userImage: 'https://randomuser.me/api/portraits/men/5.jpg',
    type: 'tag',
    isOpened: true,
  },
  {
    date: new Date().toISOString(),
    title: '[Game Day Title] on Sat Jan 21 at 9:00AM EST has been canceled.',
    userImage: 'https://randomuser.me/api/portraits/women/6.jpg',
    type: 'mention',
    isOpened: true,
  },
  {
    date: '2025-05-20T10:15:00.000Z',
    title:
      'Game time changed: [Game Day Title] now starts at 11:00 AM instead of 10:00 AM.',
    userImage: 'https://randomuser.me/api/portraits/men/7.jpg',
    type: 'like',
    isOpened: true,
  },
  {
    date: '2025-05-19T14:25:00.000Z',
    title:
      'Updated location: [Game Day Title] will take place at [Venue Title].',
    userImage: 'https://randomuser.me/api/portraits/women/8.jpg',
    type: 'request',
    isOpened: true,
  },
  {
    date: '2025-05-18T09:45:00.000Z',
    title:
      "Reminder: You're scheduled to play on Sat Jan 21 at 9:00AM EST at Sunset Courts.",
    userImage: 'https://randomuser.me/api/portraits/men/9.jpg',
    type: 'comment',
    isOpened: true,
  },
  {
    date: '2025-05-17T11:00:00.000Z',
    title:
      'Updated location: [Game Day Title] will take place at [Venue Title].',
    userImage: 'https://randomuser.me/api/portraits/women/10.jpg',
    type: 'mention',
    isOpened: true,
  },
  {
    date: '2025-05-16T16:20:00.000Z',
    title:
      "You're now on the Playing list for [Game Day Title] on Jan 21 at 9:00 AM EST at [Venue Title]!",
    userImage: 'https://randomuser.me/api/portraits/men/11.jpg',
    type: 'reaction',
    isOpened: true,
  },
];

export const notificationSettingsListData: NotificationSettingListProps[] = [
  {
    id: 1,
    key: 'game_requests',
    title: 'Labels.notification.friendRequests',
    isToggled: false,
  },
  {
    id: 2,
    key: 'game_day_invites',
    title: 'Labels.notification.gameDayInvite',
    isToggled: false,
  },
  {
    id: 3,
    key: 'game_day_reminders',
    title: 'Labels.notification.gameDayReminders',
    isToggled: false,
  },
  {
    id: 4,
    key: 'game_day_updates',
    title: 'Labels.notification.gameDayUpdates',
    isToggled: false,
  },
  {
    id: 5,
    key: 'pending_scores',
    title: 'Labels.notification.pendingScores',
    isToggled: false,
  },
  {
    id: 6,
    key: 'score_entries',
    title: 'Labels.notification.scoreEntries',
    isToggled: false,
  },
];

export const homeFeedTabs = [
  { id: 1, label: HomeFeedTabs.NEWS, route: 'NewsScreen' },
  { id: 2, label: HomeFeedTabs.DEALS, route: 'DealsScreen' },
  { id: 3, label: HomeFeedTabs.EVENTS, route: 'EventsScreen' },
  { id: 4, label: HomeFeedTabs.MY_GAMES, route: 'MyGamesScreen' },
  { id: 5, label: HomeFeedTabs.MY_INVITES, route: 'MyInvitesScreen' },
  { id: 6, label: HomeFeedTabs.MY_SCHEDULE, route: 'MyScheduleScreen' },
  { id: 7, label: HomeFeedTabs.ALL_GAMES, route: 'AllGames' },
  { id: 8, label: HomeFeedTabs.ALL_COURTS_CLUBS, route: 'AllCourts' },
  { id: 9, label: HomeFeedTabs.LOOKING_TO_PLAY, route: 'Lookingtoplay' },
  { id: 10, label: HomeFeedTabs.FIND_FRIENDS, route: 'FindFriends' },
];

export const gameInviteTabs = [
  { id: 1, label: 'Selected', route: 'Selected' },
  { id: 2, label: 'Pickleball.com', route: 'Pickleball.com' },
  { id: 3, label: 'Phone', route: 'Phone' },
  { id: 4, label: 'Frequent Players', route: 'Frequent Players' },
  { id: 5, label: 'Friends', route: 'Friends' },
  { id: 6, label: 'Private Groups', route: 'Private Groups' },
];

// This is for hours 1 - 72
export const hoursData = Array.from({ length: 72 }, (_, i) => {
  const hour = i + 1;
  return {
    label: `${hour} hours`,
    value: `${hour}`,
  };
});

// This is for hours 0 - 72
export const threeDayHoursDropdown = Array.from({ length: 73 }, (_, i) => {
  const hour = i;
  return {
    label: `${hour} hours`,
    value: `${hour}`,
  };
});

export const minutesData = [0, 15, 30, 45].map(min => ({
  label: `${min} minutes`,
  value: `${min}`,
}));

export const zeroMinutesData = [0].map(min => ({
  label: `${min} minutes`,
  value: `${min}`,
}));

export const futureYears = [
  { label: '2025', value: 2025 },
  { label: '2026', value: 2026 },
];

export const dummyManageInvites = {
  results: {
    invited_players: [
      {
        uuid: '359b4d7a-d9aa-417f-90b9-3a3620c6a544',
        first_name: 'Sindhu',
        last_name: 'Sindhu',
        middle_name: '',
        name_suffix: '',
        age: 0,
        gender: 'F',
        profile_image: '',
        city: '',
        state_abbreviation: '',
        country_abbreviation: 'IND',
        dupr_id: '',
        rating_singles: 2,
        rating_doubles: 2,
        rating_skinny_singles: 2,
        send_text_alerts: false,
        phone: '*********8519',
        is_invited: false,
        type: 'pickleball',
      },
      {
        uuid: 'a4963c86-8f42-46cc-bac6-7f7174b03667',
        first_name: 'Chathru',
        last_name: 'N.',
        middle_name: 'avi',
        name_suffix: 'II',
        age: 0,
        gender: 'F',
        profile_image: '',
        city: 'thogaimalai',
        state_abbreviation: 'NY',
        country_abbreviation: 'USA',
        dupr_id: '',
        rating_singles: 3,
        rating_doubles: 3,
        rating_skinny_singles: 3,
        send_text_alerts: true,
        phone: '*********7028',
        is_invited: false,
        type: 'pickleball',
      },
      {
        type: 'phone',
        contact_email: 'tanima.halder@pickleballs.com',
        contact_phone: '',
        first_name: 'Tanima',
        last_name: '',
        uuid: '22D93256-A297-4231-A2AA-675738D01B63:ABPerson',
      },
      {
        type: 'phone',
        contact_email: '',
        contact_phone: '8885555512',
        first_name: 'John',
        last_name: 'Appleseed',
        uuid: '410FE041-5C4E-48DA-B4DE-04C15EA3DBAC',
      },
    ],
    groups: [
      {
        id: 357,
        created_by_uuid: '8be5e2a7-4667-4833-95be-6f2ece83cca1',
        group_name: 'New group',
        group_image: '',
        created_at: '2025-06-09T11:13:26Z',
        updated_at: '2025-06-09T11:13:26Z',
        channel_url: '',
        members: null,
        member_images: [],
      },
      {
        id: 358,
        created_by_uuid: '8be5e2a7-4667-4833-95be-6f2ece83cca1',
        group_name: 'New group1',
        group_image: '',
        created_at: '2025-06-09T11:13:36Z',
        updated_at: '2025-06-09T11:13:36Z',
        channel_url: '',
        members: null,
        member_images: [],
      },
      {
        id: 359,
        created_by_uuid: '8be5e2a7-4667-4833-95be-6f2ece83cca1',
        group_name: 'New group3',
        group_image: '',
        created_at: '2025-06-09T11:13:47Z',
        updated_at: '2025-06-09T11:13:47Z',
        channel_url: '',
        members: null,
        member_images: [],
      },
    ],
  },
};

export const tierManageTabs = [
  { id: 1, label: 'Invited (0)', route: 'Selected' },
  { id: 2, label: 'Private Groups (0)', route: 'Private Groups' },
];

export const dummyManageInvitesGroups = [
  {
    id: 357,
    created_by_uuid: '8be5e2a7-4667-4833-95be-6f2ece83cca1',
    group_name: 'New group',
    group_image: '',
    created_at: '2025-06-09T11:13:26Z',
    updated_at: '2025-06-09T11:13:26Z',
    channel_url: '',
    members: null,
    member_images: [
      'https://pbgo-io.b-cdn.net/profile-images/1fe08c59-c9a1-43db-852b-3faf18d42743/llrrfv2vfj.jpg',
      '',
    ],
  },
  {
    id: 358,
    created_by_uuid: '8be5e2a7-4667-4833-95be-6f2ece83cca1',
    group_name: 'New group1',
    group_image: '',
    created_at: '2025-06-09T11:13:36Z',
    updated_at: '2025-06-09T11:13:36Z',
    channel_url: '',
    members: null,
    member_images: [
      'https://pbgo-io.b-cdn.net/profile-images/1fe08c59-c9a1-43db-852b-3faf18d42743/llrrfv2vfj.jpg',
    ],
  },
  {
    id: 359,
    created_by_uuid: '8be5e2a7-4667-4833-95be-6f2ece83cca1',
    group_name: 'New group3',
    group_image: '',
    created_at: '2025-06-09T11:13:47Z',
    updated_at: '2025-06-09T11:13:47Z',
    channel_url: '',
    members: null,
    member_images: [],
  },
];
