import { FilterType } from "@enums/ENUM";

export const GameFilterData = [
    {
      slug: FilterType.COURTS_TYPE,
      title: 'Courts',
      content: [
        { title: 'All', isSelected: false },
        { title: 'Favourites', isSelected: false },
      ],
    },
    {
      slug: FilterType.GAME_INVITE_TYPE,
      title: 'Invite',
      content: [
        { title: 'Public', isSelected: false },
        { title: 'Private', isSelected: false },
        { title: 'Open play', isSelected: false },
      ],
    },
    {
      slug: FilterType.GAME_FORMAT,
      title: 'Format',
      content: [
        { title: 'Singles', isSelected: false },
        { title: 'Doubles', isSelected: false },
        { title: 'Practice', isSelected: false },
        { title: 'Drills', isSelected: false },
      ],
    },
    {
      slug: FilterType.SKILL_LEVELS,
      title: 'Skill Level',
      content: []
    }
  ];