import { useEffect, useState } from 'react';
import { View, SectionList, TouchableOpacity } from 'react-native';
import moment from 'moment';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { NotificationsType } from '@enums/ENUM';
import { SwitchHeaderButton } from '@screens/BracketBuilder/components/SwitchHeaderButton';
import NotificationTile from './components/NotificationTile';
import {
  Color,
  CountInt,
  DateFormat,
  Fonts,
  FontSizes,
  Length,
  Opacity,
  Spacing,
  Width,
} from '@constants/common';
import Text from '@components/Text';
import SettingIcon from '@assets/images/settingIcon';
import { NOTIFICATIONS_SETTINGS } from '@constants/screens';
import { useDispatch, useSelector } from 'react-redux';
import { getNotification } from './reducers/getNotificationSlice';
import { RootState } from '@redux/store';
import { useTheme } from '@styles/theme/ThemeProvider';
import { deleteNotification } from './reducers/deleteNotificationSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { saveNotification } from './reducers/saveNotificationSlice';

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
  const [selectedTab, setSelectedTab] = useState<string>(
    NotificationsType.CURRENT,
  );
  const itemSeparatorComponent = () => <View style={styles.itemSeparator} />;
  const groupNotificationsForSectionList = (data?: NotificationType[]) => {
    const unread: NotificationType[] = [];
    const today: NotificationType[] = [];
    const past: NotificationType[] = [];
    data?.forEach(item => {
      const itemDate = moment(item.created_at);
      const isToday = itemDate.isSame(moment(), DateFormat.day);
      if (item.read_at === '') {
        unread.push(item);
      } else if (isToday) {
        today.push(item);
      } else {
        past.push(item);
      }
    });
    const sections = [];
    if (unread?.length > Length.length0) {
      sections.push({ title: NotificationsType.UNREAD, data: unread });
    }
    if (today?.length > Length.length0) {
      sections.push({ title: NotificationsType.TODAY, data: today });
    }
    if (past?.length > Length.length0) {
      sections.push({ title: NotificationsType.PAST, data: past });
    }
    return sections;
  };
  const { notificationData, loading: getLoading } = useSelector(
    (state: RootState) => state?.reducer?.getNotificationSlice,
  );

  const { saveNotificationData, loading: saveLoading } = useSelector(
    (state: RootState) => state?.reducer?.saveNotificationSlice,
  );

  const { deleteNotificationData, loading: deleteLoading } = useSelector(
    (state: RootState) => state?.reducer?.deleteNotificationSlice,
  );

  useEffect(() => {
    const params = {
      limit: CountInt.count10,
      page: CountInt.count1,
      is_saved: selectedTab === NotificationsType.SAVED,
      status: 'all',
    };
    dispatch(getNotification(params));
  }, [saveNotificationData, deleteNotificationData, selectedTab]);

  useEffect(() => {}, [notificationData]);

  const sectionNotificationData = groupNotificationsForSectionList(
    notificationData?.results?.up_notifications,
  );
  const unreadCount =
    sectionNotificationData.find(item => item.title === 'Unread')?.data
      .length || 0;
  // Render right actions (Delete)
  const RightAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>,
    id: string,
  ) => {
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: drag.value + Width.width87 }],
      };
    });
    return (
      <Reanimated.View style={styleAnimation}>
        <TouchableOpacity
          onPress={() => dispatch(deleteNotification(id))}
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
  };
  // Render right actions (Save)
  const LeftAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>,
    id: string,
  ) => {
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: drag.value - Width.width87 }],
      };
    });
    return (
      <Reanimated.View style={styleAnimation}>
        <TouchableOpacity
          onPress={() => dispatch(saveNotification(id))}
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
      </Reanimated.View>
    );
  };

  return (
    <CommonSafeAreaView>
      <Header
        containerStyle={styles.headerStyle}
        isShowLeftArrow
        goBack={goBack}
        title="Buttons.BACK"
        onPressRightText={() => navigate(NOTIFICATIONS_SETTINGS)}
        rightElement={
          <SettingIcon
            pathFill={theme.colors.primary}
            stroke={theme.colors.primary}
          />
        }
      />
      <ActivityIndicatorComponent
        visible={getLoading || saveLoading || deleteLoading}
      />
      <View style={styles.container}>
        <View style={styles.switchHeaderTab}>
          <SwitchHeaderButton
            selected={selectedTab === NotificationsType.CURRENT}
            title={'Buttons.CURRENT'}
            onPress={() => setSelectedTab(NotificationsType.CURRENT)}
            containerStyle={styles.tabContainerStyle}
            count={unreadCount}
          />
          <SwitchHeaderButton
            selected={selectedTab === NotificationsType.SAVED}
            title={'Buttons.SAVED'}
            onPress={() => setSelectedTab(NotificationsType.SAVED)}
            containerStyle={styles.tabContainerStyle}
          />
        </View>
        {selectedTab === NotificationsType.CURRENT && (
          <>
            <SectionList
              sections={sectionNotificationData}
              keyExtractor={(_, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={itemSeparatorComponent}
              stickySectionHeadersEnabled={false}
              renderSectionHeader={({ section: { metadata } }) => {
                return (
                  <View style={styles.sectionHeaderStyle}>
                    <Text
                      content={sectionNotificationData[0].title}
                      lineHeight={Spacing.large3}
                      fontFamily={Fonts.workSansMedium}
                      fontSize={FontSizes.fontMedium1}
                    />
                  </View>
                );
              }}
              renderItem={({ item, index }) => {
                const parsedMetadata = JSON.parse(item?.metadata);
                return (
                  <GestureHandlerRootView>
                    <ReanimatedSwipeable
                      friction={CountInt.count2}
                      enableTrackpadTwoFingerGesture
                      rightThreshold={40}
                      leftThreshold={40}
                      renderLeftActions={(progress, dragX) =>
                        LeftAction(progress, dragX, item?.id)
                      }
                      renderRightActions={(progress, dragX) =>
                        RightAction(progress, dragX, item?.id)
                      }>
                      <NotificationTile
                        userImage={parsedMetadata.friend_user_image}
                        title={item.content}
                        date={item.created_at}
                        type={parsedMetadata.event_type}
                        isOpened={item.read_at !== ''}
                        onPressNotification={() => {}}
                        location={[
                          parsedMetadata?.friend_user_city,
                          parsedMetadata?.friend_user_state,
                          parsedMetadata?.friend_user_country,
                        ]
                          .filter(Boolean)
                          .join(' ,')}
                      />
                    </ReanimatedSwipeable>
                  </GestureHandlerRootView>
                );
              }}
            />
          </>
        )}
        {selectedTab === NotificationsType.SAVED && (
          <>
            <SectionList
              sections={sectionNotificationData}
              keyExtractor={(_, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={itemSeparatorComponent}
              stickySectionHeadersEnabled={false}
              renderSectionHeader={({ section: { metadata } }) => {
                return (
                  <View style={styles.sectionHeaderStyle}>
                    <Text
                      content={sectionNotificationData[0].title}
                      lineHeight={Spacing.large3}
                      fontFamily={Fonts.workSansMedium}
                      fontSize={FontSizes.fontMedium1}
                    />
                  </View>
                );
              }}
              renderItem={({ item, index }) => {
                const parsedMetadata = JSON.parse(item?.metadata);
                return (
                  <GestureHandlerRootView>
                    <ReanimatedSwipeable
                      friction={CountInt.count2}
                      enableTrackpadTwoFingerGesture
                      rightThreshold={40}
                      leftThreshold={40}
                      renderLeftActions={(progress, dragX) =>
                        LeftAction(progress, dragX, item?.id)
                      }
                      renderRightActions={(progress, dragX) =>
                        RightAction(progress, dragX, item?.id)
                      }>
                      <NotificationTile
                        userImage={parsedMetadata.friend_user_image}
                        title={item.content}
                        date={item.created_at}
                        type={parsedMetadata.event_type}
                        isOpened={item.read_at !== ''}
                        onPressNotification={() => {}}
                        location={[
                          parsedMetadata?.friend_user_city,
                          parsedMetadata?.friend_user_state,
                          parsedMetadata?.friend_user_country,
                        ]
                          .filter(Boolean)
                          .join(' ,')}
                      />
                    </ReanimatedSwipeable>
                  </GestureHandlerRootView>
                );
              }}
            />
          </>
        )}
      </View>
    </CommonSafeAreaView>
  );
};

export default Notifications;
