import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Length,
  PAYWALL_OFFERINGS,
  PointValue,
  Spacing,
  Timeout,
} from '@constants/common';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FavouriteSelected,
  LocBlack,
  RadioSelected,
  RadioUnseleted,
} from '@assets/images';
import { SetStatusPlayingProps } from './types';
import { RootState } from '@redux/store';
import NoCourtData from '@screens/ProfileFavCourts/NoCourtData';
import { isGuestUser } from '@utils/authRoles';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';
import { navigate } from '@utils/navUtils';
import { ADD_COURT_NAVIGATOR, ADD_NEW_COURT } from '@constants/screens';
import PaginationFooter from '@components/PaginationFooter';
import { isiOS } from '@constants/platform';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Card from '@components/Card';
import SetStatusToggle from '@components/SetStatusToggle';
import globalStyles from '@styles/globalStyles';
import SearchBar from '@components/NewSearchBar';
import { t } from 'i18next';
import { useFetchCombinedCourts } from '@redux/hooks/useFetchCombinedCourts';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';
import { useFetchLocation } from '@hooks/useFetchLocation';
import LocationDeniedView from '@components/LocationDeniedView';
import useLocationPermission from '@hooks/useLocationPermission';
import { getCurrentPosition, handleGoToSetting } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFetchCourts } from '@redux/hooks/useFetchCourts';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { usePaywall } from '@hooks/usePaywall';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import * as screens from '@constants/screens';

const SetStatusPlaying = ({
  onCourtSelect,
  setVisibility,
  visibility,
}: SetStatusPlayingProps) => {
  const { theme } = useTheme();
  const [selectedCourt, setSelectedCourt] = useState(null);
  const { status } = useSelector(
    (state: RootState) => state?.reducer?.userStatus,
  );
  const dispatch = useDispatch();
  const isGuestLogin = isGuestUser();
  const [isLoadMore, setIsLoadMore] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setfilteredData] = useState([]);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [showView, setShowView] = useState(false);

  const [location, setLocation] = useState(null);
  const { hasPermission } = useLocationPermission();

  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });

  const userProps = useUserTrackingProps();
  const { userData } = useGetUserDetails();

  const { checkAlreadyCreatedCourt, isCourtCountChecking } = useFetchCourts();

  const hasUnlimitedAccess =
    !!userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS ||
    !!userData?.role_permissions?.GAME_MAKER_ADMIN;

  const { triggerPaywall, isSubscribed } = usePaywall();

  const handleNavigationToAddCourt = () => {
    navigate(ADD_COURT_NAVIGATOR, {
      screen: ADD_NEW_COURT,
    });
  };

  const openPaywall = useCallback(async () => {
    const didSubscribe = await triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.ADD_COURT,
      onAlreadySubscribed: () => {
        handleNavigationToAddCourt();
      },
      onClose: () => {
        // logicwhen the user closes the paywall
      },
    });

    if (didSubscribe) {
      handleNavigationToAddCourt();
    }
  }, [triggerPaywall, handleNavigationToAddCourt]);

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
    }
  }, [hasPermission]);

  const { courtsData, loading, loadMoreCourts, loadingMore, hasMoreData } =
    useFetchCombinedCourts();
  const listData = courtsData?.locations;
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowView(true);
    }, Timeout.timeout4Sec);

    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (status?.playing_location_id) {
      const courtFromStore = courtsData?.locations?.find(
        court => status.playing_location_id === court.location_id,
      );

      if (courtFromStore) {
        setSelectedCourt(courtFromStore);
        onCourtSelect && onCourtSelect(courtFromStore);
      }
    }
  }, [status?.playing_location_id, courtsData?.locations, location?.latitude]);
  const onEndReachedInvitedList = useRef(false);

  useEffect(() => {
    if (searchText.trim() === '') {
      setfilteredData(listData);
    } else {
      const filtered = listData?.filter(court => {
        return court?.court_name
          ?.toLowerCase()
          .includes(searchText?.toLowerCase());
      });
      setfilteredData(filtered);
    }
  }, [searchText, listData]);
  const handleSearch = value => setSearchText(value);

  const resetMomentumInvited = () => {
    onEndReachedInvitedList.current = false;
  };

  const handleLoadMoreInvited = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedInvitedList.current = true;
      loadMoreCourts();
    }
  };
  useEffect(() => {
    if (
      !loading &&
      courtsData?.locations?.length > Length.length0 &&
      (filteredData?.length == Length.length0 ||
        listData?.length == Length.length0)
    ) {
      setHasLoadedOnce(true);
    } else {
      setHasLoadedOnce(false);
    }
  }, [loading, courtsData, filteredData, listData]);
  const renderCourtTimeListItem = ({ item, index }) => {
    const isSelected = selectedCourt?.location_id === item?.location_id;
    const isFavorite = item?.flags?.includes('favorite');

    return (
      <TouchableOpacity onPress={() => handleCourtSelection(item)}>
        <Card>
          <View style={styles.listItemView}>
            <View style={styles.listFirstItemView}>
              {isFavorite ? (
                <FavouriteSelected />
              ) : (
                <LocBlack
                  fill={theme.colors.primary}
                  color={theme.colors.background}
                />
              )}
              <View style={styles.width100}>
                <Text
                  content={item?.court_name?.trim()}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontSmall4}
                  lineHeight={Spacing.large2}
                  style={[
                    styles.textStyle,
                    { color: theme.dark ? Color.white : Color.chineseBlack },
                  ]}
                />
                <Text
                  content={item?.full_address}
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontSmall4}
                  style={styles.textStyle}
                  color={theme.dark ? Color.aquaMarine1 : Color.greyDim}
                />
                <Text
                  content={
                    item?.count_friends_playing > CountInt.count0
                      ? `${item?.count_friends_playing} ${t('Labels.exploreScreen.FriendsPlaying')}`
                      : item?.count_friends_playing +
                        ` ${t('Labels.exploreScreen.friend')} ${t('Labels.exploreScreen.Playing')}`
                  }
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontSmall4}
                  style={styles.textStyle}
                  color={theme.dark ? Color.white : Color.chineseBlack}
                />
              </View>
            </View>
            {isSelected ? (
              <RadioSelected
                strokColor={theme?.dark ? Color.black : Color.white}
                fillColor={theme.colors.primary}
              />
            ) : (
              <RadioUnseleted fillColor={Color.lightGrey} />
            )}
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const handleCourtSelection = court => {
    if (selectedCourt?.location_id === court?.location_id) {
      setSelectedCourt(null);
      onCourtSelect && onCourtSelect(null);
    } else {
      setSelectedCourt(court);
      onCourtSelect && onCourtSelect(court);
    }
  };

  const addCourtPress = async () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      const courtCount = await checkAlreadyCreatedCourt();
      if (hasUnlimitedAccess || isSubscribed) {
        handleNavigationToAddCourt();
      } else if (
        courtCount?.owned_courts_count >= CountInt.count1 &&
        !isSubscribed
      ) {
        setTimeout(() => {
          openPaywall();
        }, Timeout.timeout100);
      } else {
        handleNavigationToAddCourt();
      }
      amplitudeTrackEvent(amplitudeEvents.ADD_COURT, userProps, {
        screenName: screens.SET_STATUS,
      });
    }
  };

  return (
    <View style={styles.mainContainer}>
      <KeyboardAvoidView>
        <View style={styles.locationContainer}>
          <>
            <View
              style={{
                backgroundColor: Color.whiteSmoke,
                padding: Spacing.medium2,
                borderRadius: Spacing.medium2,
              }}>
              <SetStatusToggle
                setVisibility={setVisibility}
                visibility={visibility}
              />
            </View>
            <View style={globalStyles.marginTop24} />
            <Text
              content="Labels.setStatus.Select_Courts"
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
              color={theme.colors.text}
              lineHeight={Spacing.large3}
              style={globalStyles.marginBottom11}
            />
            <SearchBar
              searchText={searchText}
              handleSearch={handleSearch}
              placeHolder={'Placeholders.SEARCH_PLACEHOLDER'}
            />
            {!location?.latitude && !isLocationFetching ? (
              <LocationDeniedView
                customStyle={styles.margin0}
                handleGoToSetting={handleGoToSetting}
                buttonLabel={t('Labels.exploreScreen.AllowAccess')}
                title={t('Labels.exploreScreen.NoLocationCourtText')}
              />
            ) : null}

            {showView &&
              (hasLoadedOnce ||
                courtsData?.locations?.length === 0 ||
                (filteredData?.length === CountInt.count0 &&
                  listData?.length > CountInt.count0)) && (
                <NoCourtData addCourtPress={addCourtPress} />
              )}

            {loading && !isLoadMore ? (
              <View style={styles.loadingView}>
                <ActivityIndicatorComponent
                  visible={loading}
                  withModal={false}
                />
              </View>
            ) : null}
            <FlatList
              data={searchText ? filteredData : listData}
              keyExtractor={(item, index) => `${item.location_id}_${index}`}
              renderItem={renderCourtTimeListItem}
              contentContainerStyle={styles.flatlistStyle}
              onEndReachedThreshold={PointValue.point5}
              showsVerticalScrollIndicator={false}
              scrollEnabled
              scrollEventThrottle={isiOS ? Timeout.Timeout700 : CountInt.count0}
              onMomentumScrollBegin={resetMomentumInvited}
              onEndReached={() => handleLoadMoreInvited()}
              ListFooterComponent={() =>
                loadingMore ? <PaginationFooter /> : null
              }
            />
          </>
        </View>
      </KeyboardAvoidView>
    </View>
  );
};

export default SetStatusPlaying;
