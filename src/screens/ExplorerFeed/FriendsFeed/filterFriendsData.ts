import { FilterType } from '@enums/ENUM';

export const FriendsFilterData = [
  {
    slug: FilterType.COURTS_TYPE,
    title: 'Courts',
    content: [
      { title: 'All', isSelected: true },
      { title: 'Favourites', isSelected: false },
    ],
  },
  {
    slug: FilterType.GAME_INVITE_TYPE,
    title: 'Invite',
    content: [
      { title: 'Public', isSelected: true },
      { title: 'Private', isSelected: false },
      { title: 'Open play', isSelected: false },
    ],
  },
  {
    slug: FilterType.GAME_FORMAT,
    title: 'Format',
    content: [
      { title: 'Singles', isSelected: false },
      { title: 'Doubles', isSelected: true },
      { title: 'Practice', isSelected: false },
      { title: 'Drills', isSelected: false },
    ],
  },
  {
    slug: FilterType.SKILL_LEVELS,
    title: 'Skill Level',
    content: [],
  },
];

export const FirendsWantToPlayList = [
  {
    name: 'Susan',
    gameType: 'doubles',
    day: 'Today',
    time: '5:00pm',
    rating: '4.5',
    favCourt: 'Eureka Valley Rec Center ',
  },
  {
    name: 'Anne',
    gameType: 'drills',
    day: 'Tomorrow',
    time: '6:00pm',
    rating: '3.5',
    favCourt: 'Eureka Valley Rec Center ',
  },
  {
    name: 'Karen',
    gameType: 'singles',
    day: '16 April',
    time: '8:00am',
    rating: '2.5',
    favCourt: 'Eureka Valley Rec Center ',
  },
  // {
  //   name: 'Dwaine',
  //   gameType: 'singles',
  //   day: '16 April',
  //   time: '8:00am',
  //   favCourt: 'Eureka Valley Rec Center ',
  // },
];

export const FriendsPlayingList = [
  { name: 'Susan', favCourt: 'Eureka Valley Rec Center ' },
  { name: 'Anne', favCourt: 'Eureka Valley Rec Center ' },
  { name: 'Dwaine', favCourt: 'Eureka Valley Rec Center ' },
];
