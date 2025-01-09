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
