import React, { useEffect, useRef, useState } from 'react';
import { FlatList, View, Linking, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { useFetchLocation } from '@hooks/useFetchLocation';
import SignUpModal from '@components/SignUpModal';
import { openSettings } from 'react-native-permissions';
import { useTranslation } from 'react-i18next';
import globalStyles from '@styles/globalStyles';
import { isiOS } from '@constants/platform';
import { getStatusNameById } from '@utils/commonUtils';
import { isGuestUser } from '@utils/authRoles';
import {
  OPEN_APP_SETTINGS,
  OPEN_LOCATION_SETTINGS,
} from '@constants/settingConstants';
import DeviceInfo from 'react-native-device-info';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import ProfileStatusCard from '@components/ProfileStatusCard';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { changeFriendObj } from '../../../models/friendsGameModel';
import NoDataComponent from '@components/NoDataComponent';
import PaginationFooter from '@components/PaginationFooter';
import { USER_PROFILE_OTHER } from '@constants/screens';
import { push } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  PointValue,
  TimeInSeconds,
  ToastEnumType,
} from '@constants/common';
import FriendsFilter from '@components/Filters/FriendsFilter';
import { SliderValues } from '@enums/ENUM';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useFollowUser from '@redux/hooks/useFollowUser';
import Text from '@components/Text';
import ComingSoonModal from '@components/ComingSoonModal';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import { FindNewFriendsProps } from './types';
import InviteManuallyModal from '@screens/UserProfile/component/InviteManuallyModal';
import useManualInvite from '@screens/UserProfile/hooks/useManualInvite';
import { ShowGlobalToast } from '@utils/toastProvider';
import usePickleballSearchPlayer from '@redux/hooks/usePickleballSearchPlayers';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { defaultGender } from '../../../data/DummyDataList';
import { SearchPlayerParams } from '@apis/Services/userProfileService';
const FriendsFeed = ({ setSliderValueToDropdown }: FindNewFriendsProps) => {
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const isGuestLogin = isGuestUser();
  const { t } = useTranslation();
  const [selectedGender, setSelectedGender] = useState<string[]>([defaultGender]);
  const [ageRange, setAgeRange] = useState<number[]>([]);
  const [ratingRange, setRatingRange] = useState<number[]>([]);
  const [isVisiblePlayerFilter, setIsVisiblePlayerFilter] = useState(false);
  const [sliderValue, setSliderValue] = useState(SliderValues.DEFAULT);
  const onEndReachedCalledDuringMomentum = useRef(false);
  const { followUser } = useFollowUser();
  const [showComingSoonModal, setShowComingSoonModal] =
    useState<boolean>(false);
  const [isShowConfirmation, setIsShowConfirmation] = useState<boolean>(false);
  const [isSheetVisible, setSheetVisible] = useState<boolean>(false);

  const [selectedItem, setSelectedItem] = useState<boolean>(null);
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const [isNoApiCall, setIsNoApiCall] = useState(false);
  const [filterParams, setFilterParams] = useState<SearchPlayerParams>({});
  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();

  const {
    pickleballPlayerData,
    loading,
    loadMoreUser,
    loadingMore,
    hasMoreData,
    getPickleballPlayerList,
    page,
    setPage,
  } = usePickleballSearchPlayer();
  const mapLocation = selectedLocation ? selectedLocation : location;

  const { handleManualInvite, manualInviteData, clearManualInviteStateData } =
    useManualInvite();
  const noFriends = () => {
    return <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />;
  };

  useEffect(() => {
    if (manualInviteData?.success) {
      ShowGlobalToast(
        'Labels.exploreScreen.inviteSent',
        ToastEnumType.success,
        TimeInSeconds.TIME_1000,
        ToastEnumType.modal,
      );
    }

    clearManualInviteStateData();
  }, [manualInviteData]);

  useEffect(() => {
    if (mapLocation) {
      const latitude = selectedLocation ? selectedLocation?.latitude : mapLocation?.latitude;
      const longitude = selectedLocation ? selectedLocation?.longitude : mapLocation?.longitude;
      const locationFilter = {
        lat: latitude,
        long: longitude
      }
      setFilterParams(locationFilter);
    }
  }, [selectedLocation, mapLocation]);

  useEffect(() => {
    if(filterParams && filterParams.lat){
      getPickleballPlayerList(page, debouncedSearchText, filterParams);
    }
  }, [filterParams, debouncedSearchText]);

  const onFollow = (id: string) => {
    followUser(id);
  };

  const openUserDetails = item => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      push(USER_PROFILE_OTHER, {
        userId: item?.uuid,
        routeFrom: Labels.exploreScreen.FindNewFriends,
      });
    }
  };

  const getFilterParams = () => {
    let filterParam: SearchPlayerParams = {radius: sliderValue};
   
    if (selectedGender?.length) {
      filterParam['gender'] = selectedGender[0];
    }
    if (ageRange?.length) {
      filterParam['age_from'] = ageRange[0];
      filterParam['age_to'] = ageRange[1];
    }
    if (ratingRange?.length) {
      filterParam['rating_from'] = ratingRange[0];
      filterParam['rating_to'] = ratingRange[1];
    }
    return filterParam;
  };

  const handleClear = () => {
    setIsNoApiCall(true);
    setSearchText('');
  };

  const onChangeText = (text: string) => {
    if (isLocationSelected) {
      setDebouncedSearchText('');
    } else {
      const q = sanitizeText(text);
      setIsNoApiCall(false);
      setSearchText(q);
      setDebouncedSearchText(q)
    }
  };

  const handleLoadMore = () => {
    if (hasMoreData && !loadingMore) {
      onEndReachedCalledDuringMomentum.current = true;
      loadMoreUser();
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <TouchableOpacity onPress={() => setSheetVisible(true)}>
        <Text
          content="Labels.exploreScreen.inviteManually"
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          lineHeight={CountInt.count24}
          color={Color.arcticLime}
          style={styles.marginLeft16}
        />
      </TouchableOpacity>
      {loading ? (
        <ActivityIndicatorComponent visible={loading} withModal={false} />
      ) : (
        <FlatList
          style={globalStyles.marginTop16}
          data={pickleballPlayerData ?? []}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={globalStyles.paddingBottom64}
          renderItem={({ item }) => (
            <ProfileStatusCard
              item={changeFriendObj(
                item,
                getStatusNameById(0),  // No Status
                true,
              )}
              onCardPress={() => openUserDetails(item)}
              fromFindNewFriend={true}
              setIsShowConfirmation={setIsShowConfirmation}
              setSelectedItem={setSelectedItem}
            />
          )}
          ListEmptyComponent={
            pickleballPlayerData?.length > CountInt.count0 ? null : noFriends
          }
          onMomentumScrollBegin={resetMomentumFlag}
          ListFooterComponent={() =>
            loadingMore ? <PaginationFooter /> : null
          }
          keyExtractor={(_, index) => index?.toString()}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={PointValue.point8}
        />
      )}
    </View>
  );

  const handleClose = () => {
    setIsVisiblePlayerFilter(false);
    const filterParam = getFilterParams();
    setFilterParams(prev => {
      return {...prev, ...filterParam}
    })
  };

  const handleSliderValue = (value: number): void => {
    setSliderValue(value);
    setSliderValueToDropdown(value);
  };

  const manualInvite = (email: string) => {
    const params = {
      email: email,
    };
    handleManualInvite(params);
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
    <View style={styles.container}>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={() => {
          setIsVisiblePlayerFilter(true);
        }}
        isFilterOpen={isVisiblePlayerFilter}
        toggleListOrMapView={setIsListView}
        isListView={isListView}
        setSearchText={onChangeText}
        setIsLocationSelected={setIsLocationSelected}
        placeholder={'Labels.exploreScreen.SearchFriends'}
        isShowToggle={false}
        onClearSearch={handleClear}
      />

      <View style={styles.marginTop24}>
        {listViewContent()}

        {showGuestModal ? (
          <SignUpModal handleClose={() => setShowGuestModal(false)} />
        ) : null}
        {isVisiblePlayerFilter ? (
          <FriendsFilter
            sliderValue={sliderValue}
            setSliderValue={handleSliderValue}
            handleClose={handleClose}
            selectedGender={selectedGender}
            setSelectedGender={setSelectedGender}
            selectedAgeRange={ageRange}
            setAgeRange={setAgeRange}
            selectedRatingRange={ratingRange}
            setRatingRange={setRatingRange}
          />
        ) : null}
      </View>
      <ComingSoonModal
        visible={showComingSoonModal}
        onRequestClose={() => setShowComingSoonModal(false)}
      />
      <InviteManuallyModal
        isSheetVisible={isSheetVisible}
        setSheetVisible={setSheetVisible}
        manualInvite={manualInvite}
      />
      <AlertModal
        isSheetVisible={isShowConfirmation}
        setSheetVisible={() => setIsShowConfirmation(false)}
        title={'Labels.exploreScreen.confirmFriendRequestSend'}
        alertFor={'Buttons.YES'}
        followUser={() => {
          setIsShowConfirmation(false);
          onFollow(selectedItem?.userId);
        }}
      />
    </View>
  );
};
export default FriendsFeed;
