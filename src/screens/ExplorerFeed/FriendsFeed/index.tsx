/* eslint-disable complexity */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, View, TouchableOpacity, Keyboard } from 'react-native';
import { createStyles, styles } from './styles';
import { useFetchLocation } from '@hooks/useFetchLocation';
import SignUpModal from '@components/SignUpModal';
import globalStyles from '@styles/globalStyles';
import { getStatusNameById, handleGoToSetting } from '@utils/commonUtils';
import { isGuestUser } from '@utils/authRoles';
import ProfileStatusCard from '@components/ProfileStatusCard';
import CustomSearch from '@components/CustomSearch';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import { changeFriendObj } from '../../../models/friendsGameModel';
import NoDataComponent from '@components/NoDataComponent';
import PaginationFooter from '@components/PaginationFooter';
import { CONTACT_IMPORT, USER_PROFILE_OTHER } from '@constants/screens';
import { navigate, push } from '@utils/navUtils';
import { Labels } from '@constants/labels';
import {
  BorderRadius,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Height,
  PointValue,
  TimeInSeconds,
  ToastEnumType,
} from '@constants/common';
import FriendsFilter from '@components/Filters/FriendsFilter';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useFollowUser from '@redux/hooks/useFollowUser';
import Text from '@components/Text';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import InviteManuallyModal from '@screens/UserProfile/component/InviteManuallyModal';
import useManualInvite from '@screens/UserProfile/hooks/useManualInvite';
import { ShowGlobalToast } from '@utils/toastProvider';
import usePickleballSearchPlayer from '@redux/hooks/usePickleballSearchPlayers';
import { sanitizeText } from '@screens/AddNewCourt/utils';
import { SearchPlayerParams } from '@apis/Services/userProfileService';
import { useFindFriendsFilters } from '@redux/hooks/useFindFriendsFilters';
import LocationDeniedView from '@components/LocationDeniedView';
import { useTheme } from '@styles/theme/ThemeProvider';
import EmptyCourt from '@components/EmptyCourt';
import { t } from 'i18next';
import { ManualInviteApiProps } from '@screens/UserProfile/types';

const FriendsFeed = () => {
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [isListView, setIsListView] = useState(true);
  const [location, setLocation] = useState(null);
  const isGuestLogin = isGuestUser();

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [isVisiblePlayerFilter, setIsVisiblePlayerFilter] = useState(false);
  const [isFilteredApplied, setIsFilteredApplied] = useState(false);
  const onEndReachedCalledDuringMomentum = useRef(false);
  const { followUser } = useFollowUser();
  const [isShowConfirmation, setIsShowConfirmation] = useState<boolean>(false);
  const [isSheetVisible, setSheetVisible] = useState<boolean>(false);

  const [selectedItem, setSelectedItem] = useState<boolean>(null);
  const [isLocationSelected, setIsLocationSelected] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>('');
  const [debouncedSearchText, setDebouncedSearchText] = useState<string>('');
  const [filterParams, setFilterParams] = useState<SearchPlayerParams>({});
  const { isLoading: isLocationFetching } = useFetchLocation({
    setLocation,
  });
  const [isInviteManually, setIsInviteManually] = useState(false);
  const { sliderValue, ageRange, ratingRange, selectedGender } =
    useFindFriendsFilters();
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
    return (
      <EmptyCourt
        title={t('Labels.addCourt.findNewFriends')}
        noCourtsMode={true}
        onChangeFilters={() => setIsVisiblePlayerFilter(true)}
      />
    );
  };

  useEffect(() => {
    if (manualInviteData?.success) {
      setIsInviteManually(true);
    }

    clearManualInviteStateData();
  }, [manualInviteData]);

  useEffect(() => {
    if (mapLocation) {
      const latitude = selectedLocation
        ? selectedLocation?.latitude
        : mapLocation?.latitude;
      const longitude = selectedLocation
        ? selectedLocation?.longitude
        : mapLocation?.longitude;
      const locationFilter = {
        lat: latitude,
        long: longitude,
      };
      setFilterParams(locationFilter);
    }
  }, [selectedLocation, mapLocation]);

  const handleClearResetCall = () => {
    if (filterParams && filterParams.lat) {
      if (isFilteredApplied) {
        getPickleballPlayerList(1, debouncedSearchText, filterParams);
      } else {
        const filterParam = getFilterParams();
        getPickleballPlayerList(1, debouncedSearchText, {
          ...filterParam,
          ...{ lat: location?.latitude, long: location?.longitude },
        });
      }
    }
  };

  useEffect(() => {
    if (location?.latitude && location?.longitude && !isLocationFetching) {
      const filterParam = getFilterParams();
      getPickleballPlayerList(1, debouncedSearchText, {
        ...filterParam,
        ...{ lat: location?.latitude, long: location?.longitude },
      });
    }
  }, [location, isLocationFetching]);

  useEffect(() => {
    if (filterParams && filterParams.lat) {
      if (isFilteredApplied) {
        getPickleballPlayerList(page, debouncedSearchText, filterParams);
      } else {
        const filterParam = getFilterParams();
        getPickleballPlayerList(page, debouncedSearchText, {
          ...filterParams,
          ...filterParam,
        });
      }
    }
  }, [debouncedSearchText, page]);

  const onFollow = (id: string) => {
    followUser(id);
  };

  const openUserDetails = item => {
    Keyboard.dismiss();
    push(USER_PROFILE_OTHER, {
      userId: item?.uuid,
      routeFrom: Labels.exploreScreen.FindNewFriends,
    });
  };

  const getFilterParams = () => {
    let filterParam: SearchPlayerParams = {};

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
    setSearchText('');
    setIsLocationSelected(false);
    handleClearResetCall();
  };

  const onChangeText = (text: string) => {
    if (isLocationSelected) {
      setDebouncedSearchText('');
    } else {
      const q = sanitizeText(text);
      setSearchText(q);
      setDebouncedSearchText(q);
    }
    setPage(CountInt.count1);
    setIsLocationSelected(false);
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

  const inviteManually = () => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      setSheetVisible(true);
    }
  };

  const handleImportContact = () => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      navigate(CONTACT_IMPORT);
    }
  };

  const listViewContent = () => (
    <View style={styles.listView}>
      <View style={styles.alignLinks}>
        <TouchableOpacity
          onPress={inviteManually}
          style={styles.alignSelfStart}>
          <Text
            content="Labels.exploreScreen.inviteManually"
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={CountInt.count24}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleImportContact}
          style={styles.alignSelfStart}>
          <Text
            content="Labels.exploreScreen.ImportContacts"
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={CountInt.count24}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicatorComponent
          visible={loading}
          withModal={false}
          color={theme.colors.primary}
        />
      ) : (
        <FlatList
          style={globalStyles.marginTop16}
          data={pickleballPlayerData ?? []}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={globalStyles.paddingBottom64}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <ProfileStatusCard
              item={changeFriendObj(
                item,
                getStatusNameById(0), // No Status
                true,
              )}
              onCardPress={() => openUserDetails(item)}
              fromFindNewFriend={true}
              setIsShowConfirmation={setIsShowConfirmation}
              setSelectedItem={setSelectedItem}
              isGuestLogin={isGuestLogin}
            />
          )}
          ListEmptyComponent={
            pickleballPlayerData?.length > CountInt.count0 ? null : noFriends
          }
          onMomentumScrollBegin={resetMomentumFlag}
          ListFooterComponent={() =>
            loadingMore ? (
              <PaginationFooter />
            ) : (
              <View style={globalStyles.listBottomView} />
            )
          }
          keyExtractor={(_, index) => index?.toString()}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={PointValue.point2_5}
        />
      )}
    </View>
  );

  const handleFilterApply = () => {
    if (location?.latitude && location?.longitude && !isLocationFetching) {
      const filterParam = getFilterParams();
      getPickleballPlayerList(1, debouncedSearchText, {
        ...filterParam,
        ...{ lat: location?.latitude, long: location?.longitude },
      });
    }
  };

  const handleClose = (hasFiltersChanged: boolean = false) => {
    setIsVisiblePlayerFilter(false);
    setIsFilteredApplied(true);

    // Only call handleFilterApply if filters have actually changed
    if (hasFiltersChanged) {
      handleFilterApply();
      const filterParam = getFilterParams();
      setFilterParams(prev => {
        return { ...prev, ...filterParam };
      });
    }
  };

  const manualInvite = (params: ManualInviteApiProps) => {
    handleManualInvite(params);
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
        setIsDropdownOpen={setIsDropdownOpen}
      />
      {isDropdownOpen && <View style={styles.dropdownContainer} />}

      {!location?.latitude && !isLocationFetching ? (
        <View style={globalStyles.marginTop16}>
          <LocationDeniedView
            handleGoToSetting={handleGoToSetting}
            buttonLabel={'Labels.exploreScreen.AllowAccess'}
            title={'Labels.exploreScreen.NoLocationFriendNearText'}
          />
        </View>
      ) : (
        <View style={styles.marginTop24}>
          {listViewContent()}

          {showGuestModal ? (
            <SignUpModal handleClose={() => setShowGuestModal(false)} />
          ) : null}
          {isVisiblePlayerFilter ? (
            <FriendsFilter handleClose={handleClose} type={'findFriends'} />
          ) : null}
        </View>
      )}
      <InviteManuallyModal
        isSheetVisible={isSheetVisible}
        setSheetVisible={setSheetVisible}
        manualInvite={manualInvite}
      />
      <AlertModal
        isSheetVisible={isShowConfirmation || isInviteManually}
        setSheetVisible={() => {
          setIsShowConfirmation(false);
          setIsInviteManually(false);
        }}
        title={
          isInviteManually
            ? 'Labels.exploreScreen.inviteSent'
            : 'Labels.exploreScreen.confirmFriendRequestSend'
        }
        alertFor={isInviteManually ? 'Buttons.CLOSE' : 'Buttons.YES'}
        btnTitle={isInviteManually ? 'Buttons.CLOSE' : 'Buttons.SUBMIT'}
        onPressBtn={() => {
          setIsShowConfirmation(false);
          setIsInviteManually(false);
        }}
        titleStyle={isInviteManually ? styles.btnTitleStyle : {}}
        btnStyle={isInviteManually ? styles.btnContainer : {}}
        isPrimaryBtn={!isInviteManually}
        followUser={() => {
          setIsShowConfirmation(false);
          if (!isInviteManually) {
            onFollow(selectedItem?.userId);
          }
          setIsInviteManually(false);
        }}
        blockUser={() => {}}
        isCancel={!isInviteManually}
      />
    </View>
  );
};
export default FriendsFeed;
