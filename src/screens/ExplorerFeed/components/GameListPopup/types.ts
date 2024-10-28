import { ItemProps } from "@screens/HomeFeed/GamesNearYou/Types/types";

export interface gameListPopupProps {
    handleClose: () => void;
    selectedLocation: ItemProps;
    showSignupModal?: () => void;
    gameList?: object[]
  }