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
import { createStyles } from './style';
import ListViewIcon from '@assets/images/listView';
import { LocationFilterProps } from './types';
import { debounce } from 'lodash';
import { useTheme } from '@styles/theme/ThemeProvider';

const CustomSearch = ({
  handleLocationSelect,
  toggleFilter,
  isFilterOpen,
  toggleListOrMapView,
  isListView,
  setSearchText,
  searchData,
  setIsLocationSelected,
  isShowToggle = true,
  placeholder = 'Placeholders.SEARCH_LOOKING_TO_PLAY',
  onClearSearch,
}: LocationFilterProps) => {
  const googlePlacesRef = useRef(null);
  const [inputText, setInputText] = useState('');
  const [location, setLocation] = useState(null);
  const [isFocused, setIsFocused] = useState(false);
  useFetchLocation({ setLocation });

  const { theme } = useTheme();
  const styles = createStyles(theme);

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
    if (location?.latitude && location?.longitude) {
      const currentLocation = {
        geometry: {
          location: {
            lat: location.latitude,
            lng: location.longitude,
          },
        },
      };
      handleLocationSelect(currentLocation);
    }
    onClearSearch && onClearSearch();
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
          allowFontScaling: false,
          value: inputText,
          onChangeText: text => {
            setInputText(text);
            debouncedSearchUpdate(text);
          },
          clearButtonMode: ClearButtonMode.never,
          onFocus: () => setIsFocused(true),
          onBlur: () => setIsFocused(false),
        }}
        renderLeftButton={() => (
          <Pressable style={styles.marginRight10} onPress={handleClear}>
            <LimeCurrentLocation
              height={rw(IconSize.large4)}
              width={rw(IconSize.large4)}
              color={theme.colors.primary}
            />
          </Pressable>
        )}
        renderRightButton={() =>
          inputText === '' ? (
            <Pressable onPress={handleFilter} style={styles.marginRight10}>
              <LimeFilter
                height={rw(IconSize.large4)}
                width={rw(IconSize.large4)}
                color={theme.colors.primary}
              />
            </Pressable>
          ) : (
            <Pressable onPress={handleClear} style={styles.marginRight10}>
              <LimeGreenCrossIcon
                height={rw(IconSize.large4)}
                width={rw(IconSize.large4)}
                color={theme.colors.primary}
              />
            </Pressable>
          )
        }
        styles={{
          textInputContainer: [
            styles.textInputContainer,
            isFocused && { borderColor: theme.colors.focusBorderColor },
          ],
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
        <View
          style={{
            width: isShowToggle ? Percentages.percent85 : Percentages.hundred,
            height: Height.height45,
          }}>
          <View style={styles.suggestionsContainer}>
            {googlePlacesAutocomplete}
          </View>
        </View>
        {isShowToggle && (
          <View style={styles.viewIconContainer}>
            <TouchableOpacity
              onPress={toggleView}
              style={styles.toggleBtnContainer}>
              {isListView ? (
                <MapBottomImg
                  color={theme.colors.VerticalDotsIconColor}
                  width={Height.height24}
                  height={Height.height24}
                />
              ) : (
                <ListViewIcon
                  color={theme.colors.VerticalDotsIconColor}
                  width={Height.height24}
                  height={Height.height24}
                />
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };
  return <>{renderHeaderSearch()}</>;
};

export default CustomSearch;
