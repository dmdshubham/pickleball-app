export interface ContactListItemProps {
  contact: Contact;
  onFollow: () => void;
  onPressUser: () => void;
}

export interface Contact {
  id: string;
  name: string;
  image?: string;
  isFollowing?: boolean;
}

export interface SuggestedCardProps {
  item: Contact;
  onFollow: () => void;
  onClose: () => void;
  onPressUser: () => void;
}
