export interface BlockListProps {
  uuid: string;
  email: string;
  first_name: string;
  last_name: string;
  handle: string;
  profile_image: string;
  phone_full: string;
}

export interface SearchUserForBlockProps {
  setSheetVisible: (val: boolean) => void;
}
export interface ItemProps {
  uuid?: string;
  is_friend?: boolean
}
