export interface MyHostedGamesCardProps {
  uuid: string;
  name: string;
  dateTimeStart: string;
  playingCount?: number;
  notPlayingCount?: number;
  waitlistCount?: number;
  noReplyCount?: number;
  gameDayId: string;
  isPrivate?: boolean;
  category_id?: number;
  format_id?: number;
  timezone_id: number;
}
