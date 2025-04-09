export interface ScheduleItemProps {
  day: string;
  date: string;
  gameName: string;
  location: string;
  time: string;
  organizer: string;
  status: 'Playing' | 'Not Playing' | 'Waiting' | 'Invited';
}

export interface ScheduleSection {
  month: string;
  data: ScheduleItemProps[];
}
