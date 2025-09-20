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
    if (details?.geometry?.location) {
      const { lat, lng } = details?.geometry?.location;
      setSelectedLocation({
        latitude: lat,
        longitude: lng,
        latitudeDelta: LocationDeltas.LATITUDE_DELTA,
        longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
      });
    }else if(details?.latitude) {
      setSelectedLocation({
        latitude: details?.latitude,
        longitude: details?.longitude,
        latitudeDelta:details?.latitudeDelta ,
        longitudeDelta: details?.longitudeDelta,
      });
    }
  };
  const handleLocationClear = () => {
    setSelectedLocation(null);
  };

  return { selectedLocation, handleLocationSelect, handleLocationClear };
};
