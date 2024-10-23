import React, { useRef, useState } from 'react';
import { View, Alert, Pressable } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import CustomMap from '@components/CustomMap';
import { autosuggestStyle, styles } from './styles';
import Config from 'react-native-config';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { LimeGreenCrossIcon, Search } from '@assets/images';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';

const AddCourtAddress = ({ onSelectLocation }) => {
  const customMapViewRef = useRef(null);
  const googlePlacesRef = useRef(null);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [location, setLocation] = useState();
  const { t } = useTranslation();

  useFetchLocation({ setLocation });

  const [inputText, setInputText] = useState('');

  const handleClear = () => {
    setInputText('');
    googlePlacesRef.current?.setAddressText('');
    onSelectLocation(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.suggestionsContainer}>
        <GooglePlacesAutocomplete
          ref={googlePlacesRef}
          placeholder={t('Placeholders.SEARCH_ADDRESS')}
          onPress={(data, details = null) => {
            handleLocationSelect(details);
            onSelectLocation(details);
          }}
          onFail={error => {
            Alert.alert(`Error: ${error}`);
          }}
          query={{
            key: `${Config.GOOOGLE_KEY}`,
            language: 'en',
          }}
          fetchDetails={true}
          disableScroll={true}
          textInputProps={{
            placeholderTextColor: Color.dimGray,
            value: inputText,
            onChangeText: text => {
              setInputText(text);
              if (text.length === 0) {
                onSelectLocation(null);
              }
            },
          }}
          renderRightButton={() =>
            inputText ? (
              <Pressable onPress={handleClear}>
                <LimeGreenCrossIcon />
              </Pressable>
            ) : (
              <Search />
            )
          }
          styles={{
            textInputContainer: autosuggestStyle.textInputContainer,
            textInput: autosuggestStyle.textInput,
            listView: autosuggestStyle.listView,
            description: autosuggestStyle.description,
            row: autosuggestStyle.row,
            poweredContainer: autosuggestStyle.poweredContainer,
          }}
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
