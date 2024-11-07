import React, { useEffect, useState } from 'react';
import MapView, { Marker, Circle } from 'react-native-maps';
import {
  UserCurrectLocation,
  PickleballCourt,
  FavouriteCourtMarker,
  FavouriteSelected,
  FavouriteUnselected,
  PlaceMarker,
  GpsCurrentLocation,
} from '../../assets/images';
import { MapType, Themes } from '@enums/ENUM';
import { Court, CustomMapProps } from '../../types/common';
import { BorderWidth, Color, Fonts, FontSizes } from '@constants/common';
import { styles } from './styles';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import CustomBottomSheet from '@components/CustomBottomSheet';
import {
  calculateDistance,
  getCourtAvailabilityMessage,
} from '@utils/commonUtils';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

const milesToMeters = (miles: number) => miles * 1609.34;
const milesToLatitudeDelta = (miles: number) => 10 / (miles + 1);

const CustomMap = ({
  location,
  marker,
  radius,
  courts,
  showBottomSheet,
  favCourtIds,
  isFullScreenMap = false,
  style,
  ...rest
}: CustomMapProps) => {
  const { t } = useTranslation();
  const [region, setRegion] = useState({
    latitude: location?.latitude ?? 0,
    longitude: location?.longitude ?? 0,
    latitudeDelta: milesToLatitudeDelta(radius),
    longitudeDelta: milesToLatitudeDelta(radius),
  });
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [distance, setDistance] = useState<string | null>(null);

  const radiusInMeters = milesToMeters(radius);

  const { userData } = useSelector(state => state?.reducer?.getUserDetails);
  const userLocation = {
    latitude: location?.latitude,
    longitude: location?.longitude,
  };

  useEffect(() => {
    const newDelta = milesToLatitudeDelta(radius);
    setRegion(prevRegion => ({
      ...prevRegion,
      latitudeDelta: newDelta,
      longitudeDelta: newDelta,
    }));
  }, [radius]);

  // resetting the map region to user's current location
  const resetToUserLocation = () => {
    setRegion({
      latitude: userLocation?.latitude ?? 0,
      longitude: userLocation?.longitude ?? 0,
      latitudeDelta: milesToLatitudeDelta(radius),
      longitudeDelta: milesToLatitudeDelta(radius),
    });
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
      setRegion({
        latitude: marker.latitude,
        longitude: marker.longitude,
        latitudeDelta: milesToLatitudeDelta(radius),
        longitudeDelta: milesToLatitudeDelta(radius),
      });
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

  return (
    <View
      style={[
        styles.container,
        isFullScreenMap && styles.fullScreenMapStyle,
        style,
      ]}>
      <MapView
        {...rest}
        style={styles.mapView}
        region={region}
        onRegionChangeComplete={setRegion}
        userInterfaceStyle={Themes.DARK}
        mapType={MapType.HYBRID}>
        <Marker
          coordinate={{
            latitude: location?.latitude ?? 0,
            longitude: location?.longitude ?? 0,
          }}>
          <UserCurrectLocation
            userProfilePicUri={userData?.profile_image}
            coordinate={userLocation}
          />
        </Marker>
        {marker && (
          <Marker
            coordinate={{
              latitude: marker?.latitude,
              longitude: marker?.longitude,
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
        {courts &&
          courts.map(court => (
            <Marker
              key={court?.latitude}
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
      <TouchableOpacity
        style={styles.locationButton}
        onPress={resetToUserLocation}>
        <GpsCurrentLocation />
      </TouchableOpacity>
      {isSheetVisible && showBottomSheet ? (
        <CustomBottomSheet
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
