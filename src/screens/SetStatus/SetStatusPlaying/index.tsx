import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Percentages,
  PointValue,
  Spacing,
  Timeout,
} from '@constants/common';
import { FlatList, Linking, TouchableOpacity, View } from 'react-native';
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
import DeviceInfo from 'react-native-device-info';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import { openSettings } from 'react-native-permissions';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import useLocationPermission from '@hooks/useLocationPermission';
import { getCurrentPosition } from '@utils/commonUtils';

const SetStatusPlaying = ({
  onCourtSelect,
  setVisibility,
  visibility,
}: SetStatusPlayingProps) => {
  const [selectedCourt, setSelectedCourt] = useState(null);
  const { status } = useSelector(
    (state: RootState) => state?.reducer?.userStatus,
  );
  const dispatch = useDispatch();
  const isGuestLogin = isGuestUser();
  const [isLoadMore, setIsLoadMore] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setfilteredData] = useState([]);

  const [location, setLocation] = useState(null);
  const { hasPermission } = useLocationPermission();

  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });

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
          .toLowerCase()
          .includes(searchText.toLowerCase());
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
  const renderCourtTimeListItem = ({ item, index }) => {
    const isSelected = selectedCourt?.location_id === item?.location_id;
    const isFavorite = item?.flags?.includes('favorite');

    return (
      <TouchableOpacity onPress={() => handleCourtSelection(item)}>
        <Card>
          <View style={styles.listItemView}>
            <View style={styles.listFirstItemView}>
              {isFavorite ? <FavouriteSelected /> : <LocBlack />}
              <View style={styles.width100}>
                <Text
                  content={item?.court_name?.trim()}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontSmall4}
                  lineHeight={Spacing.large2}
                  style={styles.textStyle}
                />
                <Text
                  content={item?.full_address}
                  fontFamily={Fonts.sfProRegular}
                  fontSize={FontSizes.fontSmall4}
                  style={styles.textStyle}
                  color={Color.aquaMarine1}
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
                  color={Color.white}
                />
              </View>
            </View>
            {isSelected ? (
              <RadioSelected
                strokColor={Color.black}
                fillColor={Color.arcticLime}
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

  const addCourtPress = () => {
    if (isGuestLogin) {
      dispatch(setShowSignupModal(true));
    } else {
      navigate(ADD_COURT_NAVIGATOR, {
        screen: ADD_NEW_COURT,
      });
    }
  };

  const handleGoToSetting = async () => {
    try {
      const enabled = await DeviceInfo.isLocationEnabled();
      if (isiOS) {
        if (enabled) {
          Linking.openURL(OPEN_APP_SETTINGS);
        } else {
          Linking.openURL(OPEN_LOCATION_SETTINGS);
        }
      } else {
        if (enabled) {
          openSettings();
        } else {
          Linking.openSettings().catch(() => {});
        }
      }
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GPS_ON_OFF);
    }
  };

  return (
    <View style={styles.mainContainer}>
      {!location?.latitude && !isLocationFetching ? (
        <View style={styles.accessLocationContainer}>
          <LocationDeniedView
            customStyle={styles.margin0}
            handleGoToSetting={handleGoToSetting}
            buttonLabel={t('Labels.exploreScreen.AllowAccess')}
            title={t('Labels.exploreScreen.NoLocationGameText')}
          />
        </View>
      ) : (
        <KeyboardAvoidView>
          {loading && !isLoadMore ? (
            <View style={styles.loadingView}>
              <ActivityIndicatorComponent visible={loading} withModal={false} />
            </View>
          ) : (
            <View style={styles.locationContainer}>
              <>
                {listData.length > CountInt.count0 ? (
                  <SetStatusToggle
                    setVisibility={setVisibility}
                    visibility={visibility}
                  />
                ) : null}

                <View style={globalStyles.marginTop24} />
                {listData.length > CountInt.count0 ? (
                  <Text
                    content="Labels.setStatus.Select_Courts"
                    fontFamily={Fonts.workSansSemiBold}
                    fontSize={FontSizes.fontMedium3}
                    color={Color.white}
                    lineHeight={Spacing.large3}
                    style={globalStyles.marginBottom11}
                  />
                ) : null}
                {listData.length > CountInt.count0 ? (
                  <SearchBar
                    searchText={searchText}
                    handleSearch={handleSearch}
                    placeHolder={'Placeholders.SEARCH_COURT'}
                  />
                ) : null}
                {!loading &&
                  filteredData.length === CountInt.count0 &&
                  listData?.length > CountInt.count0 && (
                    <NoCourtData addCourtPress={addCourtPress} />
                  )}
                <FlatList
                  data={searchText ? filteredData : listData}
                  keyExtractor={(item, index) => `${item.location_id}_${index}`}
                  renderItem={renderCourtTimeListItem}
                  contentContainerStyle={styles.flatlistStyle}
                  onEndReachedThreshold={PointValue.point5}
                  showsVerticalScrollIndicator={false}
                  scrollEnabled
                  scrollEventThrottle={
                    isiOS ? Timeout.Timeout700 : CountInt.count0
                  }
                  onMomentumScrollBegin={resetMomentumInvited}
                  onEndReached={() => handleLoadMoreInvited()}
                  ListFooterComponent={() =>
                    loadingMore ? <PaginationFooter /> : null
                  }
                />
              </>
            </View>
          )}
        </KeyboardAvoidView>
      )}
    </View>
  );
};

export default SetStatusPlaying;
