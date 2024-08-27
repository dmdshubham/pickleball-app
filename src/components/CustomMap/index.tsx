import React, { useEffect, useState } from 'react';
import MapView, { Marker, Circle } from 'react-native-maps';
import {
  UserCurrectLocation,
  PickleballCourt,
  FavouriteCourtMarker,
  FavouriteSelected,
  FavouriteUnselected,
  PlaceMarker,
} from '../../assets/images';
import { LocationDeltas, MapType, Themes } from '@enums/ENUM';
import { Court, CustomMapProps } from '../../types/common';
import { BorderWidth, Color, Fonts, FontSizes } from '@constants/common';
import { styles } from './styles';
import { calculateRadiusInMeter, isWithinOpenHours } from '@utils/commonUtils';
import { Pressable, View } from 'react-native';
import Text from '@components/Text';
import CustomBottomSheet from '@components/CustomBottomSheet';

const CustomMap = ({
  location,
  marker,
  radius,
  courts,
  showBottomSheet,
  ...rest
}: CustomMapProps) => {
  const [region, setRegion] = useState({
    latitude: location.latitude,
    longitude: location.longitude,
    latitudeDelta: LocationDeltas.LATITUDE_DELTA,
    longitudeDelta: LocationDeltas.LATITUDE_DELTA,
  });
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);

  const default_radius = 30000;
  const radiusInMeters = radius
    ? calculateRadiusInMeter(radius)
    : default_radius;

  useEffect(() => {
    const newDelta = radius && radius / 100 + 1;
    setRegion(prevRegion => ({
      ...prevRegion,
      latitudeDelta: newDelta,
      longitudeDelta: newDelta,
    }));
  }, [radius]);

  return (
    <View style={styles.container}>
      <MapView
        {...rest}
        style={styles.mapView}
        region={region}
        onRegionChangeComplete={setRegion}
        userInterfaceStyle={Themes.DARK}
        mapType={MapType.HYBRID}>
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}>
          <UserCurrectLocation />
        </Marker>
        {marker && (
          <Marker
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}>
            <PlaceMarker />
          </Marker>
        )}
        {!showBottomSheet && (
          <Circle
            center={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            radius={radiusInMeters}
            fillColor="rgba(0,0,0,0.5)"
            strokeColor={Color.transparent}
            strokeWidth={BorderWidth.extraSmall}
          />
        )}
        {courts
          ? courts.map(court => (
              <Marker
                key={court.court_id}
                coordinate={{
                  latitude: court.coordinates.latitude,
                  longitude: court.coordinates.longitude,
                }}>
                <Pressable
                  onPress={() => {
                    setSelectedCourt(court);
                    setSheetVisible(true);
                  }}>
                  {court.isFav ? <FavouriteCourtMarker /> : <PickleballCourt />}
                </Pressable>
              </Marker>
            ))
          : null}
      </MapView>
      {isSheetVisible && showBottomSheet && (
        <CustomBottomSheet
          visible={isSheetVisible}
          onClose={() => setSheetVisible(false)}>
          <View style={styles.bottomsheetView}>
            <View style={styles.bottomsheetHeading}>
              <Text
                content={selectedCourt?.name}
                color={Color.white}
                fontSize={FontSizes.fontMedium5}
                fontFamily={Fonts.workSansMedium}
                style={styles.courtNameText}
              />
              {selectedCourt?.isFav ? (
                <FavouriteSelected />
              ) : (
                <FavouriteUnselected />
              )}
            </View>
            <Text
              content={`Opens ${selectedCourt.open_hours.monday}`}
              links={[
                {
                  text: 'Opens',
                  onPress: () => {},
                  style: {
                    color: isWithinOpenHours(selectedCourt.open_hours)
                      ? Color.arcticLime
                      : Color.white,
                  }, // TODO: need to check API data and accordingly will modify the function
                },
              ]}
              color={Color.white}
              fontSize={FontSizes.fontMedium3}
              fontFamily={Fonts.workSansMedium}
              style={styles.opensText}
            />
            <Text
              content={selectedCourt.paymentType}
              color={Color.white}
              fontSize={FontSizes.fontSmall2}
              fontFamily={Fonts.sfProRegular}
              style={styles.payText}
            />
          </View>
        </CustomBottomSheet>
      )}
    </View>
  );
};

export default CustomMap;
