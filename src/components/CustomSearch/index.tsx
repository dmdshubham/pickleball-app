import { LimeGreenCrossIcon, MapBottomImg } from '@assets/images';
import LimeCurrentLocation from '@assets/images/limeCurrentLocation';
import LimeFilter from '@assets/images/limeFilter';
import {
  Color,
  Durations,
  Height,
  IconSize,
  Percentages,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { ClearButtonMode } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { rw } from '@utils/commonUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import { useCallback, useRef, useState } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import Config from 'react-native-config';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { styles } from './style';
import ListViewIcon from '@assets/images/listView';
import { LocationFilterProps } from './types';
import debounce from 'lodash.debounce';
import SearchBar from '@components/NewSearchBar';

const CustomSearch = ({
  handleLocationSelect,
  toggleFilter,
  isFilterOpen,
  toggleListOrMapView,
  isListView,
  setSearchText,
  searchData,
  setIsLocationSelected,
  placeholder = 'Placeholders.SEARCH_LOOKING_TO_PLAY',
  fromFindNewFriend
}: LocationFilterProps) => {
  const googlePlacesRef = useRef(null);
  const [inputText, setInputText] = useState('');
  const [location, setLocation] = useState(null);
  useFetchLocation({ setLocation });

  const handleFilter = () => {
    toggleFilter(!isFilterOpen);
  };

  const toggleView = useCallback(() => {
    toggleListOrMapView(isListView => !isListView);
  }, []);

  const debouncedSearchUpdate = useCallback(
    debounce(async (newValue: string) => {
      if (setSearchText) {
        setSearchText(newValue);
      }
    }, Timeout.timeoutHalfSec),
    [setSearchText],
  );

  const handleClear = async () => {
    setInputText('');
    setSearchText && setSearchText('');
    setIsLocationSelected(false);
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
        placeholder={t(placeholder)}
        onPress={(data, details = null) => {
          if (details) {
            setIsLocationSelected(true);
            handleLocationSelect(details);
          }
        }}
        onFail={error => {
          ShowGlobalToast(
            error,
            ToastEnumType.error,
            Durations.High,
            ToastEnumType.modal,
          );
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
            debouncedSearchUpdate(text)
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
            {fromFindNewFriend ? 
            <SearchBar
              searchText={searchData}
              handleSearch={setSearchText}
              placeHolder={`${t('Labels.contacts.searchByName')}`}
              autoFocus={true}
              isNumberAccept={true}
              style={styles.searchBox}
              titleStyle={styles.searchTitle}
            />: 
           googlePlacesAutocomplete }
          </View>
        </View>
        <View style={styles.viewIconContainer}>
          <TouchableOpacity
            onPress={toggleView}
            style={styles.toggleBtnContainer}>
            {isListView ? (
              <MapBottomImg
                color={Color.white}
                width={Height.height24}
                height={Height.height24}
              />
            ) : (
              <ListViewIcon
                color={Color.white}
                width={Height.height24}
                height={Height.height24}
              />
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return <>{renderHeaderSearch()}</>;
};

export default CustomSearch;
