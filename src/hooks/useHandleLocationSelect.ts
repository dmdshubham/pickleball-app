import { useState } from 'react';
import { LocationDeltas } from '@enums/ENUM';

export const useHandleLocationSelect = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);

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
