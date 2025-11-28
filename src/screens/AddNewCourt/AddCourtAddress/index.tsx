import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { View, Pressable, Keyboard } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import CustomMap from '@components/CustomMap';
import { createStyles, styles } from './styles';
import Config from 'react-native-config';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { LimeGreenCrossIcon, Search } from '@assets/images';
import {
  Color,
  Durations,
  Length,
  MapRadius,
  ToastEnumType,
} from '@constants/common';
import { useTranslation } from 'react-i18next';
import {
  cleanAddress,
  getCurrentPosition,
  getGeocodeFromLatLng,
  handleGoToSetting,
} from '@utils/commonUtils';
import LocationDeniedView from '@components/LocationDeniedView';
import { sentryEvents } from '@analytics/sentryEvents';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import useLocationPermission from '@hooks/useLocationPermission';
import { ClearButtonMode } from '@enums/ENUM';
import { LongPressEvent } from 'react-native-maps';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useTheme } from '@styles/theme/ThemeProvider';
import Text from '@components/Text';

const NEW_LOCATION_LAT_DELTA = 0.0052;
const NEW_LOCATION_LONG_DELTA = 0.0071;

const AddCourtAddress = ({
  onSelectLocation,
  onMapLongPress,
  handlePlusRedirect,
}) => {
  const customMapViewRef = useRef(null);
  const googlePlacesRef = useRef(null);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [location, setLocation] = useState();
  const { t } = useTranslation();
  const [markerPosition, setMarkerPosition] = useState(null);
  const [isFocused, setIsFocused] = useState(false);
  const [isFlatListVisible, setIsFlatListVisible] = useState<boolean>(false);

  const { hasPermission } = useLocationPermission();
  const { theme } = useTheme();
  const autosuggestStyle = createStyles(theme);
  useFetchLocation({ setLocation });

  const [inputText, setInputText] = useState('');

  const handleClear = () => {
    setInputText('');
    googlePlacesRef.current?.setAddressText('');
    onSelectLocation(null);
    setMarkerPosition(null);
  };

  const handleLongPress = async (event: LongPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    const newMarkerPosition = { latitude, longitude };

    if (
      !markerPosition ||
      markerPosition.latitude !== latitude ||
      markerPosition.longitude !== longitude
    ) {
      setMarkerPosition(newMarkerPosition);
      const addressDetails = await getGeocodeFromLatLng(latitude, longitude);
      googlePlacesRef.current?.setAddressText(
        cleanAddress(addressDetails?.address),
      );
      const locationData = {
        addressDetails: addressDetails,
        geometry: {
          latitude: newMarkerPosition.latitude,
          longitude: newMarkerPosition.longitude,
        },
      };
      onMapLongPress(locationData);
    }
  };

  useEffect(() => {
    if (selectedLocation) {
      setMarkerPosition({
        latitude: selectedLocation?.latitude,
        longitude: selectedLocation?.longitude,
      });
      setLocation({
        latitude: selectedLocation?.latitude,
        longitude: selectedLocation?.longitude,
        latitudeDelta: NEW_LOCATION_LAT_DELTA,
        longitudeDelta: NEW_LOCATION_LONG_DELTA,
      });
    }
  }, [selectedLocation]);

  const effectiveMarkerPosition = useMemo(() => {
    if (markerPosition) {
      return markerPosition;
    }
    if (selectedLocation) {
      return {
        latitude: selectedLocation?.latitude,
        longitude: selectedLocation?.longitude,
      };
    }
    return null;
  }, [markerPosition, selectedLocation]);

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      const updatedPosition = {
        ...position,
        latitudeDelta: NEW_LOCATION_LAT_DELTA,
        longitudeDelta: NEW_LOCATION_LONG_DELTA,
      };
      setLocation(updatedPosition);
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CREATE_LOCATION);
    }
  }, []);

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
    }
  }, [hasPermission]);

  return (
    <Pressable style={styles.container} onPress={() => Keyboard.dismiss()}>
      <View style={styles.suggestionsContainer}>
        <GooglePlacesAutocomplete
          ref={googlePlacesRef}
          placeholder={t('Placeholders.SEARCH_ADDRESS')}
          // listViewDisplayed={false}
          onPress={(data, details = null) => {
            setIsFlatListVisible(false);
            handleLocationSelect(details);
            onSelectLocation(details);
            setMarkerPosition({
              latitude: details?.geometry?.location?.lat,
              longitude: details?.geometry?.location?.lng,
            });
          }}
          onFail={error => {
            ShowGlobalToast(
              error,
              ToastEnumType.error,
              Durations.Intermidiate,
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
            allowFontScaling: false,
            placeholderTextColor: Color.dimGray,
            onChangeText: text => {
              setInputText(text);
              if (inputText && text.length === Length.length0) {
                onSelectLocation(null);
                setMarkerPosition(null);
              }
            },
            clearButtonMode: ClearButtonMode.never,

            onFocus: () => {
              setIsFlatListVisible(true);
              setIsFocused(true);
            },
            onBlur: () => setIsFocused(false),
          }}
          renderRightButton={() =>
            inputText ? (
              <Pressable onPress={handleClear}>
                <LimeGreenCrossIcon color={theme.colors.primary} />
              </Pressable>
            ) : (
              <Search color={theme.colors.primary} />
            )
          }
          renderRow={rowData => (
            <Text
              style={autosuggestStyle.description}
              content={rowData.description}
            />
          )}
          styles={{
            textInputContainer: [
              autosuggestStyle.textInputContainer,

              isFocused && {
                borderColor: theme.colors.focusBorderColor,
              },
            ],
            textInput: autosuggestStyle.textInput,
            listView: [
              autosuggestStyle.listView,
              {
                display: isFlatListVisible ? 'flex' : 'none',
              },
            ],

            description: autosuggestStyle.description,
            row: autosuggestStyle.row,
            poweredContainer: autosuggestStyle.poweredContainer,
          }}
        />
      </View>

      <View style={styles.mapContainer}>
        {location ? (
          <CustomMap
            ref={customMapViewRef}
            radius={MapRadius}
            location={location}
            marker={effectiveMarkerPosition}
            showBottomSheet={true}
            handleLongPress={handleLongPress}
            handlePlusRedirect={handlePlusRedirect}
            isCurrentLocationMarker={false}
            isPlusButton={true}
            setLocation={setLocation}
            handleLocationSelect={handleLocationSelect}
          />
        ) : (
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={'Labels.exploreScreen.AllowAccess'}
          />
        )}
      </View>
    </Pressable>
  );
};

export default AddCourtAddress;
