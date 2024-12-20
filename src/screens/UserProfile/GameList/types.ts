export interface GameCardProps {
  id: string;
  date: string;
  time: string;
  location_id: number;
  location: number;
  team1: [{ player: string }];
  team2: [{ player: string }];
  score: [{ team1: number; team1: number }];
}
