import { GroupLocation, LocationValidation } from "@types/common";

export const validateDataLocations = (data: { locations?: GroupLocation[] } = {}): LocationValidation => {
  return {
    locations: Array.isArray(data?.locations)
      ? data.locations.map((location: GroupLocation) => ({
        badges: location?.badges ?? '',
        court_id: location?.court_id ?? '',
        court_name: location?.court_name ?? '',
        distance_from_user_loc: location?.distance_from_user_loc ?? 0,
        full_address: location?.full_address ?? '',
        is_favorite: location?.is_favorite ?? false,
        latitude: location?.latitude ?? 0,
        location_id: location?.location_id ?? 0,
        longitude: location?.longitude ?? 0,
        total_courts: location?.total_courts ?? 0,
      }))
      : [],
  };
};
