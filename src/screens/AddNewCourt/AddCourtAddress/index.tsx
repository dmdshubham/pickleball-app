import CustomMap from '@components/CustomMap';
import { getCurrentPosition } from '@utils/commonUtils';
import { useEffect, useRef, useState } from 'react';
import { FlatList, Pressable, View, Text } from 'react-native';
import { styles } from './styles';
import SearchBar from '@screens/ProfileFavCourts/SearchBar';
import { Placeholders } from '@constants/labels';
import { locationsData } from '../../../data/DummyDataList';
import { Location } from '../../../types/common';

const AddCourtAddress = () => {
  const [searchText, setSearchText] = useState('');
  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const [location, setLocation] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const customMapViewRef = useRef(null);

  const handleInputChange = (text: string) => {
    setSearchText(text);
    if (text === '') {
      setSuggestions([]);
    } else {
      const filteredLocations = locationsData.filter(location =>
        location.name.toLowerCase().includes(text.toLowerCase()),
      );
      setSuggestions(filteredLocations);
    }
  };

  const handleLocationSelect = (locationData: Location) => {
    setSearchText(locationData.name);
    setSuggestions([]);
    setSelectedLocation(locationData.coordinates);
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
      <View style={styles.searchBoxContainer}>
        <View style={styles.searchBox}>
          <SearchBar
            searchText={searchText}
            handleSearch={handleInputChange}
            placeHolder={Placeholders.SEARCH_ADDRESS}
          />
        </View>

        {suggestions.length > 0 && (
          <FlatList
            data={suggestions}
            keyExtractor={item => item.name}
            renderItem={({ item }) => (
              <Pressable onPress={() => handleLocationSelect(item)}>
                <View>
                  <Text style={styles.suggestionItem}>{item.name}</Text>
                  <View style={styles.separator} />
                </View>
              </Pressable>
            )}
            style={styles.suggestionsContainer}
          />
        )}
      </View>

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
  );
};

export default AddCourtAddress;
