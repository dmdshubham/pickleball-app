import { LimeGreenCrossIcon, MapBottomImg } from '@assets/images';
import LimeCurrentLocation from '@assets/images/limeCurrentLocation';
import LimeFilter from '@assets/images/limeFilter';
import { Color, IconSize, Percentages, ToastEnumType } from '@constants/common';
import { ClearButtonMode } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { rw } from '@utils/commonUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import { useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import Config from 'react-native-config';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { styles } from './style';

const CustomSearch = ({ handleLocationSelect }) => {
  const googlePlacesRef = useRef(null);
  const [inputText, setInputText] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [location, setLocation] = useState(null);
  useFetchLocation({ setLocation });

  const handleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleClear = async () => {
    setInputText('');
    googlePlacesRef.current?.setAddressText('');
    const currentLocation = {
      geometry: {
        location: {
          lat: location.latitude,
          lng: location.longitude,
        },
      },
    };
    handleLocationSelect(currentLocation);
  };

  const renderHeaderSearch = () => {
    const googlePlacesAutocomplete = (
      <GooglePlacesAutocomplete
        ref={googlePlacesRef}
        placeholder={t('Placeholders.SEARCH_LOOKING_TO_PLAY')}
        onPress={(data, details = null) => {
          if (details) {
            handleLocationSelect(details);
          }
        }}
        onFail={error => {
          ShowGlobalToast(error, ToastEnumType.error);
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
          },
          clearButtonMode: ClearButtonMode.never,
        }}
        renderLeftButton={() => (
          <Pressable style={styles.marginRight10}>
            <LimeCurrentLocation
              height={rw(IconSize.large4)}
              width={rw(IconSize.large4)}
            />
          </Pressable>
        )}
        renderRightButton={() =>
          inputText == '' ? (
            <Pressable onPress={handleFilter} style={styles.marginRight10}>
              <LimeFilter
                height={rw(IconSize.large4)}
                width={rw(IconSize.large4)}
              />
            </Pressable>
          ) : (
            <Pressable onPress={handleClear} style={styles.marginRight10}>
              <LimeGreenCrossIcon
                height={rw(IconSize.large4)}
                width={rw(IconSize.large4)}
              />
            </Pressable>
          )
        }
        styles={{
          textInputContainer: styles.textInputContainer,
          textInput: styles.textInput,
          listView: styles.listView,
          description: styles.description,
          row: styles.row,
          poweredContainer: styles.poweredContainer,
        }}
      />
    );

    return (
      <View style={styles.headerContainer}>
        <View style={{ width: Percentages.percent85 }}>
          <View style={styles.suggestionsContainer}>
            {googlePlacesAutocomplete}
          </View>
        </View>
        <View style={{ width: Percentages.percent15, margin: 'auto' }}>
          <View style={styles.toggleBtnContainer}>
            <MapBottomImg color="#FFF" width={24} height={24} />
          </View>
        </View>
      </View>
    );
  };
  return <>{renderHeaderSearch()}</>;
};

export default CustomSearch;
