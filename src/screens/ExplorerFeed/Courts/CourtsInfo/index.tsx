import {
  View,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import {
  ArrowDown,
  ArrowUp,
  FavouriteSelected,
  FavouriteUnselected,
  Location_marker,
} from '@assets/images';
import Text from '@components/Text';
import OnboardingFooter from '@components/Footer/Onboarding';
import { createStyles } from './styles';
import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  calculateDistance,
  getConvertedKmToMiles,
  getCourtAvailabilityMessage,
  openMap,
} from '@utils/commonUtils';
import {
  Color,
  Dimension,
  Fonts,
  FontSizes,
  MapRadius,
} from '@constants/common';
import CustomMap from '@components/CustomMap';
import { LocationDeltas } from '@enums/ENUM';
import CourtAvailabilities from './CourtAvailibilities';
import CourtFeatures from './CourtFeatures';
import CourtContact from './CourtContact';
import HorizontalRule from '@components/HorizontalRule';
import CourtAmenities from './CourtAmenities';
import { useTranslation } from 'react-i18next';
import { getLocationByID } from '@apis/Services/courtsApiService';
import CourtNetLines from './CourtNetLines';
import { useFetchLocation } from '@hooks/useFetchLocation';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { CourtDetails, CourtLocation, CourtsInfoRouteParams } from '../types';
import DefaultCourt1 from '@assets/images/defaultCourt1';
import DefaultCourt2 from '@assets/images/defaultCourt2';
import DefaultCourt3 from '@assets/images/defaultCourt3';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useTheme } from '@styles/theme/ThemeProvider';
import { pop } from '@utils/navUtils';

const randomSVG = [DefaultCourt1, DefaultCourt2, DefaultCourt3];
const getRandomSVG = () => {
  const randomIndex = Math.floor(Math.random() * randomSVG.length);
  return randomSVG[randomIndex];
};

const CourtsInfo = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp<any>>();
  const route =
    useRoute<RouteProp<{ params: CourtsInfoRouteParams }, 'params'>>();
  const { courtId, isFavoriteCourt = false } = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [courtDetails, setCourtDetails] = useState<CourtDetails>();
  const [courtLocation, setCourtLocation] = useState<CourtLocation>();
  const [currentLocation, setLocation] = useState<{
    latitude: number;
    longitude: number;
  }>({
    latitude: 0,
    longitude: 0,
  });
  const [isAvailibilityVisible, setIsAvailibilityVisible] = useState(false);
  const [distance, setDistance] = useState<number | null>(0);

  const { favCourtData, toggleFavourite } = useFavCourtLocation();
  const [favCourtIds, setFavCourtIds] = useState([]);
  const [isFavorite, setIsFavorite] = useState(isFavoriteCourt);

  const { isLoading: isLocationFetching } = useFetchLocation({ setLocation });
  const { theme } = useTheme();
  const styles = createStyles(theme);
  useEffect(() => {
    if (favCourtData?.data?.locations) {
      const locationIds = favCourtData.data.locations.map(
        location => location?.location_id,
      );
      setFavCourtIds(locationIds);
    }
  }, [favCourtData]);

  useEffect(() => {
    const fetchLocationDetails = async () => {
      try {
        const data = await getLocationByID(courtId);
        const locationData = data?.location?.[0];
        setCourtDetails(locationData);
        setCourtLocation({
          latitude: locationData?.latitude,
          longitude: locationData?.longitude,
          latitudeDelta: LocationDeltas.LATITUDE_DELTA,
          longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
        });
      } catch {
        // Handle error
      } finally {
        setIsLoading(false);
      }
    };
    fetchLocationDetails();
  }, [courtId]);

  useEffect(() => {
    setDistance(
      calculateDistance(
        courtDetails?.latitude,
        courtDetails?.longitude,
        currentLocation?.latitude,
        currentLocation?.longitude,
      ),
    );
  }, [courtDetails, currentLocation, isLocationFetching]);

  const RandomSVG = useMemo(() => getRandomSVG(), [courtId]);

  const handleAvailabilityToggle = useCallback(() => {
    setIsAvailibilityVisible(prevState => !prevState);
  }, []);

  const handleToggleFavourite = (id: any) => {
    setFavCourtIds(prevFavCourtIds => {
      const isFavourite = prevFavCourtIds.includes(id);
      const updatedFavCourtIds = isFavourite
        ? prevFavCourtIds.filter(item => item !== id)
        : [...prevFavCourtIds, id];

      setIsFavorite(!isFavourite);
      toggleFavourite(updatedFavCourtIds);

      return updatedFavCourtIds;
    });
  };

  const courtAvailabilityMessage = useMemo(
    () => courtDetails && getCourtAvailabilityMessage(courtDetails),
    [courtDetails],
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.mainContainer}>
        <ActivityIndicatorComponent visible={isLoading} />
      </SafeAreaView>
    );
  }

  const renderFavIcon = () =>
    isFavorite ? <FavouriteSelected /> : <FavouriteUnselected />;

  const renderAvailabilitySection = () => (
    <>
      {courtDetails?.courts_availabilities?.length > 0 && (
        <View
          style={[
            styles.showAvilibilitiesContainer,
            styles.marginTop32,
            styles.marginBottom8,
          ]}>
          <Text
            content={courtAvailabilityMessage}
            links={[
              {
                text: 'Labels.common.Open',
                onPress: () => {},
                style: {
                  color: courtAvailabilityMessage
                    ? theme.colors.linkColor
                    : theme.colors.text,
                },
              },
            ]}
            color={theme.colors.text}
            fontSize={FontSizes.fontMedium3}
            fontFamily={Fonts.workSansMedium}
          />
          <TouchableOpacity
            style={styles.marginLeft8}
            onPress={handleAvailabilityToggle}>
            {isAvailibilityVisible ? <ArrowUp /> : <ArrowDown />}
          </TouchableOpacity>
        </View>
      )}
      {isAvailibilityVisible &&
        courtDetails?.courts_availabilities?.map((item, index) => (
          <CourtAvailabilities key={index} item={item} />
        ))}
    </>
  );

  const renderCourtFeatures = () => (
    <View style={styles.courtItemContainer}>
      {courtDetails?.surface_features?.map((item, index) => (
        <CourtFeatures key={index} item={item} />
      ))}
      {courtDetails?.net_lines?.map((item, index) => (
        <CourtNetLines key={index} item={item} />
      ))}
    </View>
  );

  const renderAmenitiesSection = () => (
    <>
      {courtDetails?.amenities?.length > 0 && (
        <>
          <Text
            content={'Labels.exploreCourtScreen.Amenities'}
            style={[styles.h3, styles.courtItemContainer]}
          />
          {courtDetails?.amenities?.map((item, index) => (
            <CourtAmenities key={index} item={item} />
          ))}
        </>
      )}
    </>
  );

  return (
    <SafeAreaView style={styles.mainContainer}>
      <ScrollView style={styles.container}>
        {courtDetails?.photos_videos?.[0]?.photo_link ? (
          <ImageBackground
            source={{ uri: courtDetails.photos_videos[0].photo_link }}
            style={styles.image}>
            <TouchableOpacity
              style={styles.favoriteIcon}
              onPress={() => handleToggleFavourite(courtDetails?.location_id)}>
              {renderFavIcon()}
            </TouchableOpacity>
          </ImageBackground>
        ) : (
          <View>
            <RandomSVG />
            <TouchableOpacity
              style={styles.favoriteIcon}
              onPress={() => handleToggleFavourite(courtDetails?.location_id)}>
              {renderFavIcon()}
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.courtContainer}>
          <View style={styles.titleContainer}>
            <Text
              style={styles.title}
              content={courtDetails?.court_name}
              color={theme.colors.text}
            />
          </View>
          <View style={styles.distanceTimeRow}>
            {courtDetails?.courts_availabilities?.length > 0 && (
              <Text
                content={`${courtAvailabilityMessage}`}
                links={[
                  {
                    text: t('Labels.common.Open'),
                    onPress: () => {},
                    style: {
                      color: courtAvailabilityMessage
                        ? theme.colors.linkColor
                        : theme.colors.text,
                    },
                  },
                ]}
                color={theme.colors.text}
                fontSize={FontSizes.fontMedium3}
                fontFamily={Fonts.workSansMedium}
                style={styles.openTimeContainer}
              />
            )}
            {distance ? (
              <View style={styles.distanceContainer}>
                <Location_marker
                  color={Color.aquaMarine1}
                  width={Dimension.xxSmall3}
                  height={Dimension.xxSmall3}
                />
                <Text
                  content={`${getConvertedKmToMiles(distance)}`}
                  color={theme.colors.text}
                  fontSize={FontSizes.fontMedium3}
                  fontFamily={Fonts.workSansMedium}
                />
              </View>
            ) : null}
          </View>
          {courtDetails?.badges && (
            <View style={styles.courtInfo}>
              <Text style={styles.courtsCount} content={courtDetails.badges} />
            </View>
          )}
          {renderCourtFeatures()}
          {courtDetails?.courts_availabilities?.length > 0 && (
            <>
              <HorizontalRule />
              <Text
                content={'Labels.exploreCourtScreen.About_This_Court'}
                style={styles.aboutCourt}
                color={theme.colors.text}
              />
              <Text
                content={'Labels.exploreCourtScreen.Business_Hrs'}
                style={styles.h3}
                color={theme.colors.text}
              />
            </>
          )}
          {renderAvailabilitySection()}
          {renderAmenitiesSection()}

          {(courtDetails?.website || courtDetails?.phone) && (
            <>
              <HorizontalRule />
              <Text
                content={'Labels.exploreCourtScreen.Contact'}
                style={styles.contactTitle}
                color={theme.colors.text}
              />
              <CourtContact courtInfo={courtDetails} />
            </>
          )}

          {!!courtLocation?.latitude && (
            <>
              <Text
                content={'Labels.exploreCourtScreen.Getting_There'}
                style={styles.mapTitle}
                color={theme.colors.text}
              />
              <View style={styles.map}>
                <CustomMap
                  location={courtLocation}
                  isFullScreenMap
                  isCourtIconAsMarker
                  isFavoriteCourt={isFavoriteCourt}
                  radius={MapRadius}
                  scrollEnabled={false}
                  isCurrentLocationMarker={false}
                />
              </View>
            </>
          )}
          <Text
            content={courtDetails?.full_address}
            style={styles.h3}
            color={theme.colors.text}
          />
        </View>
      </ScrollView>
      <View style={styles.bottomSpace}>
        <OnboardingFooter
          backTitle={'Buttons.BACK_TO_COURTS'}
          nextTitle={'Buttons.DIRECTIONS'}
          onBackPress={() => pop(2)}
          onNextPress={() =>
            openMap(
              courtDetails?.latitude,
              courtDetails?.longitude,
              courtDetails?.full_address,
            )
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default CourtsInfo;
