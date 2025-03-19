export interface StatsData {
  games_count: number;
  courts_count: number;
  looking_to_play_count: number;
  game_invites_count: number;
  clubs_count: number;
}

export interface PaddleItem {
  id: string;
  heading: string;
  subheading: string;
  count?: number | string;
}

export interface CardGridProps {
  handleOnPress: (item: PaddleItem) => void;
  statsData: StatsData;
}

export interface CardItemProps {
  item: PaddleItem;
  handleOnPress: (item: PaddleItem) => void;
}