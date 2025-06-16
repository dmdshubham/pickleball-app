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
import { styles } from './styles';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { NotificationsType } from '@enums/ENUM';
import { SwitchHeaderButton } from '@screens/BracketBuilder/components/SwitchHeaderButton';
import { notificationsData } from '../../data/DummyDataList';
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
const data = {
  data: [
    {
      id: 3,
      user_id: '8dbb89b9-c117-47e9-a98a-914b3b7cba21',
      notification_type: 4,
      metadata: {
        user_id: '',
        user_name: 'test user',
      },
      is_viewed: false,
      is_saved: false,
      created_at: '2025-06-06T18:00:36Z',
    },
    {
      id: 2,
      user_id: '8dbb89b9-c117-47e9-a98a-914b3b7cba21',
      notification_type: 4,
      metadata: {
        user_id: '',
        user_name: 'test user',
      },
      is_viewed: false,
      is_saved: false,
      created_at: '2025-06-06T18:00:16Z',
    },
  ],
  total_count: 2,
  total_pages: 1,
};

interface NotificationType {
  date: string;
  title: string;
  userImage: string;
  type: string;
  isOpened: boolean;
}

const Notifications = () => {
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
      if (!item.isOpened) {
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
  const { notificationData } = useSelector(
    (state: RootState) => state?.reducer?.getNotificationSlice,
  );

  useEffect(() => {
    const params = {
      limit: 10,
      page: 1,
    };
    dispatch(getNotification(params));
  }, []);

  useEffect(() => {}, [notificationData]);

  const sectionNotificationData = groupNotificationsForSectionList(data.data);

  // Render right actions (Delete)
  const RightAction = (
    prog: SharedValue<number>,
    drag: SharedValue<number>,
  ) => {
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: drag.value + Width.width87 }],
      };
    });
    return (
      <Reanimated.View style={styleAnimation}>
        <TouchableOpacity
          onPress={() => {}}
          activeOpacity={Opacity.opacity7}
          style={styles.swipeRightButton}>
          <Text
            content="Buttons.DELETE"
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
          />
        </TouchableOpacity>
      </Reanimated.View>
    );
  };
  // Render right actions (Save)
  const LeftAction = (prog: SharedValue<number>, drag: SharedValue<number>) => {
    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: drag.value - Width.width87 }],
      };
    });
    return (
      <Reanimated.View style={styleAnimation}>
        <TouchableOpacity
          onPress={() => {}}
          activeOpacity={Opacity.opacity7}
          style={styles.swipeLeftButton}>
          <Text
            content="Buttons.SAVE"
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium1}
            lineHeight={Spacing.large3}
          />
        </TouchableOpacity>
      </Reanimated.View>
    );
  };

  return (
    <CommonSafeAreaView style={styles.safeArea}>
      <Header
        containerStyle={styles.headerStyle}
        isShowLeftArrow
        goBack={goBack}
        title="Buttons.BACK"
        onPressRightText={() => navigate(NOTIFICATIONS_SETTINGS)}
        rightElement={
          <SettingIcon pathFill={Color.arcticLime} stroke={Color.arcticLime} />
        }
      />
      <View style={styles.container}>
        <View style={styles.switchHeaderTab}>
          <SwitchHeaderButton
            selected={selectedTab === NotificationsType.CURRENT}
            title={'Buttons.CURRENT'}
            onPress={() => setSelectedTab(NotificationsType.CURRENT)}
            containerStyle={styles.tabContainerStyle}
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
              renderSectionHeader={({ section: { metadata } }) => (
                <View style={styles.sectionHeaderStyle}>
                  <Text
                    content={metadata?.user_name}
                    lineHeight={Spacing.large3}
                    fontFamily={Fonts.workSansMedium}
                    fontSize={FontSizes.fontMedium1}
                  />
                </View>
              )}
              renderItem={({ item, index }) => {
                return (
                  <GestureHandlerRootView>
                    <ReanimatedSwipeable
                      friction={CountInt.count2}
                      enableTrackpadTwoFingerGesture
                      rightThreshold={40}
                      leftThreshold={40}
                      renderLeftActions={LeftAction}
                      renderRightActions={RightAction}>
                      <NotificationTile
                        userImage={item.userImage}
                        title={item.metadata.user_name}
                        date={item.created_at}
                        type={item.notification_type}
                        isOpened={item.isOpened}
                        onPressNotification={() => {}}
                      />
                    </ReanimatedSwipeable>
                  </GestureHandlerRootView>
                );
              }}
            />
          </>
        )}
        {selectedTab === NotificationsType.SAVED && <></>}
      </View>
    </CommonSafeAreaView>
  );
};

export default Notifications;
