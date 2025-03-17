import { useState } from 'react';
import { LocationDeltas } from '@enums/ENUM';
export interface CourtLocation  {
  latitude?: number;
  longitude?: number;
  latitudeDelta?: number;
  longitudeDelta?: number;
}


export const useHandleLocationSelect = () => {
  const [selectedLocation, setSelectedLocation] = useState<CourtLocation>(null);

  const handleLocationSelect = (details) => {
    if (details) {
      const { lat, lng } = details?.geometry?.location;
      setSelectedLocation({
        latitude: lat,
        longitude: lng,
        latitudeDelta: LocationDeltas.LATITUDE_DELTA,
        longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
      });
    }
  };

  return { selectedLocation, handleLocationSelect };
};
