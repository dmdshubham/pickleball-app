interface UserDetails {
  userName: string;
  imageUrl: string;
  userId: string;
}

export interface PaddleNewsCardProps {
  isOthers: boolean;
  userDetails?: UserDetails;
  paddleDetails?: object
}