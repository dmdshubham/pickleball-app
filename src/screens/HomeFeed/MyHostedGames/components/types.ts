export interface MyHostedGamesCardProps {
  uuid: string;
  name: string;
  dateTimeStart: string;
  playingCount?: number;
  notPlayingCount?: number;
  waitlistCount?: number;
  noReplyCount?: number;
  gameDayId: string;
}
