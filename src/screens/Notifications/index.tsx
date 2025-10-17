import { useEffect, useRef, useState } from 'react';
import {
  View,
  SectionList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import moment from 'moment';
import {
  GestureHandlerRootView,
  Swipeable,
} from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, { useAnimatedStyle } from 'react-native-reanimated';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import { createStyles } from './styles';
import Header from '@components/Header';
import { navigate } from '@utils/navUtils';
import { NotificationsType } from '@enums/ENUM';
import { SwitchHeaderButton } from '@screens/BracketBuilder/components/SwitchHeaderButton';
import NotificationTile from './components/NotificationTile';
import {
  Color,
  CountInt,
  DateFormat,
  Durations,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Spacing,
  Timeout,
  ToastEnumType,
  Width,
} from '@constants/common';
import Text from '@components/Text';
import SettingIcon from '@assets/images/settingIcon';
import { HOME_FEED, NOTIFICATIONS_SETTINGS } from '@constants/screens';
import { useDispatch, useSelector } from 'react-redux';
import { getNotification } from './reducers/getNotificationSlice';
import { RootState } from '@redux/store';
import { useTheme } from '@styles/theme/ThemeProvider';
import { deleteNotification } from './reducers/deleteNotificationSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { saveNotification } from './reducers/saveNotificationSlice';
import PaginationFooter from '@components/PaginationFooter';
import { readNotification } from './reducers/readNotificationSlice';
import NoDataComponent from '@components/NoDataComponent';
import { useGetRequest } from '@screens/Friends/hooks/useGetRequest';
import { clearhandleRequestState } from '@screens/UserProfile/reducers/handleRequestSlice';
import AlertModal from '@screens/UserProfile/component/AlertModal';
import { getUnreadNotification } from './reducers/getUnreadNotificationSlice';
import globalStyles from '@styles/globalStyles';
import { readAllNotification } from './reducers/readAllNotificationSlice';
import { deleteAllNotification } from './reducers/deleteAllNotificationSlice';
import { ShowGlobalToast } from '@utils/toastProvider';

interface NotificationType {
  date: string;
  title: string;
  userImage: string;
  type: string;
  isOpened: boolean;
}
const Notifications = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const dispatch = useDispatch();
  const openedRow = useRef<number | null>(null);

  const [selectedTab, setSelectedTab] = useState<string>(
    NotificationsType.CURRENT,
  );
  const [isLoadMore, setIsLoadMore] = useState(false);
  const [count, setCount] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isDeleteAlertShow, setIsDeleteAlertShow] = useState(false);
  const [isDeleteAllAlertShow, setIsDeleteAllAlertShow] = useState(false);
  const [isReadAllAlertShow, setIsReadAllAlertShow] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const { unreadNotificationData } = useSelector(
    (state: RootState) => state.reducer.getUnreadNotificationSlice,
  );
  const {
    notificationData,
    loading: getLoading,
    hasLoadMore,
  } = useSelector((state: RootState) => state.reducer.getNotificationSlice);
  const { saveNotificationData, loading: saveLoading } = useSelector(
    (state: RootState) => state.reducer.saveNotificationSlice,
  );
  const { deleteNotificationData, loading: deleteLoading } = useSelector(
    (state: RootState) => state.reducer.deleteNotificationSlice,
  );

  const { readNotificationData, loading: readLoading } = useSelector(
    (state: RootState) => state.reducer.readNotificationSlice,
  );

  const { state: requestData, loading: requestLoading } = useSelector(
    (state: RootState) => state.reducer.handleRequestSlice,
  );

  const { deleteAllNotificationData, loading: deleteAllLoading } = useSelector(
    (state: RootState) => state.reducer.deleteAllNotificationSlice,
  );

  const { readAllNotificationData, loading: readAllLoading } = useSelector(
    (state: RootState) => state.reducer.readAllNotificationSlice,
  );
  const swipeableRef = useRef<Array<Swipeable | null>>([]);
  const { state: inviteResponse, loading } = useSelector(
    (state: RootState) => state?.reducer?.handleRequestSlice,
  );

  useEffect(() => {
    if (!loading && inviteResponse?.success !== undefined) {
      ShowGlobalToast(
        inviteResponse?.success
          ? 'Labels.toast.acceptRequest'
          : 'Labels.toast.deleteRequest',
        ToastEnumType.success,
        Timeout.timeout3Sec,
        'toast',
        () => dispatch(clearhandleRequestState()),
      );
    }
  }, [inviteResponse, loading]);

  const itemSeparatorComponent = () => <View style={styles.itemSeparator} />;
  const { requestList, fetchrequest } = useGetRequest();
  useEffect(() => {
    fetchrequest(CountInt.count1, CountInt.count25);
    return () => dispatch(clearhandleRequestState());
  }, [requestData, selectedTab]);
  const onRefresh = () => {
    const params1 = {
      limit: CountInt.count10,
      page: CountInt.count1,
      is_saved: selectedTab === NotificationsType.SAVED,
      status: 'all',
    };
    dispatch(getNotification(params1));

    const params2 = {
      limit: CountInt.count100,
      page: CountInt.count1,
      is_saved: false,
      status: 'unread',
    };
    dispatch(getUnreadNotification(params2));
  };
  const groupNotificationsForSectionList = (data: any[]) => {
    const unread: any[] = [];
    const today: any[] = [];
    const past: any[] = [];

    data?.forEach(item => {
      const itemDate = moment(item.created_at);
      if (!item.read_at) {
        unread.push(item);
      } else if (itemDate.isSame(moment(), 'day')) {
        today.push(item);
      } else {
        past.push(item);
      }
    });

    return [
      ...(unread.length
        ? [{ title: NotificationsType.UNREAD, data: unread }]
        : []),
      ...(today.length
        ? [{ title: NotificationsType.TODAY, data: today }]
        : []),
      ...(past.length ? [{ title: NotificationsType.PAST, data: past }] : []),
    ];
  };

  const sectionNotificationData = groupNotificationsForSectionList(
    notificationData?.results?.up_notifications,
  );
  useEffect(() => {
    setPageCount(1);
    const params = {
      limit: CountInt.count10,
      page: CountInt.count1,
      is_saved: selectedTab === NotificationsType.SAVED,
      status: 'all',
    };
    dispatch(getNotification(params));
    const params2 = {
      limit: CountInt.count100,
      page: CountInt.count1,
      is_saved: false,
      status: 'unread',
    };
    dispatch(getUnreadNotification(params2));
  }, [
    saveNotificationData,
    deleteNotificationData,
    readNotificationData,
    selectedTab,
    requestData,
    deleteAllNotificationData,
    readAllNotificationData,
  ]);

  useEffect(() => {
    setIsLoadMore(false);
    if (selectedTab === NotificationsType.CURRENT) {
      setCount(unreadNotificationData?.results?.up_notifications.length);
    }
  }, [notificationData]);
  const loadMore = () => {
    if (!hasScrolled) {
      return;
    }
    if (hasLoadMore) {
      setIsLoadMore(true);
      dispatch(
        getNotification({
          limit: CountInt.count10,
          page: pageCount + CountInt.count1,
          is_saved: selectedTab === NotificationsType.SAVED,
          status: 'all',
        }),
      );
      setPageCount(prev => prev + 1);
    }
  };

  const getAlertMessage = () => {
    switch (true) {
      case isDeleteAlertShow:
        return 'Labels.homeFeed.DeleteNotification';
      case isDeleteAllAlertShow:
        return 'Labels.homeFeed.DeleteAllMessage';
      case isReadAllAlertShow:
        return 'Labels.homeFeed.ReadAllMessage';
    }
  };

  const handleYesPress = () => {
    setIsDeleteAlertShow(false);
    setIsDeleteAllAlertShow(false);
    setIsReadAllAlertShow(false);
    setTimeout(() => {
      switch (true) {
        case isDeleteAlertShow:
          dispatch(deleteNotification(selectedId));
          break;
        case isDeleteAllAlertShow:
          dispatch(deleteAllNotification());
          break;

        case isReadAllAlertShow:
          dispatch(readAllNotification());
          break;
      }
      setSelectedId(null);
    }, Durations.Intermidiate);
  };
  const deviceTimezone = moment.tz.guess();

  const LeftAction = (progress, dragX, id, index) => {
    const ref = swipeableRef.current[index];
    ref?.close();

    return (
      <Reanimated.View
        style={useAnimatedStyle(() => ({
          transform: [{ translateX: dragX.value - Width.width87 }],
        }))}>
        {selectedTab !== NotificationsType.SAVED && (
          <TouchableOpacity
            onPress={() => {
              ref?.close();
              dispatch(saveNotification(id));
            }}
            activeOpacity={Opacity.opacity7}
            style={styles.swipeLeftButton}>
            <Text
              content="Buttons.SAVE"
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              lineHeight={Spacing.large3}
              color={Color.swipeGreen}
            />
          </TouchableOpacity>
        )}
      </Reanimated.View>
    );
  };

  const RightAction = (progress, dragX, id) => (
    <Reanimated.View
      style={useAnimatedStyle(() => ({
        transform: [{ translateX: dragX.value + Width.width87 }],
      }))}>
      <TouchableOpacity
        onPress={() => {
          setIsDeleteAlertShow(true);
          setSelectedId(id);
        }}
        activeOpacity={Opacity.opacity7}
        style={styles.swipeRightButton}>
        <Text
          content="Buttons.DELETE"
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          lineHeight={Spacing.large3}
          color={Color.swipeRed}
        />
      </TouchableOpacity>
    </Reanimated.View>
  );

  const renderSectionList = () => {
    if (
      !getLoading &&
      !saveLoading &&
      !deleteLoading &&
      !readLoading &&
      sectionNotificationData?.length === 0
    ) {
      return <NoDataComponent noDataText={'Labels.brackets.noResultsFound'} />;
    }

    return (
      <SectionList
        sections={sectionNotificationData}
        contentContainerStyle={{ paddingBottom: Spacing.xxxxLarge2 }}
        keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={itemSeparatorComponent}
        stickySectionHeadersEnabled={false}
        onScroll={() => setHasScrolled(true)}
        refreshControl={
          <RefreshControl onRefresh={onRefresh} refreshing={refreshing} />
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeaderStyle}>
            <Text
              content={section.title}
              lineHeight={Spacing.large3}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              color={Color.mediumBlack}
            />
            <TouchableOpacity
              onPress={() => {
                section.title === NotificationsType.UNREAD
                  ? setIsReadAllAlertShow(true)
                  : setIsDeleteAllAlertShow(true);
              }}>
              <Text
                content={
                  section.title === NotificationsType.UNREAD
                    ? 'Labels.homeFeed.ReadAll'
                    : 'Labels.homeFeed.DeleteAll'
                }
                lineHeight={Spacing.large3}
                fontFamily={Fonts.workSansMedium}
                fontSize={FontSizes.fontMedium1}
                color={Color.purpleLogo}
              />
            </TouchableOpacity>
          </View>
        )}
        renderItem={({ item, index }) => {
          const parsedMetadata = JSON.parse(item?.metadata || '{}');
          const location = [
            parsedMetadata?.user_city,
            parsedMetadata?.user_state,
            parsedMetadata?.user_country,
          ]
            .filter(Boolean)
            .join(', ');
          let isPendingRequest = null;
          requestList?.data.map(request => {
            if (parsedMetadata?.uuid === request.uuid) {
              isPendingRequest = true;
              return;
            }
          });
          return (
            <GestureHandlerRootView>
              <ReanimatedSwipeable
                friction={CountInt.count2}
                enableTrackpadTwoFingerGesture
                rightThreshold={40}
                leftThreshold={40}
                ref={ref => {
                  swipeableRef.current[index] = ref as Swipeable;
                }}
                renderLeftActions={(progress, dragX) =>
                  LeftAction(progress, dragX, item?.id, index)
                }
                renderRightActions={(progress, dragX) =>
                  RightAction(progress, dragX, item?.id)
                }
                onSwipeableOpenStartDrag={() => {
                  if (
                    openedRow.current !== null &&
                    openedRow.current !== index
                  ) {
                    swipeableRef.current[openedRow.current]?.close();
                  }
                  openedRow.current = index;
                }}
                onSwipeableCloseStartDrag={() => {
                  if (openedRow.current === index) {
                    openedRow.current = null;
                  }
                }}>
                <NotificationTile
                  userImage={parsedMetadata?.profile_image}
                  title={
                    parsedMetadata?.event_type == 7
                      ? `${parsedMetadata?.game_name} on ${moment(
                          parsedMetadata?.game_start_date,
                        )
                          .tz(deviceTimezone)
                          .format(
                            `${DateFormat.MMM_D} | ${DateFormat.H_MM_A_Z}`,
                          )} has been deleted`
                      : item?.content
                  }
                  date={item?.created_at}
                  type={parsedMetadata?.event_type}
                  isOpened={!!item?.read_at}
                  onPressNotification={() => {
                    if (item?.read_at == '') {
                      dispatch(readNotification(item?.id));
                    }
                  }}
                  location={location}
                  uuid={parsedMetadata?.uuid}
                  userName={parsedMetadata?.user_name}
                  parsedMetadata={parsedMetadata}
                  isPendingRequest={isPendingRequest}
                />
              </ReanimatedSwipeable>
            </GestureHandlerRootView>
          );
        }}
        onEndReachedThreshold={0.1}
        onEndReached={() => loadMore()}
        ListFooterComponent={isLoadMore ? <PaginationFooter /> : null}
      />
    );
  };
  return (
    <CommonSafeAreaView
      disableBottomPadding
      style={globalStyles.marginBottom16}>
      <Header
        containerStyle={styles.headerStyle}
        isShowLeftArrow
        goBack={() => navigate(HOME_FEED)}
        title="Buttons.BACK"
        onPressRightText={() => navigate(NOTIFICATIONS_SETTINGS)}
        rightElement={
          <SettingIcon
            pathFill={theme.colors.primary}
            stroke={theme.colors.primary}
          />
        }
      />
      {!isLoadMore && (
        <ActivityIndicatorComponent
          visible={
            deleteAllLoading ||
            readAllLoading ||
            getLoading ||
            saveLoading ||
            deleteLoading ||
            readLoading ||
            requestLoading
          }
        />
      )}
      <View style={styles.container}>
        <View style={styles.switchHeaderTab}>
          <SwitchHeaderButton
            selected={selectedTab === NotificationsType.CURRENT}
            title="Buttons.CURRENT"
            onPress={() => {
              setHasScrolled(false);
              setSelectedTab(NotificationsType.CURRENT);
            }}
            containerStyle={styles.tabContainerStyle}
            count={count > 99 ? '99+' : count}
          />
          <SwitchHeaderButton
            selected={selectedTab === NotificationsType.SAVED}
            title="Buttons.SAVED"
            onPress={() => {
              setHasScrolled(false);
              setSelectedTab(NotificationsType.SAVED);
            }}
            containerStyle={styles.tabContainerStyle}
          />
        </View>
        {renderSectionList()}
      </View>
      <AlertModal
        isSheetVisible={
          isDeleteAlertShow || isDeleteAllAlertShow || isReadAllAlertShow
        }
        setSheetVisible={() => {
          setIsDeleteAlertShow(false);
          setIsDeleteAllAlertShow(false);
          setIsReadAllAlertShow(false);
        }}
        title={getAlertMessage()}
        alertFor={'Buttons.YES'}
        followUser={() => handleYesPress()}
      />
    </CommonSafeAreaView>
  );
};

export default Notifications;
