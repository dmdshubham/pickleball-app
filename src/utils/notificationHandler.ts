import { navigate } from './navUtils';
import {
  GAME_DETAILS,
  NOTIFICATIONS,
  FRIENDS,
  REQUEST_LIST,
} from '@constants/screens';
import { AppStateEnum, BracketBuilderEnum } from '@enums/ENUM';
import { isAndroid, isiOS } from '@constants/platform';
import * as screen from '@constants/screens';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import { AppState } from 'react-native';
import { ShowGlobalToast } from './toastProvider';
import { CountInt, Durations, ToastEnumType } from '@constants/common';
// for foreground notifications
export const shownNotificationIds = new Set();

export const requestNotificationPermission = async () => {
  const settings = await notifee.requestPermission({
    alert: true,
    sound: true,
    badge: true,
  });
};

export const displayLocalNotification = async (notification, data, badgeCount) => {
  const isAppInForeground = AppState.currentState === AppStateEnum.ACTIVE;

  if (isAndroid && !notification.click_action) {
    handleNavigationFromData(data);
    return;
  }

  // TODO: COMMENTED THIS BECAUSE THIS REDIRECTION AND POPUP IS CAUSING THE STUCK SCREEN AFTER USER IS GETTING NOTIFICATION AND WE HAVE FIXED THE PUSH NOTIFICATION TAPPING
  // // iOS foreground: show custom in-app banner instead of system notification
  // if (isiOS && isAppInForeground) {
  //   // how in-app notification banner
  //   ShowGlobalToast(
  //     notification?.userInfo?.aps?.alert?.body,
  //     ToastEnumType.info,
  //     Durations.Intermidiate,
  //     ToastEnumType.modal,
  //   );
  //   // handleNavigationFromData(data);
  //   return;
  // }

  await notifee.displayNotification({
    id: data.id,
    title: isiOS
      ? notification?.userInfo?.aps?.alert?.title
      : notification?.title || data?.title,
    body: isiOS
      ? notification?.userInfo?.aps?.alert?.body
      : notification?.body || data?.body,
    data,
    android: {
      channelId: 'default',
      smallIcon: 'ic_launcher',
      pressAction: {
        id: 'USER_TAP',
      },
      importance: AndroidImportance.HIGH,
      badgeCount: badgeCount, // set badge count on Android based on notifications in the notification tray
    },
    ios: {
      foregroundPresentationOptions: {
        alert: true,
        badge: true,
        sound: true,
        banner: true,
        list: true,
      },
      sound: 'default',
    },
  });
  // TODO: Added seperate hook, if required will uncomment
  // const unsubscribeNotifee = notifee.onForegroundEvent(({ type, detail }) => {
  //   if (detail.notification?.data?.route) {
  //     const notificationData = detail?.notification?.data;
  //     handleNavigationFromData(notificationData);
  //   }
  // });
  // return () => {
  //   unsubscribeNotifee();
  // };
};

export const handleNavigationFromData = data => {
  const sendbirdData = data?.sendbird ? JSON.parse(data?.sendbird) : null;
  const channelUrl = sendbirdData?.channel?.channel_url;
  const eventType = Number(data?.event_type);
  const gameId = data?.game_id;
  const allowedGameEventTypes = [1, 2, 3, 6];

  if (allowedGameEventTypes.includes(eventType) && gameId) {
    navigate(screen.BRACKET_PICKUP_PICKLEBALL, {
      screen: GAME_DETAILS,
      params: {
        gameId,
        isOrganizer:
          data?.is_organizer === 'true' || data?.is_organizer === true,
        gameDayId: data?.game_day_id || '',
        categoryId: data?.category_id || '',
        routeFrom: BracketBuilderEnum.InviteCard,
        isGameDayInvite:
          data?.is_game_day_invite === 'true' ||
          data?.is_game_day_invite === true,
      },
    });
  } else if (eventType === 4) {
    navigate(screen.USER_PROFILE_NAVIGATOR, { screen: REQUEST_LIST });
  } else if (eventType === 5) {
    navigate(screen.USER_PROFILE_NAVIGATOR, { screen: FRIENDS });
  } else if (eventType === 7) {
    navigate(screen.BRACKET_PICKUP_PICKLEBALL, {
      screen: screen.MY_GAMES,
    })
  } else if (eventType === 9) {
    if (Number(data?.category_id) === CountInt.count3) {
      navigate(screen.RECORD_YOUR_GAMES, {
        routeFrom: screen.NOTIFICATIONS,
        recordGameId: gameId,
        recordGameType:
          data?.format_id === CountInt.count1 ? 'Doubles' : 'Singles',
        isOrganizer:
          data?.is_organizer === 'true' || data?.is_organizer === true,
      });
    } else {
      navigate(screen.PICKUP_CREATED_GAMES, {
        gameId,
        isOrganiser:
          data?.is_organizer === 'true' || data?.is_organizer === true,
        gameFormatId: Number(data?.game_format_id),
        gameDayId: data?.game_day_id || '',
      });
    }
  } else if (channelUrl) {
    navigate(screen.GROUP_CHANNEL, { channelUrl: channelUrl });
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
