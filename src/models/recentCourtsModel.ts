import { ItemProps } from "@screens/HomeFeed/GamesNearYou/Types/types";
import { insertDecimal } from "@utils/commonUtils";

interface LocationData {
  court_id?: string;
  court_name?: string;
  location_id?: number;
}

interface LocationValidation {
  locations?: LocationData[];
}

export const validationDataLocations = (
  data: LocationValidation,
): LocationValidation => {
  data.locations = Array.isArray(data.locations)
    ? data.locations.map(location => ({
      court_id: location.court_id ?? '',
      court_name: location.court_name ?? '',
      location_id: location.location_id ?? 0,
    }))
    : [];
  return data;
};



export const changeApiLocationObj = (apiLocationObj: any) => {
  let locationObj: ItemProps = {
    title: '',
    gamesCount: '0',
    openPlayCount: '0',
    distance: '0',
    isFavorite: false,
  };
  locationObj.title = apiLocationObj.court_name;
  locationObj.gamesCount = apiLocationObj.total_game_count;
  locationObj.openPlayCount = apiLocationObj.open_play_count;
  locationObj.distance = insertDecimal(apiLocationObj.distance_from_user_loc);
  locationObj.isFavorite = apiLocationObj.is_favorite;
  return locationObj;
};