import CustomBottomSheet from '@components/CustomBottomSheet';
import Text from '@components/Text';
import { BorderWidth, Color, Fonts, FontSizes } from '@constants/common';
import { LocationDeltas, MapType, SliderValues, Themes } from '@enums/ENUM';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import {
  calculateDeltas,
  calculateDistance,
  getCourtAvailabilityMessage,
  getCurrentPosition,
} from '@utils/commonUtils';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import MapView from 'react-native-map-clustering';
import { Circle, Marker } from 'react-native-maps';
import {
  FavouriteCourtMarker,
  FavouriteSelected,
  FavouriteUnselected,
  GpsCurrentLocation,
  PickleballCourt,
  PlaceMarker,
  PlusBottom,
  UserCurrectLocation,
} from '../../assets/images';
import { Court, CustomMapProps, Location } from '../../types/common';
import { styles } from './styles';

const milesToMeters = (miles: number) => miles * 1609.34;
const milesToLatitudeDelta = (miles: number): number => miles / 69;

// eslint-disable-next-line complexity
const CustomMap = ({
  location,
  marker,
  radius,
  courts,
  showBottomSheet,
  favCourtIds,
  isFullScreenMap = false,
  style,
  resetToMaxZoom,
  resetSliderValue,
  mapRef,
  handleLongPress,
  isCourtIconAsMarker = false,
  isFavoriteCourt = false,
  isCurrentLocationMarker = true,
  handlePlusRedirect,
  isPlusButton = false,
  setLocation,
  handleLocationSelect,
  ...rest
}: CustomMapProps) => {
  const { t } = useTranslation();
  const [region, setRegion] = useState();
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [distance, setDistance] = useState<string | null>(null);
  const [userCurrentLocation, setUserCurrentLocation] = useState<Location>();
  const radiusInMeters = milesToMeters(radius);
  const { userData, getUserDetailAPI } = useGetUserDetails();

  useEffect(() => {
    const getUserLocation = async () => {
      await getCurrentPosition().then(res => {
        setUserCurrentLocation(res);
      });
    };
    getUserLocation();
  }, []);

  useEffect(() => {
    if (location) setRegion(location);
  }, [location]);

  useEffect(() => {
    getUserDetailAPI();
  }, []);

  useEffect(() => {
    const { latitudeDelta, longitudeDelta } = calculateDeltas(
      radius,
      location?.latitude,
      2.5,
    );
    setRegion(prevRegion => ({
      ...prevRegion,
      latitudeDelta: latitudeDelta,
      longitudeDelta: longitudeDelta,
    }));
  }, [radius]);

  const resetToUserLocation = () => {
    if (resetToMaxZoom) {
      setRegion({
        latitude: userCurrentLocation?.latitude ?? 0,
        longitude: userCurrentLocation?.longitude ?? 0,
        latitudeDelta: LocationDeltas.MAX_LATITUDE_DELTA,
        longitudeDelta: LocationDeltas.MAX_LONGITUDE_DELTA,
      });
      resetSliderValue && resetSliderValue(SliderValues.MIN);
    } else {
      setRegion({
        latitude: userCurrentLocation?.latitude ?? 0,
        longitude: userCurrentLocation?.longitude ?? 0,
        latitudeDelta: milesToLatitudeDelta(radius),
        longitudeDelta: milesToLatitudeDelta(radius),
      });
    }
  };

  const handleMarkerPress = (court: Court) => {
    setSelectedCourt(court);
    setDistance(
      calculateDistance(
        location?.latitude,
        location?.longitude,
        court?.latitude,
        court?.longitude,
      ),
    );
    setSheetVisible(true);
  };

  useEffect(() => {
    if (marker?.latitude && marker?.longitude) {
      setRegion(prevRegion => ({
        ...prevRegion,
        latitude: marker.latitude,
        longitude: marker.longitude,
      }));
    }
  }, [marker]);

  const checkIfFav = (court): boolean => {
    return favCourtIds?.locations
      ? favCourtIds?.locations?.some(
          (location: { location_id: number }) =>
            location.location_id === court?.location_id,
        )
      : favCourtIds?.includes(court?.location_id);
  };

  const handleRegionChangeComplete = newRegion => {
    const isRegionChanged =
      Math.abs(region?.latitude - newRegion.latitude) > 0.001 ||
      Math.abs(region?.longitude - newRegion.longitude) > 0.001 ||
      Math.abs(region?.latitudeDelta - newRegion.latitudeDelta) > 0.001 ||
      Math.abs(region?.longitudeDelta - newRegion.longitudeDelta) > 0.001;
    if (isRegionChanged) {
      setRegion(newRegion);
      setLocation && setLocation(newRegion);
      handleLocationSelect && handleLocationSelect(newRegion);
    }
  };

  return (
    <View
      style={[
        styles.container,
        isFullScreenMap && styles.fullScreenMapStyle,
        style,
      ]}>
      {region && (
        <MapView
          {...rest}
          ref={mapRef}
          style={styles.mapView}
          region={region}
          onRegionChangeComplete={handleRegionChangeComplete}
          userInterfaceStyle={Themes.DARK}
          mapType={MapType.STANDARD}
          zoomControlEnabled
          onLongPress={handleLongPress}
          clusterColor={Color.green}
          animationEnabled>
          <Marker
            coordinate={{
              latitude: userCurrentLocation?.latitude ?? 0,
              longitude: userCurrentLocation?.longitude ?? 0,
            }}>
            {isCourtIconAsMarker ? (
              isFavoriteCourt ? (
                <FavouriteCourtMarker />
              ) : (
                <PickleballCourt />
              )
            ) : (
              <UserCurrectLocation
                userProfilePicUri={userData?.profile_image}
                coordinate={userCurrentLocation}
              />
            )}
          </Marker>

          {marker && (
            <Marker
              coordinate={{
                latitude: marker?.latitude || marker?.lat,
                longitude: marker?.longitude || marker?.lng,
              }}>
              <PlaceMarker />
            </Marker>
          )}

          {!showBottomSheet && (
            <Circle
              center={{
                latitude: location?.latitude,
                longitude: location?.longitude,
              }}
              radius={radiusInMeters}
              fillColor={Color.rgbaBlack}
              strokeColor={Color.transparent}
              strokeWidth={BorderWidth.extraSmall}
            />
          )}

          {courts?.map((court, index) => (
            <Marker
              key={court?.latitude + index}
              coordinate={{
                latitude: court?.latitude,
                longitude: court?.longitude,
              }}
              onPress={() => handleMarkerPress(court)}>
              {checkIfFav(court) ? (
                <FavouriteCourtMarker />
              ) : (
                <PickleballCourt />
              )}
            </Marker>
          ))}
        </MapView>
      )}

      {isCurrentLocationMarker && (
        <TouchableOpacity
          style={styles.locationButton}
          onPress={resetToUserLocation}>
          <GpsCurrentLocation />
        </TouchableOpacity>
      )}

      {isPlusButton && (
        <TouchableOpacity
          style={styles.plusButton}
          onPress={handlePlusRedirect}>
          <PlusBottom color={Color.white} />
        </TouchableOpacity>
      )}

      {isSheetVisible && showBottomSheet ? (
        <CustomBottomSheet
          closeActionSheet
          visible={isSheetVisible}
          onClose={() => setSheetVisible(false)}>
          <View style={styles.bottomsheetView}>
            <View style={styles.bottomsheetHeading}>
              <Text
                content={selectedCourt?.court_name}
                color={Color.white}
                fontSize={FontSizes.fontMedium5}
                fontFamily={Fonts.workSansMedium}
                style={styles.courtNameText}
              />
              {favCourtIds?.includes(selectedCourt?.location_id) ? (
                <FavouriteSelected />
              ) : (
                <FavouriteUnselected />
              )}
            </View>
            {selectedCourt?.courts_availabilities?.length > 0 ? (
              <Text
                content={`${getCourtAvailabilityMessage(selectedCourt)} • ${distance} km`}
                links={[
                  {
                    text: t('Labels.common.Open'),
                    onPress: () => {},
                    style: {
                      color: getCourtAvailabilityMessage(selectedCourt)
                        ? Color.arcticLime
                        : Color.white,
                    },
                  },
                ]}
                color={Color.white}
                fontSize={FontSizes.fontMedium3}
                fontFamily={Fonts.workSansMedium}
                style={styles.opensText}
              />
            ) : null}
            <Text
              content={selectedCourt?.badges}
              color={Color.white}
              fontSize={FontSizes.fontSmall2}
              fontFamily={Fonts.sfProRegular}
              style={styles.payText}
            />
          </View>
        </CustomBottomSheet>
      ) : null}
    </View>
  );
};

export default CustomMap;
