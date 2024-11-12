export interface ContactCardProps {
  item: Contact;
  onFollow: () => void;
}

export interface Contact {
  id: string;
  name: string;
  image?: string;
  isFollowing?: boolean;
}
