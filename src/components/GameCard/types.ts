import { GameType } from "@constants/common";

export interface ItemProps {
  type: GameType;
  levelRange: string;
  date: string;
  time: string;
  address: string;
  players: string;
}
export interface ListItemProps {
  item: ItemProps;
}
