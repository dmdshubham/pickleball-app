import Lines from '@assets/images/lines';
import Nets from '@assets/images/nets';
import PermenantLines from '@assets/images/permenantLines';
import Surfaces from '@assets/images/surface';
import {
  Community,
  CalendarYellow,
  UserYellow,
  Tournaments_near,
} from '@assets/images';
import { ChatEnum, GameType, ProfileEnum, SliceNames } from '@constants/common';
import { Labels } from '@constants/labels';
import MemberIcon from '@assets/images/members';
import ChatGameIcon from '@assets/images/chatGameIcon';
import ChatCourtsIcon from '@assets/images/chatCourtsIcon';
import LeaveIcon from '@assets/images/leaveIcon';
import { PaddleNewsCardProps } from '@screens/PaddlePassport/types';
import ShareYellowIcon from '@assets/images/ShareYellowIcon';
import UnfollowIcon from '@assets/images/unfollowIcon';
import BlockIcon from '@assets/images/blockIcon';
import ReportIcon from '@assets/images/reportIcon';

export const CourtsListSetStatus = [
  {
    name: 'All favourite courts',
    isChecked: false,
  },
  {
    name: 'Santa Barbara Municipal Tennis & Pickleball Courts',
    isChecked: false,
  },
  {
    name: 'Eureka Valley Rec Center',
    isChecked: false,
  },
];

export const AvailableTimeSetStatus = [
  {
    name: 'All my available times',
    isChecked: false,
  },
  {
    name: 'MON 5:00 PM - 6:00 PM',
    isChecked: false,
  },
  {
    name: 'THU 7:00 AM - 7:30 AM',
    isChecked: false,
  },
];

export const FavCourtsList = [
  {
    name: 'Windward Lake Club',
    isChecked: false,
  },
  {
    name: 'Santa Barbara Municipal Tennis & Pickleball Courts',
    isChecked: false,
  },
  {
    name: 'Eureka Valley Rec Center',
    isChecked: false,
  },
];

export const AvailableTimeList = [
  {
    name: 'MON 5:00 PM - 6:00 PM',
    isChecked: false,
  },
  {
    name: 'THU 5:00 PM - 6:00 PM',
    isChecked: false,
  },
  {
    name: 'THU 5:00 PM - 6:00 PM',
    isChecked: false,
  },
];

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
    startDate: '29 May',
    endDate: '2 June',
    address: 'Oasis Tennis Club',
  },
  {
    title: 'CIBC Texas Open',
    startDate: '29 May',
    endDate: '2 June',
    address: 'Oasis Tennis Club',
  },
  {
    title: 'CIBC Texas Open',
    startDate: '29 May',
    endDate: '2 June',
    address: 'Oasis Tennis Club',
  },
];

export const NewsDummyList = [
  {
    title: 'By the numbers: Wednesday in Atlanta',
    date: 'May 15, 2024',
    time: '5min read',
  },
];

export const SinglesNewsDummyList = [
  {
    type: GameType.DRILLS,
    levelRange: '2.0-3.0',
    date: 'Sat, 13 April',
    time: '9:00am - 10:00am',
    address: 'Loews Hotels Coronado Bay Resort',
    players: '3/4 players',
  },
  {
    type: GameType.DOUBLES,
    levelRange: '2.0-3.0',
    date: 'Sat, 13 April',
    time: '9:00am - 10:00am',
    address: 'Loews Hotels Coronado Bay Resort',
    players: '3/4 players',
  },
  {
    type: GameType.PRACTICE,
    levelRange: '2.0-3.0',
    date: 'Sat, 13 April',
    time: '9:00am - 10:00am',
    address: 'Loews Hotels Coronado Bay Resort',
    players: '3/4 players',
  },
  {
    type: GameType.SINGLES,
    levelRange: '2.0-3.0',
    date: 'Sat, 13 April',
    time: '9:00am - 10:00am',
    address: 'Loews Hotels Coronado Bay Resort',
    players: '3/4 players',
  },
];

export const SelectCourtsList = [
  {
    title: 'Your Favourite Courts',
    data: [
      {
        name: 'Windward Lake Club',
        isChecked: false,
      },
      {
        name: 'Santa Barbara Municipal Tennis & Pickleball Courts',
        isChecked: false,
      },
      {
        name: 'Eureka Valley Rec Center',
        isChecked: false,
      },
    ],
  },
  {
    title: 'Recent Courts',
    data: [
      {
        name: 'Windward Lake Club',
        isChecked: false,
      },
      {
        name: 'Santa Barbara Municipal Tennis & Pickleball Courts',
        isChecked: false,
      },
    ],
  },
  {
    title: 'All Nearby Courts',
    data: [
      {
        name: 'Windward Lake Club',
        isChecked: false,
      },
      {
        name: 'Santa Barbara Municipal Tennis & Pickleball Courts',
        isChecked: false,
      },
    ],
  },
];

export const AboutCourtList = [
  {
    name: 'Indoor Court',
    isChecked: false,
  },
  {
    name: 'Outdoor Court',
    isChecked: false,
  },
  {
    name: 'Hard Surface',
    isChecked: false,
  },
  {
    name: 'Permanent Nets',
    isChecked: false,
  },
  {
    name: 'Permanent Lines',
    isChecked: false,
  },
];

export const AmenitiesList = [
  {
    name: 'Restrooms',
    isChecked: false,
  },
  {
    name: 'Water',
    isChecked: false,
  },
  {
    name: 'Free WiFi',
    isChecked: false,
  },
];

export const locationsData = [
  {
    name: 'New York',
    coordinates: { latitude: 40.712776, longitude: -74.005974 },
  },
  {
    name: 'Los Angeles',
    coordinates: { latitude: 34.052235, longitude: -118.243683 },
  },
  {
    name: 'San Francisco',
    coordinates: { latitude: 37.774929, longitude: -122.419418 },
  },
  {
    name: 'Las Vegas',
    coordinates: { latitude: 36.169941, longitude: -115.139832 },
  },
  {
    name: 'Chicago',
    coordinates: { latitude: 41.878113, longitude: -87.629799 },
  },
  {
    name: 'Miami',
    coordinates: { latitude: 25.761681, longitude: -80.191788 },
  },
  { name: 'Mexico', coordinates: { latitude: 34.2723, longitude: -118.2424 } },
  {
    name: 'Seattle',
    coordinates: { latitude: 47.606209, longitude: -122.332069 },
  },
];

export const courtItems = [
  { id: '1', title: 'Outdoor courts', icon: <Lines /> },
  { id: '2', title: 'Hard Surfaces', icon: <Surfaces /> },
  { id: '1', title: 'Permanent Nets', icon: <Nets /> },
  { id: '2', title: 'Permanent lines', icon: <PermenantLines /> },
];

export const SignUpModalList = [
  {
    title: 'Join the community!',
    desc: 'Join groups, chats and games or create your own.',
    icon: <Community />,
  },
  {
    title: 'Game requests',
    desc: 'Get invited to games through your friends, groups and chats.',
    icon: <Tournaments_near />,
  },
  {
    title: 'Invite Friends',
    desc: 'View their availability and organise games that suit their schedules.',
    icon: <UserYellow />,
  },
  {
    title: 'Personal Calendar',
    desc: 'View your upcoming/past games.',
    icon: <CalendarYellow />,
  },
];

export const ProfileImages = ['', '', ''];

export const DummyUserImage =
  'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg';

export const GameMemberList = [
  {
    userId: 1,
    ratings: '2.0',
    profileImage:
      'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
    userName: 'Abhishek Agrawal',
  },
  {
    userId: 2,
    ratings: '3.0',
    profileImage:
      'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
    userName: 'Sagar Chavan',
  },
  {
    userId: 3,
    ratings: '2.5',
    profileImage:
      'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
    userName: 'Lovepreet',
  },
  {
    userId: 4,
    ratings: '2.5',
    profileImage:
      'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
    userName: 'Lovepreet',
  },
];

export const InviteFriendsList = [
  {
    userDetails: {
      userId: 1,
      ratings: '2.0',
      profileImage:
        'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
      userName: 'Abhishek Agrawal',
    },
    isSelected: true,
    isAlreadySelected: false,
  },
  {
    userDetails: {
      userId: 2,
      ratings: '3.0',
      profileImage:
        'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
      userName: 'Sagar Chavan',
    },
    isSelected: false,
    isAlreadySelected: false,
  },
  {
    userDetails: {
      userId: 3,
      ratings: '2.5',
      profileImage:
        'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
      userName: 'Lovepreet',
    },
    isSelected: true,
    isAlreadySelected: true,
  },
  {
    userDetails: {
      userId: 4,
      ratings: '5',
      profileImage:
        'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg',
      userName: 'Abhi',
    },
    isSelected: true,
    isAlreadySelected: true,
  },
];

export const InviteGroupList = [
  {
    groupName: 'Ace Bouncers',
    groupId: '1',
  },
  {
    groupName: 'Group 2',
    groupId: '2',
  },
  {
    groupName: 'Group 3',
    groupId: '3',
  },
  {
    groupName: 'Group 4',
    groupId: '4',
  },
  {
    groupName: 'Group 5',
    groupId: '5',
  },
  {
    groupName: 'Group 6',
    groupId: '6',
  },
  {
    groupName: 'Group 7',
    groupId: '7',
  },
];

export const InvitedMembers = ['Abhishek', 'Lovepreet'];

export const GameInviteLink = 'pickleballgo://joingame/';
export const GroupInviteLink = 'pickleballgo://joinGroup/';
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

export const SubscriptionList = [
  { label: 'Weekly', monthly: '$12/month', totalAmt: '$3.99/week' },
  { label: 'Yearly', monthly: '$5/month', totalAmt: '$69.99/year' },
  { label: 'Monthly', monthly: '$9.99/mo' },
];

const { note1, note2, note3, note4, note5, note6, note7, note8 } =
  Labels.myAccount.subscriptionScreen;
export const PlanList = [
  note1,
  note2,
  note3,
  note4,
  note5,
  note6,
  note7,
  note8,
];

export const SubscriptionToggleBtnData = {
  day: '7-Day',
  trial: 'Free Trial',
  amount: 'then $9.99/month',
};
export const createdGameInfo = {
  formate: 'Doubles 2.0-3.0',
  date: 'Sat, 13 April \n9:00am - 10:00am',
  gameDetail: 'Loews Hotels Coronado Bay Resort . Private . 4 players',
};

export const groupSettingsMenu = [
  {
    icon: <MemberIcon />,
    label: 'Labels.chatFeed.members',
    subtitle: Labels.chatFeed.subtitle,
    key: ChatEnum.members,
  },
  {
    icon: <ChatGameIcon />,
    label: 'Labels.exploreScreen.Game',
    key: ChatEnum.game,
  },
  {
    icon: <ChatCourtsIcon strokeWidth={2} />,
    label: 'Labels.exploreScreen.Courts',
    key: SliceNames.courts,
  },
  {
    icon: <LeaveIcon />,
    label: 'Labels.chatFeed.leaveGroup',
    key: ChatEnum.leaveGroup,
  },
];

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
      id: 2,
      game_format: 'Skinny Singles',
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
    profileUrl: '',
    inviteAccepted: true,
    userId: 'user_1234560',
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

export const ProfileUserData = {
  name: 'Karen Hudson',
  country: 'New York, USA',
  matches: '57',
  followers: '14',
  following: '32',
};

export const profileMoreOptionData = [
  {
    id: '1',
    icon: <ShareYellowIcon />,
    label: Labels.contacts.share,
    key: ProfileEnum.share,
  },
  {
    id: '2',
    icon: <UnfollowIcon />,
    label: Labels.contacts.unfollow,
    key: ProfileEnum.unfollow,
  },
  {
    id: '3',
    icon: <BlockIcon />,
    label: Labels.contacts.block,
    key: ProfileEnum.block,
  },
  {
    id: '4',
    icon: <ReportIcon />,
    label: Labels.contacts.report,
    key: ProfileEnum.report,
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

export const DummyChannelId =
  'sendbird_group_channel_206441_dd209f9d579d38e93373f7340e3f4439725d7d4c';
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
