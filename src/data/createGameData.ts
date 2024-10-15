import { NewGame, NewGroup } from "@enums/ENUM";

export const CreateGameData = [
  {
    slug: NewGame.PLAYERS,
    title: 'Players',
    content: [
      { title: 'Mens', isSelected: false },
      { title: 'Womens', isSelected: false },
      { title: 'Mixed', isSelected: false },
      { title: 'Co-ed', isSelected: false },
    ],
  },
  {
    slug: NewGame.FORMAT,
    title: 'Format',
    content: [
      { title: 'Singles', isSelected: false },
      { title: 'Doubles', isSelected: false },
      { title: 'Practice', isSelected: false },
      { title: 'Drills', isSelected: false },
    ],
  },
];

export const CreateGameTypeData = [
  {
    slug: NewGame.GAME_TYPE,
    title: '',
    content: [
      { title: 'Public', isSelected: false },
      { title: 'Private', isSelected: false },
    ],
  }
];

export const GroupFormats = [
  {
    slug: NewGroup.GROUP_FORMAT,
    title: '',
    content: [
      { title: 'All', isSelected: false },
      { title: 'Singles', isSelected: false },
      { title: 'Doubles', isSelected: false },
      { title: 'Practice', isSelected: false },
      { title: 'Drills', isSelected: false }
    ],
  }
];

export const CreateGroupTypeData = [
  {
    slug: NewGroup.GROUP_TYPE,
    title: '',
    content: [
      { title: 'Public', isSelected: false },
      { title: 'Private', isSelected: false },
    ],
  }
];