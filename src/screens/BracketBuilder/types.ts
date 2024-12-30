export interface CardData {
  title: string;
  description: string;
}

export interface CardProps {
  data: CardData;
  handlePress: () => void;
}