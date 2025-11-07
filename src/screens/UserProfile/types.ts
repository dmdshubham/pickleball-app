export interface UserDataProps {
  first_name: string;
  middle_name?: string;
  last_name: string;
  gender: string;
  dob: string;
  profile_image: string;
  following_count: string;
  followers_count: string;
  matches: string;
  is_followed: boolean;
  city?: string;
  state?: string;
  uuid?: string;
  dupr_id?: string;
  dupr_singles?: number;
  dupr_doubles?: number;
  skinny_singles_rating?: number;
}

export interface UserPaddleDataProps {
  id: string;
  name: string;
  description: string;
  location_id: number;
  image: string;
  created_at: string;
  updated_at: string;
  is_disabled: boolean;
}

export interface ReportUserProps {
  abuser_id: string;
  description: string;
  email: string;
}

export interface ManualInviteApiProps {
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  phone_country_id?: string;
  source?: string;
}

export interface ManualFriendInviteLinkApiProps {
  secret: string;
}

export interface User {
  uuid: string;
  first_name: string;
  last_name: string;
  gender: 'M' | 'F';
  city: string;
  state_title: string;
  country_title: string;
  dupr_singles: number;
  dupr_doubles: number;
  profile_picture_url: string;
  world_pickleball_rating_singles: number;
  world_pickleball_rating_doubles: number;
  world_pickleball_rating_mixed: number;
}

export interface pickleballUserDataProps {
  users: User[];
}

export interface pendingResultScoreCardProps {
  date: string;
  time: string;
  location: string;
  scores: number[][];
  team1: { name: string }[];
  team2: { name: string }[];
  myResponse: string;
  onConfirmResult: any;
  myResponseStatus: string;
  gameType: string;
  maxScore: number;
}
