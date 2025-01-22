import { FilterType } from "@enums/ENUM";

export const GameFilterData = [
    {
      slug: FilterType.COURTS_TYPE,
      title: 'Courts',
      apiKey: 'courts',
      content: [
        { title: 'All', isSelected: false, apiValue: 'all' },
        { title: 'Favourites', isSelected: false, apiValue: 'fav' },
      ],
    },
    {
      slug: FilterType.GAME_INVITE_TYPE,
      title: 'Invite',
      apiKey: 'invite',
      content: [
        { title: 'Public', isSelected: false, apiValue: 'public' },
        { title: 'Private', isSelected: false, apiValue: 'private' },
        // { title: 'Open play', isSelected: false,  apiValue: ''  }, // Removed for now
      ],
    },
    {
      slug: FilterType.GAME_FORMAT,
      title: 'Format',
      apiKey: 'format_ids',
      content: [
        { title: 'Singles', isSelected: false, apiValue: '1' },
        { title: 'Doubles', isSelected: false, apiValue: '3' },
        { title: 'Practice', isSelected: false, apiValue: '4' },
        { title: 'Drills', isSelected: false, apiValue: '5' },
      ],
    },
    {
      slug: FilterType.SKILL_LEVELS,
      title: 'Skill Level',
      content: []
    }
  ];