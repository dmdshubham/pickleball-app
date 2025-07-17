import { navigate } from './navUtils';
import { GAME_DETAILS, NOTIFICATIONS, FRIENDS, REQUEST_LIST } from '@constants/screens';
import { AppStateEnum } from '@enums/ENUM';
import { isiOS } from '@constants/platform';
import * as screen from '@constants/screens';
import notifee, { AndroidImportance } from '@notifee/react-native';

// for foreground notifications
export const displayLocalNotification = async (notification, data) => {
  await notifee.cancelAllNotifications();

  await notifee.displayNotification({
    id: Date.now().toString(),
    title: isiOS
      ? notification?.userInfo?.aps?.alert?.title
      : notification?.title || data?.title,
    body: isiOS
      ? notification?.userInfo?.aps?.alert?.body
      : notification?.body || data?.body,
    android: {
      channelId: 'default',
      smallIcon: 'ic_launcher',
      pressAction: {
        id: 'USER_TAP',
      },
    },
    data: {
      ...data,
    },
  });
};


export const handleNotification = (data, appState) => {
  if (!data) return;

  if (appState === AppStateEnum.BACKGROUND) {
    handleNavigationFromData(data);
  } else {
    displayLocalNotification(data);
  }
};

export const handleNavigationFromData = (data) => {
  const eventType = Number(data?.event_type);
  const gameId = data?.game_id;
  const allowedGameEventTypes = [1, 2, 3, 6, 7, 9];

  if (allowedGameEventTypes.includes(eventType) && gameId) {
    navigate(GAME_DETAILS, {
      gameId,
      isOrganizer: data?.is_organizer === 'true' || data?.is_organizer === true,
      gameDayId: data?.game_day_id || '',
      categoryId: data?.category_id || '',
    });
  } else if (eventType === 4) {
    navigate(screen.USER_PROFILE_NAVIGATOR, { screen: REQUEST_LIST });
  } else if (eventType === 5) {
    navigate(screen.USER_PROFILE_NAVIGATOR, { screen: FRIENDS });
  } else {
    navigate(NOTIFICATIONS);
  }
};

export const setupNotificationChannel = async () => {
  if (isiOS) return;
  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
  });
};
