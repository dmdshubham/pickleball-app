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
