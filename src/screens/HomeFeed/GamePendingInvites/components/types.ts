export interface GamePendingInvitesCardProps {
    uuid: string;
    name: string;
    dateTimeStart: string;
    ratingRangeFrom?: number;
    ratingRangeTo?: number;
    organizerFirstName?: string;
    organizerLastName?: string;
    organizerProfileImage?: string;
    locationDescription?: string;
    gameDetails?: any;
  }