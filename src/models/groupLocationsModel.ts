import { Length } from "@constants/common";
import { GroupLocation, LocationValidation } from "@types/common";

export const validateDataLocations = (data: { locations?: GroupLocation[] } = {}): LocationValidation => {
  return {
    locations: Array.isArray(data?.locations)
      ? data.locations.map((location: GroupLocation) => ({
        badges: location?.badges ?? '',
        court_id: location?.court_id ?? '',
        court_name: location?.court_name ?? '',
        distance_from_user_loc: location?.distance_from_user_loc ?? Length.length0,
        full_address: location?.full_address ?? '',
        is_favorite: location?.is_favorite ?? false,
        latitude: location?.latitude ?? Length.length0,
        location_id: location?.location_id ?? Length.length0,
        longitude: location?.longitude ?? Length.length0,
        total_courts: location?.total_courts ?? Length.length0,
      }))
      : [],
  };
};
