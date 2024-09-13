export const filterCourtsData = [
  {
    slug: 'court',
    title: 'Only show courts',
    content: [
      { title: 'Any', isSelected: true },
      { title: 'Indoor', isSelected: false },
      { title: 'Outdoor', isSelected: false },
    ],
  },
  {
    slug: 'nets',
    title: 'Nets',
    content: [
      { title: 'Any', isSelected: true },
      { title: 'Permanent nets', isSelected: false },
      { title: 'BYO/Tennis nets', isSelected: false },
    ],
  },
  {
    slug: 'type',
    title: 'Court Type',
    content: [
      { title: 'Any', isSelected: false },
      { title: 'Pickleball court', isSelected: true },
      { title: 'Converted tennis court', isSelected: false },
    ],
  },
  {
    title: 'Amenities',
    content: [{ title: 'None', isSelected: true }],
  },
];
