import { LimeGreenCrossIcon, MapBottomImg } from '@assets/images';
import LimeCurrentLocation from '@assets/images/limeCurrentLocation';
import LimeFilter from '@assets/images/limeFilter';
import {
  Color,
  Durations,
  Height,
  IconSize,
  Length,
  Percentages,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { ClearButtonMode } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { rw } from '@utils/commonUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import Config from 'react-native-config';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { createStyles } from './style';
import ListViewIcon from '@assets/images/listView';
import { LocationFilterProps } from './types';
import { debounce } from 'lodash';
import { useTheme } from '@styles/theme/ThemeProvider';
import Text from '@components/Text';

const CustomSearch = ({
  handleLocationSelect,
  toggleFilter,
  isFilterOpen,
  toggleListOrMapView,
  isListView,
  setSearchText,
  setIsLocationSelected,
  isShowToggle = true,
  placeholder = 'Placeholders.SEARCH_LOOKING_TO_PLAY',
  onClearSearch,
  handleLocationClear,
  setIsDropdownOpen,
}: LocationFilterProps) => {
  const googlePlacesRef = useRef(null);
  const [inputText, setInputText] = useState('');
  const [location, setLocation] = useState(null);
  const [isFocused, setIsFocused] = useState(false);
  const [hasSuggestions, setHasSuggestions] = useState(false);
  const [isFlatListVisible, setIsFlatListVisible] = useState<boolean>(false);

  // Flag to track if text has actually changed
  const previousTextRef = useRef('');
  const isTextChangedRef = useRef(false);
  const emptyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useFetchLocation({ setLocation });

  const { theme } = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    if (emptyTimeoutRef.current) {
      clearTimeout(emptyTimeoutRef.current);
      emptyTimeoutRef.current = null;
    }
    if (inputText.length > Length.length0 && !hasSuggestions && isFocused) {
      emptyTimeoutRef.current = setTimeout(() => {
        setIsDropdownOpen && setIsDropdownOpen(false);
      }, Timeout.timeout2Sec);
    }
    return () => {
      if (emptyTimeoutRef.current) {
        clearTimeout(emptyTimeoutRef.current);
        emptyTimeoutRef.current = null;
      }
    };
  }, [inputText, hasSuggestions, isFocused, setIsDropdownOpen]);

  const handleFilter = () => {
    toggleFilter(!isFilterOpen);
  };

  const toggleView = useCallback(() => {
    toggleListOrMapView(isListView => !isListView);
  }, []);

  const debouncedSearchUpdate = useCallback(
    debounce(async (newValue: string) => {
      if (setSearchText && isTextChangedRef.current) {
        setSearchText(newValue);
        isTextChangedRef.current = false;
      }
    }, Timeout.timeoutHalfSec),
    [setSearchText],
  );

  const handleClear = async () => {
    previousTextRef.current = '';
    isTextChangedRef.current = true;
    setInputText('');
    setHasSuggestions(false);
    setSearchText && setSearchText('');
    setIsLocationSelected(false);
    googlePlacesRef.current?.setAddressText('');
    setIsDropdownOpen && setIsDropdownOpen(false);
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
    isTextChangedRef.current = false;
  };
  const renderHeaderSearch = () => {
    const EmptyComponent = () => {
      // Mark that we have no suggestions
      if (hasSuggestions) {
        setHasSuggestions(false);
      }
      return null;
    };

    const googlePlacesAutocomplete = (
      <GooglePlacesAutocomplete
        ref={googlePlacesRef}
        placeholder={t(placeholder)}
        listEmptyComponent={<EmptyComponent />}
        onNotFound={() => {
          setIsDropdownOpen && setIsDropdownOpen(false);
        }}
        onPress={(data, details = null) => {
          if (details) {
            setIsFlatListVisible(false);
            setIsLocationSelected(true);
            previousTextRef.current = '';
            isTextChangedRef.current = true; // Allow location change to clear search
            setInputText('');
            setIsDropdownOpen && setIsDropdownOpen(false);
            handleLocationSelect(details);
            if (setSearchText) {
              setSearchText('');
            }
            isTextChangedRef.current = false;
          }
        }}
        onFail={error => {
          setIsDropdownOpen && setIsDropdownOpen(false);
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
        renderRow={rowData => {
          if (!hasSuggestions) {
            setHasSuggestions(true);
          }
          return (
            <Text style={styles.description} content={rowData.description} />
          );
        }}
        textInputProps={{
          placeholderTextColor: Color.dimGray,
          allowFontScaling: false,
          // value: inputText, Todo will check letter its use
          onChangeText: text => {
            if (previousTextRef.current !== text) {
              previousTextRef.current = text;
              isTextChangedRef.current = true;
              setInputText(text);
              setHasSuggestions(false);
              debouncedSearchUpdate(text);
              handleLocationClear && handleLocationClear();
              setIsDropdownOpen && setIsDropdownOpen(text.length > 0);
            }
          },
          clearButtonMode: ClearButtonMode.never,
          onFocus: () => {
            setIsFlatListVisible(true);
            setIsFocused(true);
            if (inputText.length > Length.length0) {
              setIsDropdownOpen && setIsDropdownOpen(true);
            }
          },
          onBlur: () => {
            setIsFocused(false);
            setIsDropdownOpen && setIsDropdownOpen(false);
          },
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
          !isFocused ? (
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
          listView: [
            styles.listView,
            {
              display: isFlatListVisible ? 'flex' : 'none',
            },
          ],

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
