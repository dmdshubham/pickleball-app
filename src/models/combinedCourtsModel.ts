import { LocationValidation } from '@types/common';

export const validationDataLocations = (data: LocationValidation): LocationValidation => {
  data.locations = Array.isArray(data.locations)
    ? data.locations.map(location => ({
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
      flags: location.flags ?? []
    }))
    : [];
  return data;
};
