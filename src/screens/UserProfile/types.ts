export interface UserDataProps {
  first_name: string;
  last_name: string;
  gender: string;
  profile_image: string;
  following_count: string;
  followers_count: string;
  matches: string;
  is_followed: boolean;
  city?: string;
  state?: string;
  uuid?: string;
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
  userId: string;
  reason: string;
}

export interface User {
  uuid: string;
  first_name: string;
  last_name: string;
  gender: "M" | "F";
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