/* eslint-disable complexity */
import { getLocationByID } from '@apis/Services/courtsApiService';
import { Pink_heart } from '@assets/images';
import CheckIn from '@assets/images/court/checkIn';
import SunIcon from '@assets/images/court/sun';
import DefaultCourt1 from '@assets/images/defaultCourt1';
import DefaultCourt2 from '@assets/images/defaultCourt2';
import DefaultCourt3 from '@assets/images/defaultCourt3';
import EmptyHeart from '@assets/images/emptyHeart';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Height,
  Length,
  Percentages,
  Spacing,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import { Labels } from '@constants/labels';
import * as screens from '@constants/screens';
import { CourtDetailTabsEnum, CourtType, LocationDeltas } from '@enums/ENUM';
import { useFetchLocation } from '@hooks/useFetchLocation';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  NavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { RootState } from '@redux/store';
import { getFormattedDate } from '@screens/AddNewCourt/utils';
import { useTheme } from '@styles/theme/ThemeProvider';
import { isGuestUser } from '@utils/authRoles';
import {
  calculateDistance,
  getConvertedKmToMiles,
  getCourtAvailabilityMessage,
  getUserAddress,
  openMap,
} from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import { FontWeight } from '../../../../constants/common';
import { CourtDetails, CourtLocation, CourtsInfoRouteParams } from '../types';
import CourtAmenities from './CourtAmenities';
import CourtContact from './CourtContact';
import CourtFeatures from './CourtFeatures';
import { createStyles } from './styles';

const randomSVG = [DefaultCourt1, DefaultCourt2, DefaultCourt3];
const getRandomSVG = () => {
  const randomIndex = Math.floor(Math.random() * randomSVG.length);
  return randomSVG[randomIndex];
};

const CourtDetail = ({
  setIsEditEnable,
  activeTabId,
  setIsShareEnable,
  setChatId,
  setIsUserCheckedIn,
  markFavorite = false,
}) => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp<any>>();
  const { updateStatus, getStatus, loading } = useUserStatus();
  const route =
    useRoute<RouteProp<{ params: CourtsInfoRouteParams }, 'params'>>();
  const { courtId, isFavoriteCourt = false } = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const isGuestLogin = isGuestUser();
  const [courtDetails, setCourtDetails] = useState<CourtDetails>();
  const [courtLocation, setCourtLocation] = useState<CourtLocation>();
  const [currentLocation, setLocation] = useState<{
    latitude: number;
    longitude: number;
  }>({
    latitude: 0,
    longitude: 0,
  });
  const [distance, setDistance] = useState<number | null>(0);
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const {
    favCourtData,
    toggleFavourite,
    loading: favCourtLoading,
  } = useFavCourtLocation();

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
      const isFavourite = locationIds.includes(courtId);
      setIsFavorite(isFavourite);
      setFavCourtIds(locationIds);
    }
  }, []);

  useEffect(() => {
    if (
      userData &&
      userData?.uuid === courtDetails?.owner_uuid &&
      activeTabId === CourtDetailTabsEnum.details
    ) {
      setIsEditEnable(true);
    } else {
      setIsEditEnable(false);
    }
  }, [activeTabId, courtDetails]);

  useEffect(() => {
    if (userData && courtDetails?.type === CourtType.PUBLIC) {
      setIsShareEnable(true);
    } else if (
      courtDetails?.type === CourtType.PRIVATE &&
      userData?.uuid === courtDetails?.owner_uuid
    ) {
      setIsShareEnable(true);
    } else {
      setIsShareEnable(false);
    }
  }, [activeTabId, courtDetails]);

  useEffect(() => {
    const fetchLocationDetails = async () => {
      try {
        const data = await getLocationByID(courtId);
        const locationData = data?.location?.[0];
        setChatId(locationData?.channel_url);
        setIsUserCheckedIn(locationData?.user_checked_in);
        setCourtDetails(locationData);
        setCourtLocation({
          latitude: locationData?.latitude,
          longitude: locationData?.longitude,
          latitudeDelta: LocationDeltas.LATITUDE_DELTA,
          longitudeDelta: LocationDeltas.LONGITUDE_DELTA,
        });

        if (
          userData?.uuid === locationData?.owner_uuid &&
          activeTabId === CourtDetailTabsEnum.details
        ) {
          setIsEditEnable(true);
        }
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

  const handleToggleFavourite = (id: any) => {
    if (isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    setFavCourtIds(prevFavCourtIds => {
      const isFavourite = prevFavCourtIds.includes(id);
      const updatedFavCourtIds = isFavourite
        ? prevFavCourtIds.filter(item => item !== id)
        : [...prevFavCourtIds, id];
      setIsFavorite(!isFavorite);
      toggleFavourite(updatedFavCourtIds);
      return updatedFavCourtIds;
    });
  };
  useEffect(() => {
    if (markFavorite && courtDetails?.type == CourtType.PRIVATE) {
      handleToggleFavourite(Number(courtId));
    }
  }, [markFavorite, courtId, courtDetails]);

  const courtAvailabilityMessage = useMemo(
    () => courtDetails && getCourtAvailabilityMessage(courtDetails),
    [courtDetails],
  );
  if (isLoading) {
    return (
      <CommonSafeAreaView>
        <ActivityIndicatorComponent visible={isLoading} />
      </CommonSafeAreaView>
    );
  }

  const handleCopyAddress = () => {
    const address =
      courtDetails?.street_address +
      ', ' +
      getUserAddress(courtDetails) +
      ' ' +
      courtDetails?.zipcode;
    Clipboard.setString(address);

    ShowGlobalToast(
      'Address Copied!',
      ToastEnumType.success,
      Timeout.timeout3Sec,
      ToastEnumType.modal,
    );
  };

  const handleCheckIn = async () => {
    if (isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    let statusPayload = {
      status: CountInt.count3,
      playing_location_id: Number(courtId),
    };
    const updateStatusRes = await updateStatus(statusPayload);
    getStatus();
    const updatedDetail = {
      ...courtDetails,
      user_checked_in: true,
      players_count_checkedin:
        (courtDetails?.players_count_checkedin || CountInt.count0) +
        CountInt.count1,
      players_checkedin: [
        ...(courtDetails?.players_checkedin ?? []),
        userData.uuid,
      ],
    };
    setCourtDetails(updatedDetail);
    setIsUserCheckedIn(true);
  };

  const handleUnCheck = async () => {
    let statusPayload = {
      status: CountInt.count1,
      playing_location_id: courtId,
    };
    const updateStatusRes = await updateStatus(statusPayload);
    getStatus();
    const updatedDetail = {
      ...courtDetails,
      user_checked_in: false,
      players_count_checkedin:
        courtDetails?.players_count_checkedin > CountInt.count0
          ? courtDetails?.players_count_checkedin - CountInt.count1
          : courtDetails?.players_count_checkedin,
      players_checkedin: courtDetails?.players_checkedin?.filter(
        uuid => uuid !== userData?.uuid,
      ),
    };
    setCourtDetails(updatedDetail);
    setIsUserCheckedIn(false);
  };

  const handleCheckedInPlayers = () => {
    navigate(screens.ADD_COURT_NAVIGATOR, {
      screen: screens.COURT_PLAYERS,
      params: { courtId: courtId, playerIds: courtDetails?.players_checkedin },
    });
  };

  const renderFavIcon = () =>
    isFavorite ? (
      <View style={styles.paddingLeft4}>
        <Pink_heart height={Height.height30} width={Width.width30} />
      </View>
    ) : (
      <View style={styles.paddingLeft8}>
        <EmptyHeart color={theme.colors.text} />
      </View>
    );

  const renderCourtType = () => (
    <>
      {courtDetails?.court_types?.length > Length.length0 && (
        <>
          <View style={styles.divider} />
          <Text
            content={'Labels.addCourt.CourtType'}
            style={[styles.courtItemContainer]}
            fontSize={FontSizes.fontMedium3}
            fontWeight={FontWeight.semiBold}
          />
          {courtDetails?.court_types?.map((item, index) => (
            <CourtAmenities key={index} item={item} />
          ))}
        </>
      )}
    </>
  );

  const renderCourtFeatures = () => (
    <>
      {courtDetails?.surface_features?.length > Length.length0 && (
        <View>
          <View style={styles.divider} />
          <Text
            content={'Labels.exploreCourtScreen.Surface_And_Features'}
            style={[styles.courtItemContainer]}
            fontSize={FontSizes.fontMedium3}
            fontWeight={FontWeight.semiBold}
          />
          {courtDetails?.surface_features?.map((item, index) => (
            <CourtFeatures key={index} item={item} />
          ))}
        </View>
      )}
    </>
  );

  const renderAmenitiesSection = () => (
    <>
      {courtDetails?.amenities?.length > Length.length0 && (
        <>
          <View style={styles.divider} />
          <Text
            content={'Labels.exploreCourtScreen.Amenities'}
            style={[styles.courtItemContainer]}
            fontSize={FontSizes.fontMedium3}
            fontWeight={FontWeight.semiBold}
          />

          {courtDetails?.amenities?.map((item, index) => (
            <CourtAmenities key={index} item={item} />
          ))}
        </>
      )}
    </>
  );

  return (
    <>
      <ScrollView style={styles.container}>
        {courtDetails?.photos_videos?.[0]?.photo_link && (
          <ImageBackground
            source={{ uri: courtDetails.photos_videos[0].photo_link }}
            style={styles.image}></ImageBackground>
        )}
        <View style={styles.courtContainer}>
          <View style={styles.btnContainer}>
            <Button
              width={Percentages.percent48}
              title={Labels.exploreScreen.favorite}
              role={ButtonRole.transparentContainerYellow}
              color={theme.colors.text}
              rightImageComponent={renderFavIcon()}
              loading={favCourtLoading}
              showLoadingIndicator={favCourtLoading}
              onPress={() => handleToggleFavourite(courtDetails?.location_id)}
            />
            {courtDetails?.user_checked_in ? (
              <Button
                width={Percentages.percent48}
                title={Labels.exploreScreen.checkedIn}
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.text}
                rightImageComponent={
                  <View style={styles.paddingLeft8}>
                    <CheckIn color={theme.colors.text} />
                  </View>
                }
                onPress={handleUnCheck}
              />
            ) : (
              <Button
                width={Percentages.percent48}
                title={Labels.exploreScreen.checkIn}
                role={ButtonRole.transparentContainerYellow}
                color={theme.colors.text}
                rightImageComponent={
                  <View style={styles.paddingLeft8}>
                    <CheckIn color={theme.colors.text} />
                  </View>
                }
                onPress={handleCheckIn}
                loading={loading}
                showLoadingIndicator={loading}
              />
            )}
          </View>
          <View style={styles.distanceTimeRow}>
            {courtDetails?.courts_availabilities?.length > Length.length0 && (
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
                <Text
                  content={`• ${getConvertedKmToMiles(distance)}`}
                  color={theme.colors.text}
                  fontSize={FontSizes.fontMedium3}
                  fontFamily={Fonts.workSansMedium}
                />
              </View>
            ) : null}
          </View>

          <View style={styles.titleContainer}>
            <Text
              style={styles.title}
              content={courtDetails?.court_name}
              color={theme.colors.text}
            />
          </View>

          {courtDetails?.players_count_checkedin > Length.length0 && (
            <Pressable
              onPress={handleCheckedInPlayers}
              style={styles.marginTop12}>
              <Text
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
                content={`${courtDetails?.players_count_checkedin} ${courtDetails?.players_count_checkedin > 1 ? 'Players' : 'Player'} checked in`}
                color={theme.colors.primary}
              />
            </Pressable>
          )}
          <View style={styles.wheatherContainer}>
            <View style={styles.iconDegree}>
              {/* TODO weather icon is not valid */}
              {false ? (
                <Image source={{ uri: courtDetails?.weather?.icon + '.svg' }} />
              ) : (
                <SunIcon color={theme.colors.primary} />
              )}
              <Text
                style={styles.degreeTitle}
                content={courtDetails?.weather?.temperature_apparent}
              />
            </View>
            <View style={styles.padding12}>
              <Text
                content={courtDetails?.weather?.condition}
                fontSize={FontSizes.fontMedium1}
                fontWeight={FontWeight.medium}
                lineHeight={Spacing.large3}
              />
              <Text
                content={getFormattedDate()}
                fontSize={FontSizes.fontSmall4}
                fontWeight={FontWeight.normal}
                lineHeight={Spacing.large2}
                color={Color.lightGray}
              />
            </View>
          </View>
          <View style={styles.marginTop24}>
            <CourtContact courtInfo={courtDetails} />
          </View>
          <View style={[styles.btnContainer, styles.marginTop24]}>
            <Button
              width={Percentages.percent48}
              title={'Labels.addCourt.GetDirections'}
              role={ButtonRole.transparentContainerYellow}
              color={theme.colors.text}
              onPress={() =>
                openMap(
                  courtDetails?.latitude,
                  courtDetails?.longitude,
                  courtDetails?.full_address,
                )
              }
            />

            <Button
              width={Percentages.percent48}
              title={'Labels.addCourt.CopyAddress'}
              role={ButtonRole.transparentContainerYellow}
              color={theme.colors.text}
              onPress={() => handleCopyAddress()}
            />
          </View>
          {renderCourtType()}
          {renderCourtFeatures()}
          {renderAmenitiesSection()}
        </View>
      </ScrollView>
    </>
  );
};

export default CourtDetail;
