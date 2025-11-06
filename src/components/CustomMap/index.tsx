import CustomBottomSheet from '@components/CustomBottomSheet';
import { BorderWidth, Color, PointValue, Timeout } from '@constants/common';
import {
  CourtViewType,
  LocationDeltas,
  MapType,
  SliderValues,
  Themes,
} from '@enums/ENUM';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import {
  calculateDeltas,
  calculateDistance,
  getCurrentPosition,
  scatterOverlappingMarkers,
} from '@utils/commonUtils';
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import MapViewClustering from 'react-native-map-clustering';
import { Circle, Marker } from 'react-native-maps';
import {
  GpsCurrentLocation,
  PickleballCourt,
  PlaceMarker,
  PlusBottom,
  UserCurrectLocation,
} from '../../assets/images';
import { Court, CustomMapProps, Location } from '../../types/common';
import { styles } from './styles';
import ListItem from '@components/CourtsList/ListItem';
import PublicGameCard from '@screens/ExplorerFeed/GameFeed/PublicGameCard';
import {
  BRACKET_PICKUP_PICKLEBALL,
  GAME_DETAILS,
  USER_PROFILE_OTHER,
} from '@constants/screens';
import { navigate, push } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import { changeFriendObj } from '../../models/friendsGameModel';
import useFollowUser from '@redux/hooks/useFollowUser';
import ProfileStatusCard from '@components/ProfileStatusCard';
import SignUpModal from '@components/SignUpModal';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import FavCourt from '@assets/images/court/favCourt';
import CustomClusterMarker from './CustomClusterMarker';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isAndroid } from '@constants/platform';
import { useFocusEffect } from '@react-navigation/native';

const milesToMeters = (miles: number) => miles * 1609.34;
const milesToLatitudeDelta = (miles: number): number => miles / 69;

// Constants for marker scattering
const MIN_ZOOM_THRESHOLD = LocationDeltas.MAX_LATITUDE_DELTA; // Increased threshold to trigger scattering earlier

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
  type = CourtViewType.COURT,
  mapStyle,
  ...rest
}: CustomMapProps) => {
  const { t } = useTranslation();
  const [region, setRegion] = useState<any>();
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [distance, setDistance] = useState<string | null>(null);
  const [userCurrentLocation, setUserCurrentLocation] = useState<Location>();
  const radiusInMeters = milesToMeters(radius);
  const { userData, getUserDetailAPI } = useGetUserDetails();
  const [isShowConfirmation, setIsShowConfirmation] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const { followUser } = useFollowUser();
  const { theme } = useTheme();
  const [isMaxZoom, setIsMaxZoom] = useState(false);
  // Create local ref as backup if mapRef prop is not provided
  const localMapRef = useRef<any>(null);
  const activeMapRef = mapRef || localMapRef;

  useFocusEffect(
    useCallback(() => {
      const getUserLocation = async () => {
        await getCurrentPosition().then(res => {
          setUserCurrentLocation(res);
        });
      };
      getUserLocation();
    }, []),
  );

  useEffect(() => {
    if (location?.latitude && location?.longitude) {
      setRegion(location);
    } else if (
      !region &&
      userCurrentLocation?.latitude &&
      userCurrentLocation?.longitude
    ) {
      setRegion({
        latitude: userCurrentLocation.latitude,
        longitude: userCurrentLocation.longitude,
        latitudeDelta: milesToLatitudeDelta(radius),
        longitudeDelta: milesToLatitudeDelta(radius),
      });
    }
  }, [location, userCurrentLocation, radius, region]);

  useEffect(() => {
    getUserDetailAPI();
  }, []);

  useEffect(() => {
    if (location?.latitude) {
      const { latitudeDelta, longitudeDelta } = calculateDeltas(
        radius,
        location.latitude,
        2.5,
      );
      setRegion((prevRegion: any) => ({
        ...prevRegion,
        latitudeDelta: latitudeDelta,
        longitudeDelta: longitudeDelta,
      }));
    }
  }, [radius, location]);

  const resetToUserLocation = () => {
    if (!userCurrentLocation?.latitude || !userCurrentLocation?.longitude) {
      return;
    }

    if (resetToMaxZoom) {
      setRegion({
        latitude: userCurrentLocation.latitude,
        longitude: userCurrentLocation.longitude,
        latitudeDelta: LocationDeltas.MAX_LATITUDE_DELTA,
        longitudeDelta: LocationDeltas.MAX_LONGITUDE_DELTA,
      });
      resetSliderValue && resetSliderValue(SliderValues.DEFAULT);
    } else {
      setRegion({
        latitude: userCurrentLocation.latitude,
        longitude: userCurrentLocation.longitude,
        latitudeDelta: milesToLatitudeDelta(radius),
        longitudeDelta: milesToLatitudeDelta(radius),
      });
    }
  };

  const handleMarkerPress = (court: Court) => {
    setSelectedCourt(court);
    if (location?.latitude && location?.longitude) {
      setDistance(
        calculateDistance(
          location.latitude,
          location.longitude,
          court?.latitude,
          court?.longitude,
        ),
      );
    } else {
      setDistance(null);
    }
    setSheetVisible(true);
  };

  const handleClusterPress = useCallback(
    (latitude: number, longitude: number) => {
      // If we're already at maximum zoom, don't zoom further - let scattering handle it
      if (isMaxZoom) {
        return;
      }

      if (activeMapRef?.current) {
        const currentRegion = region;
        const zoomFactor = PointValue.point4;
        const newLatitudeDelta = currentRegion?.latitudeDelta
          ? currentRegion.latitudeDelta * zoomFactor
          : PointValue.point1;
        const newLongitudeDelta = currentRegion?.longitudeDelta
          ? currentRegion.longitudeDelta * zoomFactor
          : PointValue.point1;

        activeMapRef.current.animateToRegion(
          {
            latitude,
            longitude,
            latitudeDelta: newLatitudeDelta,
            longitudeDelta: newLongitudeDelta,
          },
          Timeout.timeout100,
        );
      } else {
        const currentRegion = region;
        const zoomFactor = PointValue.point4;
        const newLatitudeDelta = currentRegion?.latitudeDelta
          ? currentRegion.latitudeDelta * zoomFactor
          : PointValue.point1;
        const newLongitudeDelta = currentRegion?.longitudeDelta
          ? currentRegion.longitudeDelta * zoomFactor
          : PointValue.point1;

        setRegion({
          latitude,
          longitude,
          latitudeDelta: newLatitudeDelta,
          longitudeDelta: newLongitudeDelta,
        });
      }
    },
    [activeMapRef, region, isMaxZoom],
  );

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

  const handleRegionChangeComplete = useCallback(
    (newRegion: any) => {
      if (!newRegion?.latitude || !newRegion?.longitude) {
        return;
      }

      const threshold = isAndroid ? 0.005 : 0.001;
      const isRegionChanged =
        !region ||
        Math.abs(region.latitude - newRegion.latitude) > threshold ||
        Math.abs(region.longitude - newRegion.longitude) > threshold ||
        Math.abs(region.latitudeDelta - newRegion.latitudeDelta) > threshold ||
        Math.abs(region.longitudeDelta - newRegion.longitudeDelta) > threshold;

      // Check if we're at maximum zoom level
      const isAtMaxZoom =
        newRegion.latitudeDelta <= MIN_ZOOM_THRESHOLD &&
        newRegion.longitudeDelta <= MIN_ZOOM_THRESHOLD;
      setIsMaxZoom(isAtMaxZoom);

      if (isRegionChanged) {
        setRegion(newRegion);
        setLocation && setLocation(newRegion);
        handleLocationSelect && handleLocationSelect(newRegion);
      }
    },
    [region, setLocation, handleLocationSelect],
  );

  const onPressGameCard = (
    gameId: string,
    isOrganizer: boolean,
    gameDayId: string,
  ) => {
    navigate(BRACKET_PICKUP_PICKLEBALL, {
      screen: GAME_DETAILS,
      params: {
        gameId: gameId,
        isOrganizer: isOrganizer,
        gameDayId: gameDayId,
        routeFrom: Labels.exploreScreen.nearByGames,
      },
    });
  };

  const openUserDetails = item => {
    push(USER_PROFILE_OTHER, {
      userId: item?.uuid,
      routeFrom: Labels.exploreScreen.LookingToPlay,
    });
  };

  // Memoize the cluster render function to prevent unnecessary re-renders
  const renderCluster = useCallback(
    ({ id, geometry, properties }) => (
      <Marker
        key={`cluster-${id}`}
        coordinate={{
          latitude: geometry.coordinates[1],
          longitude: geometry.coordinates[0],
        }}
        onPress={() => {
          handleClusterPress(geometry.coordinates[1], geometry.coordinates[0]);
        }}
        tracksViewChanges={isAndroid ? false : true}
        anchor={{ x: 0.5, y: 0.5 }}
        stopPropagation={true}>
        <CustomClusterMarker count={properties.point_count} />
      </Marker>
    ),
    [handleClusterPress, isMaxZoom],
  );

  // Memoize court markers to prevent flickering
  const courtMarkers = useMemo(() => {
    if (!courts) return [];

    // Apply scattering algorithm when at maximum zoom
    const processedCourts = scatterOverlappingMarkers(courts, isMaxZoom);

    return processedCourts.map((court, index) => {
      if (
        !court?.latitude &&
        !court?.location_details?.latitude &&
        !court?.custom_latitude
      ) {
        return null;
      }

      return (
        <Marker
          key={`court-${court?.location_id || court?.latitude}-${index}`}
          coordinate={{
            latitude:
              court?._scattered_latitude ||
              court?.latitude ||
              court?.location_details?.latitude ||
              court?.custom_latitude,
            longitude:
              court?._scattered_longitude ||
              court?.longitude ||
              court?.location_details?.longitude ||
              court?.custom_longitude,
          }}
          onPress={() => handleMarkerPress(court)}
          tracksViewChanges={isAndroid ? false : true}
          stopPropagation={true}>
          {checkIfFav(court) ? <FavCourt /> : <PickleballCourt />}
        </Marker>
      );
    });
  }, [courts, favCourtIds, isMaxZoom]);

  // Memoize user location marker
  const userLocationMarker = useMemo(
    () => (
      <Marker
        coordinate={{
          latitude: userCurrentLocation?.latitude ?? 0,
          longitude: userCurrentLocation?.longitude ?? 0,
        }}
        tracksViewChanges={isAndroid ? false : true}
        anchor={{ x: 0.5, y: 0.5 }}
        centerOffset={{ x: 0, y: 0 }}
        cluster={false} // This excludes the marker from clustering
      >
        {isCourtIconAsMarker ? (
          isFavoriteCourt ? (
            <FavCourt />
          ) : (
            <PickleballCourt />
          )
        ) : (
          <UserCurrectLocation
            userProfilePicUri={userData?.profile_image || ''}
            coordinate={{
              latitude: userCurrentLocation?.latitude,
              longitude: userCurrentLocation?.longitude,
            }}
          />
        )}
      </Marker>
    ),
    [
      userCurrentLocation,
      isCourtIconAsMarker,
      isFavoriteCourt,
      userData?.profile_image,
    ],
  );

  // Memoize place marker
  const placeMarker = useMemo(() => {
    if (!marker) {
      return null;
    }
    return (
      <Marker
        key={`place-marker-${marker?.latitude}-${marker?.longitude}`}
        coordinate={{
          latitude: marker?.latitude || marker?.lat,
          longitude: marker?.longitude || marker?.lng,
        }}
        tracksViewChanges={isAndroid ? false : true}
        stopPropagation={true}
        cluster={false}
        anchor={{ x: 0.5, y: 1.0 }}>
        <PlaceMarker />
      </Marker>
    );
  }, [marker]);

  const renderBottomSheetView = () => {
    switch (type) {
      case CourtViewType.COURT:
        return selectedCourt ? (
          <ListItem
            item={selectedCourt}
            handleToggleFavourite={() => {}}
            favCourtIds={[]}
          />
        ) : null;
      case CourtViewType.GAME:
        return (
          <PublicGameCard
            item={selectedCourt}
            onPressGameCard={() =>
              onPressGameCard(
                selectedCourt?.uuid,
                selectedCourt?.is_organizer,
                selectedCourt?.next_game_day_id,
              )
            }
            isGameOnMap={true}
          />
        );
      case CourtViewType.LOOKING_TO_PLAY:
        return (
          <ProfileStatusCard
            item={changeFriendObj(
              selectedCourt,
              'Labels.setStatus.LookingToPlay',
            )}
            onCardPress={() => openUserDetails(selectedCourt)}
            setIsShowConfirmation={setIsShowConfirmation}
            setSelectedItem={setSelectedItem}
            containerStyle={styles.resetMargin}
          />
        );
      default:
        break;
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
        <MapViewClustering
          key="main-map"
          {...rest}
          ref={activeMapRef}
          style={[styles.mapView, mapStyle]}
          region={region}
          onRegionChangeComplete={handleRegionChangeComplete}
          userInterfaceStyle={theme.dark ? Themes.DARK : Themes.LIGHT}
          mapType={MapType.STANDARD}
          zoomControlEnabled
          onLongPress={handleLongPress}
          clusterColor={Color.green}
          animationEnabled={isAndroid ? false : true}
          renderCluster={renderCluster}
          clusteringEnabled={true}
          spiralEnabled={false}
          edgePadding={{ top: 50, left: 50, bottom: 50, right: 50 }}
          moveOnMarkerPress={false}
          tracksViewChanges={isAndroid ? false : true}>
          {userLocationMarker}
          {placeMarker}

          {!showBottomSheet && location?.latitude && location?.longitude && (
            <Circle
              center={{
                latitude: location.latitude,
                longitude: location.longitude,
              }}
              radius={radiusInMeters}
              fillColor={Color.rgbaBlack}
              strokeColor={Color.transparent}
              strokeWidth={BorderWidth.extraSmall}
            />
          )}

          {courtMarkers}
        </MapViewClustering>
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
          containerStyle={styles.modalColor}
          hasBackdrop={false}
          showCloseIcon={true}
          onClose={() => setSheetVisible(false)}>
          <View style={styles.bottomsheetView}>{renderBottomSheetView()}</View>
        </CustomBottomSheet>
      ) : null}

      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}

      <AlertModal
        isSheetVisible={isShowConfirmation}
        setSheetVisible={() => setIsShowConfirmation(false)}
        title={'Labels.exploreScreen.confirmFriendRequestSend'}
        alertFor={'Buttons.YES'}
        followUser={() => {
          setIsShowConfirmation(false);
          followUser(selectedItem?.userId);
        }}
      />
    </View>
  );
};

export default CustomMap;
