export interface FriendsListPopupProps {
  handleClose: () => void;
  headerTitle?: string;
  headerSubTitle?: string;
  friendsPlayingList: Array<Object>;
  profileImages: Array<String>;
}

export interface RenderFriendsPlayListProps {
  openGameInfo: () => void;
  item: FriendsGameProps;
  openGameChat: () => void;
}

export interface FriendsGameProps {
  name: string;
  gameType: string;
  day: string;
  time: string;
  rating: string;
  favCourt: string;
  profile_image: string;
  channel_url?: string;
  uuid?: string;
}
