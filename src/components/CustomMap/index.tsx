import React, { useEffect, useState } from 'react';
import MapView, { Marker, Circle } from 'react-native-maps';
import { UserCurrectLocation, PickleballCourt, FavouriteCourtMarker } from '../../assets/images';
import { LocationDeltas, MapType, Themes } from '@enums/ENUM';
import { Court, Location } from '../../types/common';
import { BorderWidth, Color } from '@constants/common';
import { styles } from './styles';
import { calculateRadiusInMeter } from '@utils/commonUtils';

interface CustomMapProps {
  location: Location;
  radius?: number;
  courts: Court[];
}

const CustomMap = ({ location, radius, courts, ...rest }: CustomMapProps) => {
  const [region, setRegion] = useState({
    latitude: location.latitude,
    longitude: location.longitude,
    latitudeDelta: LocationDeltas.LATITUDE_DELTA,
    longitudeDelta: LocationDeltas.LATITUDE_DELTA,
  });
  const default_radius = 30000
  const radiusInMeters = radius ? calculateRadiusInMeter(radius) : default_radius;

  useEffect(() => {
    const newDelta = (radius / 100) + 1;
    setRegion(prevRegion => ({
      ...prevRegion,
      latitudeDelta: newDelta,
      longitudeDelta: newDelta,
    }));
  }, [radius]);

  return (
    <MapView
      {...rest}
      style={styles.mapView}
      region={region}
      onRegionChangeComplete={setRegion}
      userInterfaceStyle={Themes.DARK}
      mapType={MapType.HYBRID}
    >
      <Marker coordinate={{ latitude: location.latitude, longitude: location.longitude }}>
        <UserCurrectLocation />
      </Marker>
      <Circle
        center={{ latitude: location.latitude, longitude: location.longitude }}
        radius={radiusInMeters}
        fillColor='rgba(0,0,0,0.5)'
        strokeColor={Color.transparent}
        strokeWidth={BorderWidth.extraSmall}
      />
      {courts.map((court) => (
        <Marker
          key={court.court_id}
          coordinate={{ latitude: court.coordinates.latitude, longitude: court.coordinates.longitude }}
          title={court.name}
          description={court.location.address}
        >
          {court.isFav ? <FavouriteCourtMarker/> : <PickleballCourt />}
        </Marker>
      ))}
    </MapView>
  );
};

export default CustomMap;
