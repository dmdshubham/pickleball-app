import CustomMap from '@components/CustomMap';
import { getCurrentPosition } from '@utils/commonUtils';
import { useEffect, useRef, useState } from 'react';
import { View, Alert } from 'react-native';
import { styles } from './styles';
import { Placeholders } from '@constants/labels';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { LocationDeltas } from '@enums/ENUM';
import Config from 'react-native-config';

const AddCourtAddress = () => {
  const [location, setLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const customMapViewRef = useRef(null);

  const handleLocationSelect = details => {
    if (details) {
      const { lat, lng } = details.geometry.location;
      setSelectedLocation({
        latitude: lat,
        longitude: lng,
        latitudeDelta: LocationDeltas.LATITUDE_DELTA,
        longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
      });
    }
  };

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const position = await getCurrentPosition();
        setLocation(position);
      } catch (error) {
        console.warn(error);
      }
    };
    fetchLocation();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.suggestionsContainer}>
        <GooglePlacesAutocomplete
          placeholder={Placeholders.SEARCH_ADDRESS}
          onPress={(data, details = null) => handleLocationSelect(details)}
          onFail={error => {
            Alert.alert(`Error: ${error}`);
          }}
          query={{
            key: `${Config.GOOOGLE_KEY}`,
            language: 'en',
          }}
          fetchDetails={true}
          disableScroll={true}
        />
      </View>

      <View style={styles.mapContainer}>
        {location && (
          <CustomMap
            ref={customMapViewRef}
            radius={10}
            location={location}
            marker={selectedLocation}
            showBottomSheet={true}
          />
        )}
      </View>
    </View>
  );
};

export default AddCourtAddress;
