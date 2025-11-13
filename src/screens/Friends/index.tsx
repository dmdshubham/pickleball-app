import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  TouchableOpacity,
  View,
} from 'react-native';
import { createStyles } from './styles';
import Text from '@components/Text';
import { DefaultUserImg, RightArrow, ThreeDots } from '@assets/images';
import Header from '@components/Header';
import { goBack, navigate, push } from '@utils/navUtils';
import { t } from 'i18next';
import SearchBar from '@components/NewSearchBar';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Color,
  CountInt,
  Dimension,
  Durations,
  Fonts,
  FontSizes,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  PENDING_INVITE,
  REQUEST_LIST,
  USER_PROFILE_OTHER,
} from '@constants/screens';
import { commonStyles } from '@styles/globalStyles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import ProfileOptionModal from '@screens/UserProfile/component/ProfileOptionModal';
import {
  clearremoveFriendState,
  removeFriend,
} from './reducers/removeFirendSlice';
import NoDataComponent from '@components/NoDataComponent';
import { useIsFocused } from '@react-navigation/native';
import useBlockUser from '@screens/UserProfile/hooks/useBlockUser';
import { extractAddress } from '@utils/commonUtils';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import useUnblockUser from '@screens/UserProfile/hooks/useUnblockUser';
import { getFriendsCount } from './reducers/getFriendsCountSlice';
import ShareLinkModal from '@screens/UserProfile/component/ShareLinkModal';
import { UserProfileLink } from '../../data/DummyDataList';
import { ActionBottons, Labels } from '@constants/labels';
import PaginationFooter from '@components/PaginationFooter';
import { useGetFriends } from './hooks/useGetFriends';
import { clearBlockUserState } from '@screens/UserProfile/reducers/blockUserSlice';
import { clearUnblockUserState } from '@screens/UserProfile/reducers/unblockUserSlice';
import { ShowGlobalToast } from '@utils/toastProvider';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import { useGetRequest } from './hooks/useGetRequest';
import { usePendingInvite } from './hooks/usePendingInvite';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { debounce } from 'lodash';
import * as screens from '../../constants/screens';
import { isGuestUser } from '@utils/authRoles';
import SignUpModal from '@components/SignUpModal';

const Friends = () => {
  const [currentSearchText, setCurrentSearchText] = useState('');
  const [apiSearchText, setApiSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [alertFor, setAlertFor] = useState('');
  const [alertModal, setAlertModal] = useState(false);
  const [blockUserId, setBlockUserId] = useState<string | null>(null);
  const [isBlocked, setIsBlocked] = useState<boolean | null>(null);
  const [shareModal, setShareModal] = useState<boolean>(false);
  const [profileImages, setProfileImages] = useState([]);
  const [inviteProfileImages, setInviteProfileImages] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const onEndReachedFriendsList = useRef(false);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const { state, loading: removeFriendLoading } = useSelector(
    (state: RootState) => state.reducer.removeFriendSlice,
  );
  const { friendsCountData } = useSelector(
    (state: RootState) => state.reducer.getFriendsCountSlice,
  );
  const { requestList, fetchrequest } = useGetRequest();

  const { invitedList, fetchPendingInvite } = usePendingInvite();

  const {
    friendsList,
    friendsLoading,
    loadMorefriendsList,
    friendsLoadMore,
    friendsHasMoreData,
    fetchFriends,
  } = useGetFriends();
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const { handleBlockUser, blockUserData } = useBlockUser();
  const { handleUnblockUser, unblockUserData } = useUnblockUser();
  const isGuestLogin = isGuestUser();
  const [showGuestModal, setShowGuestModal] = useState(false);

  useEffect(() => {
    fetchrequest(CountInt.count1, CountInt.count10);
    fetchPendingInvite(CountInt.count1, CountInt.count10);
  }, [isFocused]);

  useEffect(() => {
    if (isFocused || state?.success) {
      fetchFriends(CountInt.count1);
      dispatch(getFriendsCount());
    }

    return () => dispatch(clearremoveFriendState());
  }, [isFocused, state?.success]);

  useEffect(() => {
    if (blockUserData?.success) {
      ShowGlobalToast(
        'Labels.myAccount.accountBlockedMsg',
        ToastEnumType.success,
        Timeout.timeout3Sec,
        ToastEnumType.modal,
      );
    } else if (unblockUserData?.success) {
      ShowGlobalToast(
        'Labels.myAccount.accountUnblockedMsg',
        ToastEnumType.success,
        Timeout.timeout3Sec,
        ToastEnumType.modal,
      );
    }
    fetchFriends(CountInt.count1);
    return () => {
      setProfileImages([]);
      setInviteProfileImages([]);
      dispatch(clearBlockUserState());
      dispatch(clearUnblockUserState());
    };
  }, [unblockUserData, blockUserData]);

  useEffect(() => {
    if (requestList) {
      let images = [];
      if (requestList?.data[0]) {
        images[0] = requestList?.data[0]?.profile_image;
      }
      if (requestList?.data[1]) {
        images[1] = requestList?.data[1]?.profile_image;
      }
      if (requestList?.data[2]?.profile_image) {
        images[2] = requestList?.data[2]?.profile_image;
      }
      setProfileImages(images);
    }
  }, [isFocused, requestList?.data]);
  useEffect(() => {
    if (invitedList) {
      let images = [];
      if (invitedList?.data[0]) {
        images[0] = invitedList?.data[0]?.profile_image;
      }
      if (invitedList?.data[1]) {
        images[1] = invitedList?.data[1]?.profile_image;
      }
      if (invitedList?.data[2]?.profile_image) {
        images[2] = invitedList?.data[2]?.profile_image;
      }
      setInviteProfileImages(images);
    }
  }, [isFocused, invitedList?.data]);

  useEffect(() => {
    if (friendsList) {
      setFilteredData(friendsList.data);
    }
  }, [friendsList?.data]);

  useEffect(() => {
    fetchFriends(CountInt.count1, apiSearchText);
  }, [apiSearchText]);

  const onChangeSearch = (text: string) => {
    setCurrentSearchText(text);
    debouncedSearchUpdate(text);
  };
  const debouncedSearchUpdate = useCallback(
    debounce(async (newValue: string) => {
      if (setApiSearchText) {
        setApiSearchText(newValue);
      }
    }, Timeout.timeoutHalfSec),
    [setApiSearchText],
  );

  const onPressUnFriend = () => {
    setSheetVisible(false);
    setTimeout(() => {
      dispatch(clearremoveFriendState());
      dispatch(removeFriend(selectedItem?.uuid));
    }, Durations.Low);
  };

  const onPressShare = async () => {
    setShareModal(true);
  };

  const resetMomentumFriends = () => {
    onEndReachedFriendsList.current = false;
  };

  const handleLoadMoreFriends = () => {
    if (friendsHasMoreData && !friendsLoadMore) {
      onEndReachedFriendsList.current = true;
      loadMorefriendsList();
    }
  };

  const onPressBlock = (isBlocked?: boolean) => {
    setAlertFor(
      isBlocked ? t('Labels.contacts.unBlock') : t('Labels.contacts.block'),
    );
    setAlertModal(true);
  };

  const handleBlock = (item: any, isBlocked?: boolean) => {
    if (item?.uuid) {
      onPressBlock(isBlocked);
      setIsBlocked(isBlocked);
      setBlockUserId(item?.uuid);
    }
  };

  const blockUser = () => {
    blockUserId
      ? isBlocked
        ? handleUnblockUser(selectedItem?.uuid)
        : handleBlockUser(blockUserId)
      : null;
    setAlertModal(false);
  };

  const openUserDetails = item => {
    push(USER_PROFILE_OTHER, {
      userId: item?.uuid,
    });
  };

  const onRefresh = async () => {
    setIsRefreshing(true);
    fetchFriends(CountInt.count1);
    dispatch(getFriendsCount());
    setIsRefreshing(false);
  };
  const renderPendingCount = () => {
    return (
      <View>
        {/** As per jason's suggestions removing this validations
         * https://pickleballinc.slack.com/archives/C07HN6T816H/p1759507797765859
         */}
        {/* {friendsCountData?.friend_request_count ? ( */}
        <TouchableOpacity
          onPress={() => navigate(REQUEST_LIST)}
          style={styles.notificationItem}>
          <View style={styles.flexDirectionRow}>
            <OverlappingProfileCircles
              images={profileImages}
              imageDimension={Dimension.xSmall3}
            />
            <Text
              style={[styles.notificationText, styles.marginLeft16]}
              content={`${t('Labels.myAccount.youHave')} ${friendsCountData?.friend_request_count ?? CountInt.count0} ${t('Labels.myAccount.friendRequests')}`}
            />
          </View>
          <RightArrow color={theme.colors.borderWhite} />
        </TouchableOpacity>
        {/* ) : null*/}
        {/* {friendsCountData?.pending_invites_count ? ( */}
        <TouchableOpacity
          onPress={() => navigate(PENDING_INVITE)}
          style={styles.notificationItem}>
          <View style={styles.flexDirectionRow}>
            <OverlappingProfileCircles
              images={inviteProfileImages}
              imageDimension={Dimension.xSmall3}
            />
            <Text
              style={[styles.notificationText, { marginLeft: 16 }]}
              content={`${t('Labels.myAccount.youHave')} ${friendsCountData?.pending_invites_count ?? CountInt.count0} ${t('Labels.myAccount.pendingInvites')}`}
            />
          </View>
          <RightArrow color={theme.colors.borderWhite} />
        </TouchableOpacity>
        {/* ) : null} */}
      </View>
    );
  };
  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => openUserDetails(item)}
      style={styles.userItem}>
      {item.profile_image ? (
        <TouchableOpacity onPress={() => openUserDetails(item)}>
          <Image
            source={{ uri: item.profile_image }}
            style={[styles.imageWrapper, styles.avatar]}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => openUserDetails(item)}
          style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </TouchableOpacity>
      )}
      <View style={styles.borderLine}>
        <TouchableOpacity
          style={styles.nameContainer}
          onPress={() => openUserDetails(item)}>
          <Text
            style={styles.name}
            content={`${item.first_name} ${item.last_name}`}
            numberOfLines={CountInt.count1}
          />
          <Text style={styles.details} content={extractAddress(item)} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setSheetVisible(true);
            setSelectedItem(item);
          }}
          style={styles.moreOptions}>
          <ThreeDots color={theme.colors.textActive} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const navigateToFindFriends = () => {
    navigate(screens.GAME_FEED);
    setTimeout(() => {
      navigate(screens.EXPLORE_FEED, {
        tabName: Labels.exploreScreen.FindNewFriends,
      });
    }, Timeout.timeout0);
  };
  const handleImportContact = () => {
    if (isGuestLogin) {
      setShowGuestModal(true);
    } else {
      navigate(screens.CONTACT_IMPORT, {
        routeFrom: screens.FRIENDS,
      });
    }
  };
  // const onPressViewProfile = () => {
  //   push(screens.USER_PROFILE, { userId: selectedItem?.uuid });
  // };
  return (
    <CommonSafeAreaView>
      <ActivityIndicatorComponent
        visible={friendsLoading || removeFriendLoading}
      />
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={globalStyles.headerTitle}
        containerStyle={[
          globalStyles.headerContainer,
          !theme.dark
            ? { borderBottomWidth: 1, borderColor: Color.textLight }
            : null,
        ]}
        disabledHeaderRight={false}
      />
      <View style={[globalStyles.backgroundColorJetBlack, { flex: 1 }]}>
        <Text content="Labels.myAccount.friends" style={styles.headerStyle} />
        <View style={styles.findFriendsContainer}>
          <Pressable onPress={() => navigateToFindFriends()}>
            <Text
              content={ActionBottons.EXPLORE_FREINDS}
              style={styles.findFriends}
            />
          </Pressable>
          <TouchableOpacity
            onPress={handleImportContact}
            style={styles.findFriends}>
            <Text
              content="Labels.exploreScreen.importContacts"
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              lineHeight={CountInt.count24}
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.subContainer}>
          <SearchBar
            searchText={currentSearchText}
            handleSearch={onChangeSearch}
            placeHolder={t('Labels.myAccount.searchFriends')}
            autoFocus={false}
            isNumberAccept={true}
          />
        </View>

        <FlatList
          style={styles.listView}
          data={filteredData}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={renderItem}
          ListHeaderComponent={() => renderPendingCount()}
          keyExtractor={item => item.name}
          onMomentumScrollBegin={resetMomentumFriends}
          ListEmptyComponent={() => (
            <NoDataComponent noDataText={'Labels.homeFeed.NoFriends'} />
          )}
          onEndReached={() => handleLoadMoreFriends()}
          ListFooterComponent={() => {
            friendsLoadMore ? <PaginationFooter /> : null;
          }}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
        />

        <ProfileOptionModal
          isSheetVisible={sheetVisible}
          blockUserId={blockUserId}
          setSheetVisible={setSheetVisible}
          selectedItem={selectedItem}
          onPressShare={onPressShare}
          onPressUnFriend={onPressUnFriend}
          onPressBlock={isBlocked => handleBlock(selectedItem, isBlocked)}
          onPressManageNotifications={() => {}}
          onPressViewProfile={() => openUserDetails(selectedItem)}
        />

        <AlertModal
          isSheetVisible={alertModal}
          setSheetVisible={setAlertModal}
          alertFor={alertFor}
          blockUser={blockUser}
          subTitle={
            alertFor === t('Labels.contacts.block')
              ? t('Labels.myAccount.userWillUnfriended')
              : ''
          }
        />

        <ShareLinkModal
          isSheetVisible={shareModal}
          setSheetVisible={setShareModal}
          link={`${UserProfileLink}${selectedItem?.uuid}`}
          title={Labels.contacts.shareYourProfile}
        />
      </View>
      {showGuestModal ? (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      ) : null}
    </CommonSafeAreaView>
  );
};

export default Friends;
