export interface ContactListItemProps {
  contact: Contact;
  onFollow: () => void;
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
}
