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
import { MapType, Themes } from '@enums/ENUM';
import { Court, CustomMapProps } from '../../types/common';
import { BorderWidth, Color, Fonts, FontSizes } from '@constants/common';
import { styles } from './styles';
import { View } from 'react-native';
import Text from '@components/Text';
import CustomBottomSheet from '@components/CustomBottomSheet';
import { isWithinOpenHours } from '@utils/commonUtils';

const milesToMeters = (miles: number) => miles * 1609.34;
const milesToLatitudeDelta = (miles: number) => 10 / (miles + 1);

const CustomMap = ({
  location,
  marker,
  radius,
  courts,
  showBottomSheet,
  favCourtIds,
  ...rest
}: CustomMapProps) => {
  const [region, setRegion] = useState({
    latitude: location?.latitude,
    longitude: location?.longitude,
    latitudeDelta: milesToLatitudeDelta(radius),
    longitudeDelta: milesToLatitudeDelta(radius),
  });
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);

  const radiusInMeters = milesToMeters(radius);

  useEffect(() => {
    const newDelta = milesToLatitudeDelta(radius);
    setRegion(prevRegion => ({
      ...prevRegion,
      latitudeDelta: newDelta,
      longitudeDelta: newDelta,
    }));
  }, [radius]);

  const handleMarkerPress = (court: Court) => {
    setSelectedCourt(court);
    setSheetVisible(true);
  };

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
            latitude: location?.latitude,
            longitude: location?.longitude,
          }}>
          <UserCurrectLocation />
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
              key={court?.location_id}
              coordinate={{
                latitude: court?.latitude,
                longitude: court?.longitude,
              }}
              onPress={() => handleMarkerPress(court)}>
              {favCourtIds?.includes(court.location_id) ? <FavouriteCourtMarker /> : <PickleballCourt />}
            </Marker>
          ))}
      </MapView>
      {isSheetVisible && (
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
            {selectedCourt?.courts_availabilitie?.length > 0 ? (
              <Text
                content={`Opens ${selectedCourt?.courts_availabilities}`}
                links={[
                  {
                    text: 'Opens',
                    onPress: () => {},
                    style: {
                      color: isWithinOpenHours(
                        selectedCourt?.courts_availabilities,
                      )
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
      )}
    </View>
  );
};

export default CustomMap;
