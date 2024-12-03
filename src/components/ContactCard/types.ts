export interface ContactCardProps {
  item: Contact;
  onFollow: () => void;
}

export interface Contact {
  uuid: string;
  first_name: string;
  last_name: string;
  image?: string;
  isFollowing?: boolean;
  profile_image: string;
}
