export interface ContactListItemProps {
  contact: SuggestedContact;
  onFollow: () => void;
  onPressUser: () => void;
}

export interface SuggestedContact {
  uuid: string;
  email: string;
  profile_image: string;
  phone_full: string;
  id: string;
  first_name: string;
  last_name: string;
  image?: string;
  isFollowing?: boolean;
}

export interface SuggestedCardProps {
  item: SuggestedContact;
  onFollow: () => void;
  onClose: () => void;
  onPressUser: () => void;
}
