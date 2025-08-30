import { LocationValidation } from '@types/common';

export const validationDataLocations = (
  data: LocationValidation,
): LocationValidation => {
  data.locations = data.locations
    ? data.locations.map(location => {
        return {
          court_id: location.court_id ?? '',
          court_name: location.court_name ?? '',
          location_id: location.location_id ?? 0,
          latitude: location.latitude ?? 0,
          longitude: location.longitude ?? 0,
          total_courts: location.total_courts ?? 0,
          full_address: location.full_address ?? '',
          is_favorite: location.is_favorite ?? false,
          city: location.city ?? '',
          state: location.state ?? '',
          zipcode: location.zipcode ?? '',
          flags: Array.isArray(location.flags) ? location.flags : [],
          count_friends_playing: location?.count_friends_playing ?? 0,
          state_abbreviation: location?.state_abbreviation ?? '',
          country_abbreviation: location?.country_abbreviation ?? '',
        };
      })
    : [];
  return data;
};
